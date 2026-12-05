import { siteConfig } from '../config/siteConfig';

export interface OpenStatus {
  isOpen: boolean;
  label: string;
  detail: string;
  parisTimeFormatted: string;
}

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

/**
 * Calcule le statut ouvert/fermé en heure réelle de Paris (Europe/Paris)
 * avec format 24h et textes français naturels.
 */
export function getParisOpenStatus(now: Date = new Date()): OpenStatus {
  const { timezone, openHour, closeHour, daysOpen } = siteConfig.hours;

  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: timezone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hourStr = parts.find((p) => p.type === 'hour')?.value ?? '08';
  const minuteStr = parts.find((p) => p.type === 'minute')?.value ?? '00';

  const dayIndex = WEEKDAY_MAP[weekdayStr] ?? 1;
  const hour = Number.parseInt(hourStr, 10) % 24;
  const minute = Number.parseInt(minuteStr, 10);

  const formattedOpen = `${String(openHour).padStart(2, '0')}h00`;
  const formattedClose = `${String(closeHour).padStart(2, '0')}h00`;
  const parisTimeFormatted = `${String(hour).padStart(2, '0')}h${String(minute).padStart(2, '0')}`;

  const isDayOpen = (daysOpen as readonly number[]).includes(dayIndex);
  const isWithinHours = hour >= openHour && hour < closeHour;

  if (isDayOpen && isWithinHours) {
    return {
      isOpen: true,
      label: 'Ouvert actuellement',
      detail: `Intervention jusqu’à ${formattedClose} (heure de Paris : ${parisTimeFormatted})`,
      parisTimeFormatted,
    };
  }

  if (isDayOpen && hour < openHour) {
    return {
      isOpen: false,
      label: `Ouvre aujourd’hui à ${formattedOpen}`,
      detail: `Vous pouvez déjà envoyer votre demande de devis en ligne`,
      parisTimeFormatted,
    };
  }

  return {
    isOpen: false,
    label: `De retour demain à ${formattedOpen}`,
    detail: `Fermé depuis ${formattedClose} · Demande de devis disponible 24h/24`,
    parisTimeFormatted,
  };
}

export function formatEuros(amount: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}

export function normalizeFrenchSearch(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/['’\-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
