import { Check, Copy, Mail, Phone } from 'lucide-react';
import { useState } from 'react';
import {
  buildMailtoHref,
  isTouchPrimaryDevice,
  resolveEmailAddress,
  resolvePhoneDisplay,
  resolvePhoneHref,
} from '../utils/protectedContact';

interface ProtectedPhoneButtonProps {
  label?: string;
  compactMobileLabel?: string;
  className?: string;
  showIcon?: boolean;
  /** Déclenche directement l'appel sur mobile/tactile dès le 1er clic tout en révélant le numéro */
  callImmediatelyOnTouch?: boolean;
}

/**
 * Bouton d'appel humain sans friction :
 * - Aucun lien tel: ni numéro en clair dans le DOM avant interaction (bloque les bots scrapers).
 * - Sur mobile tactile : 1 seul tap révèle le numéro ET lance l'appel immédiatement.
 * - Sur ordinateur : 1 clic révèle le numéro cliquable (tel:) en place + bouton copier en 1 clic.
 */
export function ProtectedPhoneButton({
  label = 'Appeler maintenant',
  compactMobileLabel,
  className = '',
  showIcon = true,
  callImmediatelyOnTouch = true,
}: ProtectedPhoneButtonProps) {
  const [revealed, setRevealed] = useState(false);

  const handleRevealOrCall = () => {
    setRevealed(true);
    if (callImmediatelyOnTouch && isTouchPrimaryDevice()) {
      window.location.href = resolvePhoneHref();
    }
  };

  if (revealed) {
    return (
      <a
        href={resolvePhoneHref()}
        rel="nofollow"
        className={className}
        aria-label={`Appeler le ${resolvePhoneDisplay()}`}
      >
        {showIcon && <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />}
        <span className="tabular-nums">{resolvePhoneDisplay()}</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={handleRevealOrCall}
      className={className}
      aria-label="Afficher et appeler le numéro de téléphone"
    >
      {showIcon && <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />}
      {compactMobileLabel ? (
        <>
          <span className="hidden sm:inline">{label}</span>
          <span className="sm:hidden">{compactMobileLabel}</span>
        </>
      ) : (
        <span>{label}</span>
      )}
    </button>
  );
}

interface ProtectedInlinePhoneProps {
  label?: string;
  className?: string;
}

/**
 * Lien texte discret pour le pied de page, la FAQ ou les mentions légales.
 */
export function ProtectedInlinePhone({
  label = 'Afficher le téléphone',
  className = '',
}: ProtectedInlinePhoneProps) {
  const [revealed, setRevealed] = useState(false);

  if (revealed) {
    return (
      <a
        href={resolvePhoneHref()}
        rel="nofollow"
        className={`tabular-nums ${className}`}
      >
        {resolvePhoneDisplay()}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        setRevealed(true);
        if (isTouchPrimaryDevice()) {
          window.location.href = resolvePhoneHref();
        }
      }}
      className={`cursor-pointer underline decoration-dotted underline-offset-4 ${className}`}
    >
      {label}
    </button>
  );
}

interface ProtectedInlineEmailProps {
  label?: string;
  subject?: string;
  body?: string;
  className?: string;
}

/**
 * Lien e-mail protégé pour le pied de page ou les mentions légales.
 */
export function ProtectedInlineEmail({
  label = 'Afficher l’adresse e-mail',
  subject,
  body,
  className = '',
}: ProtectedInlineEmailProps) {
  const [revealed, setRevealed] = useState(false);

  if (revealed) {
    const email = resolveEmailAddress();
    return (
      <a
        href={buildMailtoHref(subject, body)}
        rel="nofollow"
        className={className}
      >
        {email}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setRevealed(true)}
      className={`cursor-pointer underline decoration-dotted underline-offset-4 ${className}`}
    >
      {label}
    </button>
  );
}

interface CopyableRevealCardProps {
  kind: 'phone' | 'email';
  subtitle: string;
  hiddenActionText: string;
  emailSubject?: string;
  emailBody?: string;
}

