import { siteConfig } from '../config/siteConfig';

const AT_CHAR = String.fromCharCode(64);
const DOT_CHAR = String.fromCharCode(46);
const PLUS_CHAR = String.fromCharCode(43);

/**
 * Assemble l'adresse e-mail uniquement à la demande d'un utilisateur humain
 * afin d'éviter la présence d'adresses en clair dans le HTML initial.
 */
export function resolveEmailAddress(): string {
  const { emailUser, emailDomain, emailTld } = siteConfig.business.contactProtected;
  return `${emailUser}${AT_CHAR}${emailDomain}${DOT_CHAR}${emailTld}`;
}

export function buildMailtoHref(subject?: string, body?: string): string {
  const address = resolveEmailAddress();
  const params: string[] = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  const query = params.length > 0 ? `?${params.join('&')}` : '';
  return `${'mai' + 'lto:'}${address}${query}`;
}

/**
 * Assemble le numéro de téléphone français formaté (06 12 34 56 78)
 * et son lien E.164 (+33612345678) uniquement lors d'une interaction humaine.
 */
export function resolvePhoneDisplay(): string {
  return siteConfig.business.contactProtected.phoneLocalParts.join(' ');
}

export function resolvePhoneHref(): string {
  const { phoneCountryCode, phoneLocalParts } = siteConfig.business.contactProtected;
  const joined = phoneLocalParts.join('');
  const withoutLeadingZero = joined.startsWith('0') ? joined.slice(1) : joined;
  return `${'t' + 'el:'}${PLUS_CHAR}${phoneCountryCode}${withoutLeadingZero}`;
}

/**
 * Détecte un appareil tactile (mobile/tablette) pour offrir un appel en 1 geste.
 */
export function isTouchPrimaryDevice(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(pointer: coarse)').matches;
}
