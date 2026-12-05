import { ArrowDownRight, Clock, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { getParisOpenStatus, type OpenStatus } from '../utils/parisTime';
import { ProtectedPhoneButton } from './ProtectedContact';

interface HeroProps {
  onRequestQuote: () => void;
}

export function Hero({ onRequestQuote }: HeroProps) {
  const [status, setStatus] = useState<OpenStatus>(() => getParisOpenStatus());
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStatus(getParisOpenStatus());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="top"
      className="border-b border-[#DDE3EA] bg-[#F7F8F9] pt-8 pb-12 sm:pt-12 sm:pb-16 dark:border-[#233242] dark:bg-[#0C141C]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Bloc principal 2 colonnes alignées sur la même hauteur */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Colonne gauche : promesse, statut horaire Europe/Paris, deux CTAs */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              {/* Métadonnées sobrement typographiées (sans pilule ni point clignotant) */}
              <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#4B5968] dark:text-[#9FB0C2]">
                <span className="font-medium text-[#0E5A7B] dark:text-[#3AA0C8]">
                  {siteConfig.hero.kicker}
                </span>
              </div>

              <h1 className="font-display text-balance text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-bold tracking-tight text-[#1C2733] dark:text-[#EEF2F6]">
                {siteConfig.hero.headline}
              </h1>

              <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#4B5968] sm:text-lg dark:text-[#B4C3D2]">
                {siteConfig.hero.subheadline}
              </p>

              {/* Statut horaire réel Europe/Paris (texte explicite + icône, jamais couleur seule) */}
              <div
                aria-live="polite"
                className="mt-6 flex items-start gap-3 border-t border-b border-[#DDE3EA] py-3.5 dark:border-[#233242]"
              >
                <Clock
                  className={`mt-0.5 h-5 w-5 shrink-0 ${
                    status.isOpen
                      ? 'text-[#0E5A7B] dark:text-[#3AA0C8]'
                      : 'text-[#9A6D00] dark:text-[#EAB308]'
                  }`}
                  aria-hidden="true"
                />
                <div className="text-sm">
                  <p className="font-semibold text-[#1C2733] dark:text-[#EEF2F6]">
                    {status.label}
                  </p>
                  <p className="text-[#4B5968] tabular-nums dark:text-[#9FB0C2]">
                    {status.detail}
                  </p>
                </div>
              </div>
            </div>

            {/* Deux CTAs hiérarchisés : Appel immédiat (primaire) + Devis gratuit (secondaire) */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ProtectedPhoneButton
                label={siteConfig.hero.primaryCta}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[#0E5A7B] px-6 py-3 text-base font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#0A4560] dark:bg-[#16739B] dark:hover:bg-[#1E87B5]"
              />

              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#1C2733]/25 bg-white px-5 py-3 text-base font-semibold text-[#1C2733] whitespace-nowrap transition-colors duration-150 hover:border-[#0E5A7B] hover:text-[#0E5A7B] dark:border-[#334659] dark:bg-[#131E29] dark:text-[#EEF2F6] dark:hover:border-[#3AA0C8]"
              >
                <span>{siteConfig.hero.secondaryCta}</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Colonne droite : Visuel côtier mémorable du Golfe du Morbihan */}
          <div className="relative overflow-hidden rounded-xl border border-[#DDE3EA] bg-[#132938] lg:col-span-6 dark:border-[#233242]">
            {!imgError ? (
              <img
                src={siteConfig.hero.image}
                alt={siteConfig.hero.imageAlt}
                width={1280}
                height={720}
                fetchPriority="high"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-64 w-full object-cover sm:h-80 lg:h-full lg:min-h-[400px]"
              />
            ) : (
              <div className="flex h-64 w-full flex-col items-center justify-center bg-gradient-to-br from-[#0E5A7B] via-[#1C2733] to-[#0C141C] p-8 text-center text-white sm:h-80 lg:h-full lg:min-h-[400px]">
                <MapPin className="mb-3 h-8 w-8 text-[#EAB308]" aria-hidden="true" />
                <p className="font-display text-xl font-bold">{siteConfig.business.name}</p>
                <p className="mt-1 text-sm text-white/80">{siteConfig.business.areaLabel}</p>
              </div>
            )}

            {/* Scrim mesuré assurant un contraste > 4.5:1 sur le repère géographique */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0C141C]/85 via-[#0C141C]/45 to-transparent px-5 pt-14 pb-4">
              <p className="flex items-center gap-2 text-sm font-medium text-white">
                <MapPin className="h-4 w-4 shrink-0 text-[#EAB308]" aria-hidden="true" />
                <span>{siteConfig.hero.imageCaption}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bandeau de réassurance pleine largeur sous le bloc Hero */}
        <div
          aria-label="Informations clés et garanties"
          className="mt-10 grid grid-cols-1 divide-y divide-[#DDE3EA] rounded-xl border border-[#DDE3EA] bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x dark:divide-[#233242] dark:border-[#233242] dark:bg-[#131E29]"
        >
          {siteConfig.trustStrip.map((item, idx) => (
            <div
              key={item.label}
              className={`px-5 py-4 ${
                idx >= 2 ? 'sm:border-t sm:border-[#DDE3EA] lg:border-t-0 dark:sm:border-[#233242]' : ''
              } ${idx % 2 === 1 ? 'sm:border-l sm:border-[#DDE3EA] lg:border-l-0 dark:sm:border-[#233242]' : ''}`}
            >
              <p className="text-xs font-medium text-[#4B5968] dark:text-[#9FB0C2]">
                {item.label}
              </p>
              <p className="mt-1 text-base font-semibold text-[#1C2733] tabular-nums dark:text-[#EEF2F6]">
                {item.value}
              </p>
              <p className="mt-0.5 text-xs text-[#4B5968] dark:text-[#9FB0C2]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
