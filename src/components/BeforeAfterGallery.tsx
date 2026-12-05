import { MoveHorizontal } from 'lucide-react';
import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';

export function BeforeAfterGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [position, setPosition] = useState(50);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const current = siteConfig.gallery[activeIndex] ?? siteConfig.gallery[0];

  const handleSelectProject = (index: number) => {
    setActiveIndex(index);
    setPosition(50);
  };

  return (
    <section
      id="realisations"
      aria-labelledby="gallery-heading"
      className="py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0E5A7B] dark:text-[#3AA0C8]">
              Réalisations avant / après
            </p>
            <h2
              id="gallery-heading"
              className="font-display text-balance mt-2 text-3xl font-bold tracking-tight text-[#1C2733] sm:text-4xl dark:text-[#EEF2F6]"
            >
              Un travail propre, visible dès le premier coup d’œil
            </h2>
          </div>

          {/* Onglets fonctionnels pour basculer entre les chantiers */}
          <div
            role="tablist"
            aria-label="Choisir une réalisation avant/après"
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#DDE3EA] bg-white p-1 dark:border-[#233242] dark:bg-[#131E29]"
          >
            {siteConfig.gallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                onClick={() => handleSelectProject(idx)}
                className={`rounded-md px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                  idx === activeIndex
                    ? 'bg-[#0E5A7B] text-white dark:bg-[#16739B]'
                    : 'text-[#4B5968] hover:text-[#1C2733] dark:text-[#9FB0C2] dark:hover:text-[#EEF2F6]'
                }`}
              >
                {item.serviceLabel} · {item.commune.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Comparateur Avant / Après accessible au clavier et tactile */}
        <div className="mt-8 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#DDE3EA] bg-[#1C2733] select-none dark:border-[#233242]">
              {/* Image APRÈS (couche de fond) */}
              {!failedImages[`after-${current.id}`] ? (
                <img
                  src={current.afterImage}
                  alt={current.afterAlt}
                  width={1200}
                  height={900}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [`after-${current.id}`]: true }))
                  }
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-[#0E5A7B]/20 text-sm text-white">
                  Photo après intervention — {current.title}
                </div>
              )}

              {/* Image AVANT (découpée par clipPath selon le curseur) */}
              <div
                className="absolute inset-0"
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              >
                {!failedImages[`before-${current.id}`] ? (
                  <img
                    src={current.beforeImage}
                    alt={current.beforeAlt}
                    width={1200}
                    height={900}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [`before-${current.id}`]: true }))
                    }
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#1C2733] text-sm text-white">
                    Photo avant intervention — {current.title}
                  </div>
                )}
              </div>

              {/* Repères Avant / Après contrastés */}
              <div className="pointer-events-none absolute top-3 left-3 rounded bg-[#0C141C]/80 px-2.5 py-1 text-xs font-semibold text-white">
                Avant
              </div>
              <div className="pointer-events-none absolute top-3 right-3 rounded bg-[#0E5A7B]/90 px-2.5 py-1 text-xs font-semibold text-white">
                Après
              </div>

              {/* Ligne verticale + poignée */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-sm"
                style={{ left: `${position}%` }}
              >
                <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#0E5A7B] text-white shadow-md">
                  <MoveHorizontal className="h-4 w-4" />
                </div>
              </div>

              {/* Contrôle natif range recouvrant le cadre : tactile, souris et clavier RGAA */}
              <input
                type="range"
                min={0}
                max={100}
                value={position}
                onChange={(e) => setPosition(Number(e.target.value))}
                aria-label={`Comparer avant et après pour : ${current.title}`}
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>
            <p className="mt-2.5 text-xs text-[#4B5968] dark:text-[#9FB0C2]">
              Glissez le curseur de gauche à droite (ou utilisez les flèches du clavier) pour comparer.
            </p>
          </div>

          {/* Fiche descriptive du chantier */}
          <div className="flex flex-col justify-between rounded-xl border border-[#DDE3EA] bg-white p-6 lg:col-span-4 dark:border-[#233242] dark:bg-[#131E29]">
            <div>
              <div className="flex flex-wrap items-center gap-x-2 text-xs font-medium text-[#4B5968] dark:text-[#9FB0C2]">
                <span className="text-[#0E5A7B] dark:text-[#3AA0C8]">{current.serviceLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{current.commune}</span>
                <span aria-hidden="true">·</span>
                <span>{current.dateLabel}</span>
              </div>

              <h3 className="font-display mt-3 text-2xl font-bold text-[#1C2733] dark:text-[#EEF2F6]">
                {current.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#4B5968] dark:text-[#B4C3D2]">
                {current.summary}
              </p>
            </div>

            <div className="mt-6 border-t border-[#EDF1F5] pt-4 text-xs text-[#4B5968] dark:border-[#1E2B38] dark:text-[#9FB0C2]">
              <p className="font-semibold text-[#1C2733] dark:text-[#EEF2F6]">
                Propriétaire à distance ?
              </p>
              <p className="mt-1">
                Nous envoyons systématiquement des photos avant et après intervention par e-mail dès
                la fin de notre passage.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
