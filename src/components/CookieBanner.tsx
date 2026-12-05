import { Shield, SlidersHorizontal, X } from 'lucide-react';
import { useState } from 'react';

export interface ConsentPreferences {
  decided: boolean;
  maps: boolean;
}

interface CookieBannerProps {
  visible: boolean;
  preferences: ConsentPreferences;
  onAcceptAll: () => void;
  onRejectAll: () => void;
  onSaveCustom: (prefs: { maps: boolean }) => void;
  onCloseIfDecided: () => void;
  onOpenPrivacy: () => void;
}

export function CookieBanner({
  visible,
  preferences,
  onAcceptAll,
  onRejectAll,
  onSaveCustom,
  onCloseIfDecided,
  onOpenPrivacy,
}: CookieBannerProps) {
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [mapsEnabled, setMapsEnabled] = useState(preferences.maps);

  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
      className="fixed right-3 bottom-16 left-3 z-50 mx-auto max-w-xl rounded-xl border border-[#C9D3DE] bg-white p-5 shadow-lg md:right-5 md:bottom-5 md:left-auto dark:border-[#2A3B4D] dark:bg-[#131E29]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <Shield
            className="h-4 w-4 shrink-0 text-[#0E5A7B] dark:text-[#3AA0C8]"
            aria-hidden="true"
          />
          <h2
            id="cookie-banner-title"
            className="font-display text-base font-bold text-[#1C2733] dark:text-[#EEF2F6]"
          >
            Respect de votre vie privée
          </h2>
        </div>

        {preferences.decided && (
          <button
            type="button"
            onClick={onCloseIfDecided}
            aria-label="Fermer le panneau des cookies"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#4B5968] hover:bg-[#EDF1F5] hover:text-[#1C2733] dark:text-[#9FB0C2] dark:hover:bg-[#1E2B38]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <p className="mt-2 text-xs leading-relaxed text-[#4B5968] dark:text-[#B4C3D2]">
        Ce site n’utilise aucun cookie publicitaire ni outil de profilage. Seules vos préférences
        techniques (mode clair/sombre et choix cookies) sont enregistrées localement.{' '}
        <button
          type="button"
          onClick={onOpenPrivacy}
          className="font-semibold text-[#0E5A7B] underline underline-offset-2 dark:text-[#3AA0C8]"
        >
          En savoir plus
        </button>
        .
      </p>

      {customizeOpen && (
        <div className="mt-4 space-y-3 rounded-lg border border-[#DDE3EA] bg-[#F7F8F9] p-3.5 text-xs dark:border-[#233242] dark:bg-[#0C141C]">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-semibold text-[#1C2733] dark:text-[#EEF2F6]">
                Fonctionnement essentiel (thème clair/sombre, choix cookies)
              </p>
              <p className="text-[#4B5968] dark:text-[#9FB0C2]">
                Strictement nécessaire · Exempté de consentement (CNIL)
              </p>
            </div>
            <span className="font-semibold text-[#0E5A7B] dark:text-[#3AA0C8]">Actif</span>
          </div>
        </div>
      )}

      {/* Conformité CNIL : « Tout refuser » aussi simple et visible que « Tout accepter » */}
      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={() => {
            setMapsEnabled(preferences.maps);
            setCustomizeOpen((prev) => !prev);
          }}
          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 text-xs font-semibold text-[#4B5968] underline-offset-4 hover:text-[#1C2733] hover:underline dark:text-[#9FB0C2] dark:hover:text-[#EEF2F6]"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{customizeOpen ? 'Masquer les options' : 'Personnaliser'}</span>
        </button>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
          <button
            type="button"
            onClick={onRejectAll}
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-[#1C2733]/30 bg-white px-4 py-2 text-xs font-semibold text-[#1C2733] whitespace-nowrap transition-colors hover:border-[#0E5A7B] dark:border-[#334659] dark:bg-[#0C141C] dark:text-[#EEF2F6]"
          >
            Tout refuser
          </button>

          {customizeOpen ? (
            <button
              type="button"
              onClick={() => onSaveCustom({ maps: mapsEnabled })}
              className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#0E5A7B] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#0A4560] dark:bg-[#16739B]"
            >
              Enregistrer
            </button>
          ) : (
            <button
              type="button"
              onClick={onAcceptAll}
              className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#0E5A7B] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#0A4560] dark:bg-[#16739B]"
            >
              Tout accepter
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
