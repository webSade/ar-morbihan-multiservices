import 'dotenv/config';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import nodemailer from 'nodemailer';

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';
const ROOT_DIR = process.cwd();

// --- Rate limiter mémoire par IP (5 demandes / 15 minutes) ---
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

function getClientIp(req: Request): string {
  const xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff.trim().length > 0) {
    return xff.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = timestamps[0];
    const retryAfterSec = Math.max(1, Math.ceil((RATE_LIMIT_WINDOW_MS - (now - oldest)) / 1000));
    rateBuckets.set(ip, timestamps);
    return { allowed: false, retryAfterSec };
  }

  timestamps.push(now);
  rateBuckets.set(ip, timestamps);

  // Nettoyage périodique si la carte grossit
  if (rateBuckets.size > 2000) {
    for (const [key, list] of rateBuckets.entries()) {
      const fresh = list.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
      if (fresh.length === 0) rateBuckets.delete(key);
      else rateBuckets.set(key, fresh);
    }
  }

  return { allowed: true, retryAfterSec: 0 };
}

// --- Utilitaires de validation et d'assainissement ---
const ALLOWED_SERVICES: Record<string, string> = {
  plomberie: 'Plomberie d’urgence & dépannage',
  bricolage: 'Petits travaux & bricolage',
  jardin: 'Entretien de jardin & espaces verts',
  nettoyage: 'Nettoyage, haute pression & fin de chantier',
  conciergerie: 'Conciergerie & intendance résidences secondaires',
  autre: 'Autre demande / plusieurs prestations',
};

const ALLOWED_IMAGE_MIME = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_PHOTOS = 3;
const MAX_PHOTO_BYTES = 5 * 1024 * 1024; // 5 Mo par photo

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidFrenchPhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s.\-()]/g, '');
  return /^(?:(?:\+|00)33|0)[1-9]\d{8}$/.test(cleaned);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 254;
}