/**
 * Carte interactive de la section Contact :
 * 1 clic révèle le numéro ou l'e-mail, ouvre l'action directe (Appeler / Écrire)
 * et propose un bouton « Copier » pratique sans aucun CAPTCHA.
 */
export function ProtectedContactCard({
  kind,
  subtitle,
  hiddenActionText,
  emailSubject,
  emailBody,
}: CopyableRevealCardProps) {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  const isPhone = kind === 'phone';
  const value = revealed
    ? isPhone
      ? resolvePhoneDisplay()
      : resolveEmailAddress()
    : '';
  const href = revealed
    ? isPhone
      ? resolvePhoneHref()
      : buildMailtoHref(emailSubject, emailBody)
    : '#';

  const handleCopy = async () => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignorer si le presse-papiers est bloqué par le navigateur
    }
  };

  if (!revealed) {
    return (
      <button
        type="button"
        onClick={() => {
          setRevealed(true);
          if (isPhone && isTouchPrimaryDevice()) {
            window.location.href = resolvePhoneHref();
          }
        }}
        className="flex w-full items-center gap-4 rounded-xl border border-[#DDE3EA] bg-[#F7F8F9] p-5 text-left transition-colors hover:border-[#0E5A7B] dark:border-[#233242] dark:bg-[#0C141C] dark:hover:border-[#3AA0C8]"
      >
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${
            isPhone
              ? 'bg-[#0E5A7B] text-white dark:bg-[#16739B]'
              : 'border border-[#DDE3EA] bg-white text-[#0E5A7B] dark:border-[#233242] dark:bg-[#131E29] dark:text-[#3AA0C8]'
          }`}
        >
          {isPhone ? (
            <Phone className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Mail className="h-5 w-5" aria-hidden="true" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-[#4B5968] dark:text-[#9FB0C2]">{subtitle}</p>
          <p className="font-display mt-0.5 text-lg font-bold text-[#1C2733] dark:text-[#EEF2F6]">
            {hiddenActionText}
          </p>
        </div>
      </button>
    );
  }

  return (
    <div
      aria-live="polite"
      className="flex flex-col gap-3 rounded-xl border border-[#0E5A7B]/40 bg-[#F7F8F9] p-5 sm:flex-row sm:items-center sm:justify-between dark:border-[#3AA0C8]/40 dark:bg-[#0C141C]"
    >
      <div className="flex min-w-0 items-center gap-4">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${
            isPhone
              ? 'bg-[#0E5A7B] text-white dark:bg-[#16739B]'
              : 'border border-[#DDE3EA] bg-white text-[#0E5A7B] dark:border-[#233242] dark:bg-[#131E29] dark:text-[#3AA0C8]'
          }`}
        >
          {isPhone ? (
            <Phone className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Mail className="h-5 w-5" aria-hidden="true" />
          )}
        </div>
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#4B5968] dark:text-[#9FB0C2]">{subtitle}</p>
          <a
            href={href}
            rel="nofollow"
            className={`font-display mt-0.5 block truncate font-bold text-[#0E5A7B] underline-offset-4 hover:underline dark:text-[#3AA0C8] ${
              isPhone ? 'text-xl tabular-nums' : 'text-base'
            }`}
          >
            {value}
          </a>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <a
          href={href}
          rel="nofollow"
          className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#0E5A7B] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#0A4560] dark:bg-[#16739B]"
        >
          {isPhone ? 'Appeler' : 'Écrire'}
        </a>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={isPhone ? 'Copier le numéro de téléphone' : 'Copier l’adresse e-mail'}
          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#C9D3DE] bg-white px-3 py-2 text-xs font-semibold text-[#1C2733] whitespace-nowrap transition-colors hover:border-[#0E5A7B] dark:border-[#2A3B4D] dark:bg-[#131E29] dark:text-[#EEF2F6]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#0E5A7B] dark:text-[#3AA0C8]" aria-hidden="true" />
              <span>Copié</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copier</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
