# Ar Mor Bihan Multiservices — Site vitrine & demande de devis (Morbihan 56)

Site vitrine public, rapide et accessible (RGAA / WCAG 2.1 AA) conçu pour **Ar Mor Bihan Multiservices** autour du Golfe du Morbihan (Vannes, Auray et communes environnantes). Sans espace administrateur ni base de données utilisateurs : chaque demande de devis est validée côté serveur puis transmise directement par e-mail au gérant.

---

## 1. Démarrage rapide & déploiement

### Prérequis
- Node.js 20 ou supérieur
- Un compte SMTP (OVHcloud, Brevo, Infomaniak, Gandi, Mailjet…) pour l’envoi des demandes de devis

### Installation locale
```bash
npm install
cp .env.example .env
# Renseignez vos identifiants SMTP et OWNER_EMAIL dans .env
npm run dev
```
Le site est accessible sur `http://localhost:3000`.

> **Mode démonstration** : si `SMTP_HOST`, `SMTP_USER` ou `SMTP_PASS` ne sont pas encore renseignés dans `.env`, le formulaire exécute toute la validation serveur (y compris le contrôle anti-spam et la vérification des photos) et affiche une confirmation en mode démonstration sans envoyer de courriel réel.

### Mise en production
```bash
npm run build
NODE_ENV=production npm start
```
Déployez derrière un proxy HTTPS (Let’s Encrypt / Cloudflare / OVH / Scalingo / Cloud Run) avec redirection automatique HTTP → HTTPS.

---

## 2. Modifier le contenu sans toucher au code

Tout le contenu éditorial est centralisé dans un seul fichier : **`src/config/siteConfig.ts`**.

| Ce que vous voulez modifier | Section dans `src/config/siteConfig.ts` |
| --- | --- |
| Nom, gérant, SIRET, téléphone, e-mail, adresse, statut | `siteConfig.business` |
| Horaires d’ouverture (statut live `Europe/Paris`) | `siteConfig.hours` |
| Prestations, tâches, délai, éligibilité crédit d’impôt, pages locales SEO | `siteConfig.services` |
| Plafonds et catégories du simulateur crédit d’impôt | `siteConfig.taxCredit` |
| Photos Avant / Après de la galerie | `siteConfig.gallery` |
| Lien Google Business Profile et **vrais** avis clients | `siteConfig.reviews` |
| Liste des communes desservies & temps de trajet | `siteConfig.communes` |
| Questions fréquentes (FAQ) | `siteConfig.faqs` |
| Hébergeur, RC Pro, médiateur de la consommation | `siteConfig.legal` |

> **Avis clients** : aucun faux avis n’est affiché par défaut. Dès que vous disposez de vrais avis sur votre fiche Google Business Profile, ajoutez-les dans `siteConfig.reviews.items` et mettez à jour `aggregateRating`, `totalGoogleReviews`, `googleProfileUrl` et `googleReviewUrl`.

---

## 3. Checklist des placeholders & obligations légales à compléter

Avant la mise en ligne publique, cochez chaque point ci-dessous :

- [ ] **Identité & SIRET** (`src/config/siteConfig.ts` + `index.html`) : renseigner votre vrai nom/prénom, votre numéro SIRET à 14 chiffres, votre statut exact (Micro-entrepreneur / EI / SASU) et votre adresse professionnelle.
- [ ] **Téléphone & e-mail protégés anti-spam** (`src/config/siteConfig.ts` -> `business.contactProtected`) : remplacez `emailUser`, `emailDomain`, `emailTld` et `phoneLocalParts`. Les coordonnées restent découpées dans le code source et ne sont assemblées qu’au clic d’un visiteur humain (zéro CAPTCHA, appel en 1 tap sur mobile, copie en 1 clic sur ordinateur).
- [ ] **Mention TVA** : vérifier si `TVA non applicable, art. 293 B du CGI` s’applique toujours à votre chiffre d’affaires.
- [ ] **Assurance RC Pro (et décennale si applicable)** (`siteConfig.legal.insuranceProvider`) : ajouter le nom de l’assureur, le numéro de police et la couverture géographique.
- [ ] **Déclaration Services à la Personne (SAP)** : vérifier votre numéro de déclaration NOVA (et votre activation Avance immédiate URSSAF si vous la proposez) avant de mentionner le crédit d’impôt 50 % sur vos factures.
- [ ] **Médiateur de la consommation** (`siteConfig.legal.consumerMediator`) : obligatoire en France pour toute vente aux particuliers (art. L.616-1 du Code de la consommation — ex. CM2C, CNPM Médiation).
- [ ] **Hébergeur** (`siteConfig.legal.hostingProvider`) : nom, adresse postale et téléphone de votre hébergeur.
- [ ] **Nom de domaine canonique** : remplacer `https://armorbihan-multiservices.fr` dans `index.html`, `public/robots.txt`, `public/sitemap.xml`, `.env` et `src/config/siteConfig.ts`.
- [ ] **Photos réelles** : remplacer les photos de démonstration dans `src/assets/images/` par vos propres photos avant/après prises sur chantier (format WebP ou JPEG optimisé < 250 Ko).
- [ ] **Envoi d’e-mails SMTP** : configurer `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `OWNER_EMAIL`, `FROM_EMAIL` dans `.env` et tester un envoi réel avec pièces jointes.
- [ ] **FAQ JSON-LD** : si vous modifiez les questions dans `siteConfig.faqs`, mettez également à jour le bloc `<script type="application/ld+json">` (`FAQPage`) dans `index.html`.

---

## 4. Checklist Google Business Profile (SEO local Morbihan)

Pour apparaître en tête des recherches locales (« plombier Vannes », « entretien jardin Arradon », « bricolage Auray ») :

1. **Nom de la fiche** : `Ar Mor Bihan Multiservices` (strictement identique au site, sans bourrage de mots-clés).
2. **Catégorie principale** : *Homme à tout faire / Prestataire multiservices* (ou *Plombier* si la plomberie est votre cœur d’activité).
3. **Catégories secondaires** : *Jardinier*, *Service de nettoyage*, *Service de conciergerie*, *Plombier*.
4. **Zone desservie** : renseigner précisément vos communes principales (Vannes, Auray, Arradon, Séné, Baden, Ploeren, Saint-Avé, Theix-Noyalo, Sarzeau, Carnac…) et masquer votre adresse personnelle si vous ne recevez pas de public.
5. **Horaires** : aligner exactement sur le site (`08h00 – 22h00`, 7j/7) et tenir à jour les jours fériés.
6. **Photos authentiques** : ajouter au moins 10 photos réelles (véhicule utilitaire floqué, outillage, avant/après jardin et terrasse, portrait de l’artisan).
7. **Lien direct d’avis** : dans votre tableau de bord Google Business Profile, cliquez sur *Demander des avis*, copiez le lien court (`https://g.page/r/.../review`) et collez-le dans `siteConfig.reviews.googleReviewUrl`.
8. **Routine après chantier** : envoyer votre lien d’avis par SMS dans les 2 heures suivant une intervention réussie et répondre à 100 % des avis reçus (en mentionnant naturellement la commune et la prestation).