function verifyImageMagicBytes(buffer: Buffer, mimeType: string): boolean {
  if (buffer.length < 12) return false;
  if (mimeType === 'image/jpeg') {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mimeType === 'image/png') {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (mimeType === 'image/webp') {
    return (
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }
  return false;
}

interface IncomingPhoto {
  name?: unknown;
  type?: unknown;
  dataUrl?: unknown;
}

interface ParsedAttachment {
  filename: string;
  content: Buffer;
  contentType: string;
}

function parseValidatedPhotos(rawPhotos: unknown): {
  attachments: ParsedAttachment[];
  error?: string;
} {
  if (rawPhotos === undefined || rawPhotos === null) {
    return { attachments: [] };
  }
  if (!Array.isArray(rawPhotos)) {
    return { attachments: [], error: 'Format de pièces jointes invalide.' };
  }
  if (rawPhotos.length > MAX_PHOTOS) {
    return { attachments: [], error: `Maximum ${MAX_PHOTOS} photos autorisées.` };
  }

  const attachments: ParsedAttachment[] = [];

  for (let i = 0; i < rawPhotos.length; i += 1) {
    const item = rawPhotos[i] as IncomingPhoto;
    if (!item || typeof item.dataUrl !== 'string' || typeof item.type !== 'string') {
      return { attachments: [], error: 'Une des photos transmises est invalide.' };
    }

    const mimeType = item.type.toLowerCase().trim();
    if (!ALLOWED_IMAGE_MIME.has(mimeType)) {
      return {
        attachments: [],
        error: 'Seuls les formats JPG, PNG et WebP sont acceptés.',
      };
    }

    const prefix = `data:${mimeType};base64,`;
    if (!item.dataUrl.startsWith(prefix)) {
      return { attachments: [], error: 'Encodage d’image non reconnu.' };
    }

    const base64Data = item.dataUrl.slice(prefix.length);
    const buffer = Buffer.from(base64Data, 'base64');

    if (buffer.length === 0 || buffer.length > MAX_PHOTO_BYTES) {
      return {
        attachments: [],
        error: 'Chaque photo doit peser moins de 5 Mo.',
      };
    }

    if (!verifyImageMagicBytes(buffer, mimeType)) {
      return {
        attachments: [],
        error: 'Le contenu d’une image ne correspond pas à son format déclaré.',
      };
    }

    const ext = mimeType === 'image/png' ? 'png' : mimeType === 'image/webp' ? 'webp' : 'jpg';
    const rawName = typeof item.name === 'string' ? item.name : `photo-${i + 1}.${ext}`;
    const safeName =
      rawName
        .replace(/[^a-zA-Z0-9._-]/g, '_')
        .slice(0, 60) || `photo-${i + 1}.${ext}`;

    attachments.push({
      filename: safeName,
      content: buffer,
      contentType: mimeType,
    });
  }

  return { attachments };
}

function buildMailer() {
  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;

  if (!host || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);

  // En-têtes de sécurité (compatibles avec l'aperçu iframe)
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
    if (IS_PROD) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    next();
  });

  // Route santé simple
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, smtpConfigured: Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) });
  });

  // Route de réception des demandes de devis
  app.post(
    '/api/contact',
    express.json({ limit: '22mb' }),
    async (req: Request, res: Response) => {
      const clientIp = getClientIp(req);
      const limit = checkRateLimit(clientIp);
      if (!limit.allowed) {
        res.setHeader('Retry-After', String(limit.retryAfterSec));
        res.status(429).json({
          ok: false,
          error:
            'Trop de demandes envoyées récemment depuis votre connexion. Merci de réessayer dans quelques minutes ou de nous appeler directement.',
        });
        return;
      }

      const body = req.body as Record<string, unknown> | undefined;
      if (!body || typeof body !== 'object') {
        res.status(400).json({ ok: false, error: 'Données de formulaire manquantes.' });
        return;
      }

      // Anti-spam honeypot : si le champ caché est rempli, on simule un succès silencieux
      const honeypot = typeof body.websiteUrl === 'string' ? body.websiteUrl.trim() : '';
      if (honeypot.length > 0) {
        res.status(200).json({
          ok: true,
          reference: `AMB-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
          confirmationSent: false,
          deliveryMode: 'filtered',
        });
        return;
      }

      const name = typeof body.name === 'string' ? stripHeaderBreaks(body.name) : '';
      const phone = typeof body.phone === 'string' ? stripHeaderBreaks(body.phone) : '';
      const email = typeof body.email === 'string' ? stripHeaderBreaks(body.email) : '';
      const commune = typeof body.commune === 'string' ? stripHeaderBreaks(body.commune) : '';
      const serviceId = typeof body.serviceId === 'string' ? body.serviceId.trim() : '';
      const description = typeof body.description === 'string' ? body.description.trim() : '';
      const rgpdConsent = body.rgpdConsent === true;

      const fieldErrors: Record<string, string> = {};

      if (name.length < 2 || name.length > 100) {
        fieldErrors.name = 'Veuillez indiquer votre nom et prénom (2 à 100 caractères).';
      }
      if (!isValidFrenchPhone(phone)) {
        fieldErrors.phone = 'Veuillez saisir un numéro de téléphone français valide (ex. 06 12 34 56 78).';
      }
      if (email.length > 0 && !isValidEmail(email)) {
        fieldErrors.email = 'L’adresse e-mail saisie semble invalide.';
      }
      if (commune.length < 2 || commune.length > 80) {
        fieldErrors.commune = 'Veuillez indiquer votre commune dans le Morbihan.';
      }
      if (!Object.prototype.hasOwnProperty.call(ALLOWED_SERVICES, serviceId)) {
        fieldErrors.serviceId = 'Veuillez sélectionner une prestation dans la liste.';
      }
      if (description.length < 10 || description.length > 2500) {
        fieldErrors.description = 'Merci de décrire votre besoin en quelques mots (10 à 2 500 caractères).';
      }
      if (!rgpdConsent) {
        fieldErrors.rgpdConsent = 'Votre accord RGPD est requis pour traiter votre demande.';
      }

      const { attachments, error: photoError } = parseValidatedPhotos(body.photos);
      if (photoError) {
        fieldErrors.photos = photoError;
      }

      if (Object.keys(fieldErrors).length > 0) {
        res.status(400).json({
          ok: false,
          error: 'Certains champs nécessitent votre attention.',
          fieldErrors,
        });
        return;
      }

      const serviceLabel = ALLOWED_SERVICES[serviceId];
      const reference = `AMB-${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${crypto
        .randomBytes(2)
        .toString('hex')
        .toUpperCase()}`;

      const parisDate = new Intl.DateTimeFormat('fr-FR', {
        timeZone: 'Europe/Paris',
        dateStyle: 'short',
        timeStyle: 'short',
      }).format(new Date());

      const ownerEmail = process.env.OWNER_EMAIL?.trim() || 'contact@armorbihan-multiservices.fr';
      const fromEmail =
        process.env.FROM_EMAIL?.trim() || 'Ar Mor Bihan Multiservices <no-reply@armorbihan-multiservices.fr>';

      const ownerSubject = `[Devis ${reference}] ${serviceLabel} — ${commune} (${name})`;
      const ownerText = [
        `Nouvelle demande de devis — ${reference}`,
        `Date (heure de Paris) : ${parisDate}`,
        `Nom : ${name}`,
        `Téléphone : ${phone}`,
        `E-mail : ${email || 'Non renseigné'}`,
        `Commune : ${commune}`,
        `Prestation : ${serviceLabel}`,
        `Photos jointes : ${attachments.length}`,
        '',
        'Description :',
        description,
      ].join('\n');

      const ownerHtml = `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #1C2733; max-width: 600px;">
          <h2 style="color: #0E5A7B; margin-bottom: 8px;">Nouvelle demande de devis — ${escapeHtml(reference)}</h2>
          <p style="color: #4B5968; font-size: 14px; margin-top: 0;">Reçue le ${escapeHtml(parisDate)} (heure de Paris)</p>
          <table style="width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 14px;">
            <tr><td style="padding: 8px; border-bottom: 1px solid #DDE3EA; font-weight: 600;">Client</td><td style="padding: 8px; border-bottom: 1px solid #DDE3EA;">${escapeHtml(name)}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #DDE3EA; font-weight: 600;">Téléphone</td><td style="padding: 8px; border-bottom: 1px solid #DDE3EA;">${escapeHtml(phone)}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #DDE3EA; font-weight: 600;">E-mail</td><td style="padding: 8px; border-bottom: 1px solid #DDE3EA;">${escapeHtml(email || 'Non renseigné')}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #DDE3EA; font-weight: 600;">Commune</td><td style="padding: 8px; border-bottom: 1px solid #DDE3EA;">${escapeHtml(commune)}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #DDE3EA; font-weight: 600;">Prestation</td><td style="padding: 8px; border-bottom: 1px solid #DDE3EA;">${escapeHtml(serviceLabel)}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #DDE3EA; font-weight: 600;">Photos jointes</td><td style="padding: 8px; border-bottom: 1px solid #DDE3EA;">${attachments.length}</td></tr>
          </table>
          <div style="background: #F7F8F9; padding: 14px; border: 1px solid #DDE3EA; border-radius: 6px; white-space: pre-wrap; font-size: 14px; line-height: 1.5;">${escapeHtml(description)}</div>
        </div>
      `;

      const mailer = buildMailer();

      if (mailer) {
        try {
          await mailer.sendMail({
            from: fromEmail,
            to: ownerEmail,
            replyTo: email || undefined,
            subject: ownerSubject,
            text: ownerText,
            html: ownerHtml,
            attachments: attachments.map((att) => ({
              filename: att.filename,
              content: att.content,
              contentType: att.contentType,
            })),
          });

          let confirmationSent = false;
          if (email) {
            await mailer.sendMail({
              from: fromEmail,
              to: email,
              replyTo: ownerEmail,
              subject: `Confirmation de votre demande (${reference}) — Ar Mor Bihan Multiservices`,
              text: [
                `Bonjour ${name},`,
                '',
                `Nous avons bien reçu votre demande concernant : ${serviceLabel} (${commune}).`,
                `Référence de suivi : ${reference}`,
                '',
                'Nous vous recontactons rapidement par téléphone ou par e-mail (de 08h00 à 22h00, 7j/7).',
                'En cas d’urgence immédiate, vous pouvez nous appeler directement.',
                '',
                'Cordialement,',
                'Ar Mor Bihan Multiservices',
              ].join('\n'),
              html: `
                <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #1C2733; max-width: 600px;">
                  <h2 style="color: #0E5A7B;">Votre demande est bien enregistrée</h2>
                  <p>Bonjour ${escapeHtml(name)},</p>
                  <p>Nous avons bien reçu votre demande pour <strong>${escapeHtml(serviceLabel)}</strong> à <strong>${escapeHtml(commune)}</strong> (référence <strong>${escapeHtml(reference)}</strong>).</p>
                  <p>Nous vous rappelons ou vous répondons rapidement, entre 08h00 et 22h00.</p>
                  <p style="color: #4B5968; font-size: 13px; margin-top: 24px;">Ar Mor Bihan Multiservices — Golfe du Morbihan (56)</p>
                </div>
              `,
            });
            confirmationSent = true;
          }

          res.status(200).json({
            ok: true,
            reference,
            confirmationSent,
            deliveryMode: 'smtp',
          });
          return;
        } catch (err) {
          console.error('[contact] Erreur lors de l’envoi SMTP:', err);
          res.status(502).json({
            ok: false,
            error:
              'L’envoi par e-mail a rencontré un problème technique. Merci de nous appeler directement afin que nous traitions votre demande sans délai.',
          });
          return;
        }
      }

      // Mode démonstration (SMTP non encore configuré dans .env) : validation complète effectuée
      console.info(
        `[contact:demo] Demande validée ${reference} | ${serviceLabel} | ${commune} | ${attachments.length} photo(s) | e-mail client: ${email ? 'renseigné' : 'non renseigné'}`
      );
      res.status(200).json({
        ok: true,
        reference,
        confirmationSent: Boolean(email),
        deliveryMode: 'demo',
      });
    }
  );

  // Gestion propre des erreurs JSON (corps trop volumineux ou malformé)
  app.use((err: Error & { status?: number; type?: string }, _req: Request, res: Response, next: NextFunction) => {
    if (err.type === 'entity.too.large') {
      res.status(413).json({
        ok: false,
        error: 'Les photos jointes sont trop volumineuses (5 Mo maximum par photo).',
      });
      return;
    }
    if (err.status === 400) {
      res.status(400).json({ ok: false, error: 'Requête invalide.' });
      return;
    }
    next(err);
  });

  const ROUTE_SEO: Record<string, { title: string; description: string }> = {
    '/services/plomberie-urgence-vannes': {
      title: 'Plombier dépannage urgence à Vannes & Auray (56) — Ar Mor Bihan Multiservices',
      description:
        'Dépannage plomberie rapide 7j/7 de 08h00 à 22h00 à Vannes, Auray, Arradon, Séné et Carnac : fuite d’eau, débouchage, chasse d’eau, robinetterie. Devis clair avant intervention.',
    },
    '/services/petits-travaux-bricolage-vannes': {
      title: 'Petits travaux & bricolage à Vannes et Morbihan (56) — Ar Mor Bihan',
      description:
        'Homme toutes mains à Vannes, Auray et Golfe du Morbihan : montage de meubles, pose d’étagères, joints silicone, petite menuiserie. Devis gratuit.',
    },
    '/services/entretien-jardin-morbihan': {
      title: 'Entretien de jardin à Vannes, Arradon & Morbihan (56) — Ar Mor Bihan',
      description:
        'Tonte de pelouse, taille de haies, débroussaillage et évacuation de déchets verts autour de Vannes, Auray et du Golfe du Morbihan. Devis gratuit.',
    },
    '/services/nettoyage-chantier-morbihan': {
      title: 'Nettoyage terrasse haute pression & fin de chantier Morbihan (56)',
      description:
        'Démoussage et lavage haute pression de terrasses en granit, nettoyage après travaux et lavage de vitres autour de Vannes, Séné, Auray et Sarzeau.',
    },
    '/services/conciergerie-golfe-morbihan': {
      title: 'Conciergerie & intendance résidence secondaire Golfe du Morbihan (56)',
      description:
        'Surveillance de résidence secondaire, visites après tempête, ouverture saisonnière et entretien autour de Vannes, Baden, Arradon, Sarzeau et Carnac.',
    },
    '/mentions-legales': {
      title: 'Mentions légales — Ar Mor Bihan Multiservices',
      description:
        'Mentions légales, numéro SIRET, régime TVA et informations d’hébergement d’Ar Mor Bihan Multiservices à Vannes (Morbihan).',
    },
    '/confidentialite': {
      title: 'Politique de confidentialité (RGPD) — Ar Mor Bihan Multiservices',
      description:
        'Politique de confidentialité RGPD et gestion des cookies d’Ar Mor Bihan Multiservices.',
    },
  };

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    app.use(express.static(distDir, { maxAge: '7d', index: false }));
    app.get('*', (req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexFile)) {
        res.status(404).send('Build introuvable. Lancez npm run build.');
        return;
      }

      const cleanPath = req.path.replace(/\/+$/, '') || '/';
      const meta = ROUTE_SEO[cleanPath];
      const baseUrl = (process.env.APP_URL || 'https://armorbihan-multiservices.fr').replace(
        /\/+$/,
        ''
      );
      let html = fs.readFileSync(indexFile, 'utf8');

      if (meta) {
        const canonical = `${baseUrl}${cleanPath}`;
        const safeTitle = escapeHtml(meta.title);
        const safeDesc = escapeHtml(meta.description);
        html = html
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
          .replace(
            /<meta\s+name="description"[\s\S]*?\/>/,
            `<meta name="description" content="${safeDesc}" />`
          )
          .replace(
            /<link\s+rel="canonical"[\s\S]*?\/>/,
            `<link rel="canonical" href="${escapeHtml(canonical)}" />`
          )
          .replace(
            /<meta\s+property="og:url"[\s\S]*?\/>/,
            `<meta property="og:url" content="${escapeHtml(canonical)}" />`
          )
          .replace(
            /<meta\s+property="og:title"[\s\S]*?\/>/,
            `<meta property="og:title" content="${safeTitle}" />`
          )
          .replace(
            /<meta\s+property="og:description"[\s\S]*?\/>/,
            `<meta property="og:description" content="${safeDesc}" />`
          );
      }

      res.type('html').send(html);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Ar Mor Bihan Multiservices] Serveur prêt sur http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Échec du démarrage du serveur:', err);
  process.exit(1);
});
