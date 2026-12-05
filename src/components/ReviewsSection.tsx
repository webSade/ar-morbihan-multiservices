import { ExternalLink, MessageSquarePlus, ShieldCheck, Star } from 'lucide-react';
import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';

export function ReviewsSection() {
  const [selectedService, setSelectedService] = useState<string>('tous');
  const { reviews, services } = siteConfig;

  const filterOptions = [
    { id: 'tous', label: 'Tous les services' },
    ...services.map((s) => ({ id: s.id, label: s.shortTitle })),
  ];

  const filteredReviews =
    selectedService === 'tous'
      ? reviews.items
      : reviews.items.filter((r) => r.serviceId === selectedService);

  const hasVerifiedReviews = reviews.items.length > 0 && reviews.aggregateRating !== null;

  return (
    <section
      id="avis"
      aria-labelledby="reviews-heading"
      className="border-t border-b border-[#DDE3EA] bg-white py-16 sm:py-20 dark:border-[#233242] dark:bg-[#131E29]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0E5A7B] dark:text-[#3AA0C8]">
              Avis clients vérifiés
            </p>
            <h2
              id="reviews-heading"
              className="font-display text-balance mt-2 text-3xl font-bold tracking-tight text-[#1C2733] sm:text-4xl dark:text-[#EEF2F6]"
            >
              La confiance locale, mesurée uniquement sur des avis authentiques
            </h2>
          </div>

          {/* Note globale Google Business Profile + liens directs */}
          <div className="flex flex-wrap items-center gap-4 rounded-xl border border-[#DDE3EA] bg-[#F7F8F9] px-5 py-3.5 dark:border-[#233242] dark:bg-[#0C141C]">
            <div>
              <div className="flex items-center gap-1.5">
                <Star
                  className="h-4 w-4 text-[#D99B00] dark:text-[#EAB308]"
                  fill={hasVerifiedReviews ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                <span className="font-display text-lg font-bold text-[#1C2733] tabular-nums dark:text-[#EEF2F6]">
                  {hasVerifiedReviews ? `${reviews.aggregateRating?.toFixed(1)} / 5` : 'Fiche Google'}
                </span>
              </div>
              <p className="text-xs text-[#4B5968] tabular-nums dark:text-[#9FB0C2]">
                {hasVerifiedReviews
                  ? `Basé sur ${reviews.totalGoogleReviews} avis Google`
                  : 'Aucun avis fictif publié'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-l border-[#DDE3EA] pl-4 dark:border-[#233242]">
              <a
                href={reviews.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#C9D3DE] bg-white px-3.5 py-2 text-xs font-semibold text-[#1C2733] whitespace-nowrap transition-colors hover:border-[#0E5A7B] hover:text-[#0E5A7B] dark:border-[#2A3B4D] dark:bg-[#131E29] dark:text-[#EEF2F6]"
              >
                <span>Voir sur Google</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={reviews.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0E5A7B] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#0A4560] dark:bg-[#16739B] dark:hover:bg-[#1E87B5]"
              >
                <MessageSquarePlus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Laisser un avis</span>
              </a>
            </div>
          </div>
        </div>

        {/* Filtres par prestation (boutons interactifs fonctionnels) */}
        <div
          role="group"
          aria-label="Filtrer les avis par service"
          className="mt-8 flex flex-wrap items-center gap-1.5"
        >
          {filterOptions.map((opt) => {
            const active = selectedService === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedService(opt.id)}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                  active
                    ? 'bg-[#0E5A7B] text-white dark:bg-[#16739B]'
                    : 'border border-[#DDE3EA] bg-[#F7F8F9] text-[#4B5968] hover:border-[#0E5A7B]/40 hover:text-[#1C2733] dark:border-[#233242] dark:bg-[#0C141C] dark:text-[#9FB0C2] dark:hover:text-[#EEF2F6]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Liste des avis vérifiés ou état honnête en attente de liaison Google */}
        {filteredReviews.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredReviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-xl border border-[#DDE3EA] bg-[#F7F8F9] p-6 dark:border-[#233242] dark:bg-[#0C141C]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#4B5968] dark:text-[#9FB0C2]">
                    <span className="font-semibold text-[#0E5A7B] dark:text-[#3AA0C8]">
                      {review.serviceLabel}
                    </span>
                    <span className="tabular-nums">{review.dateFr}</span>
                  </div>

                  <div
                    className="mt-3 flex items-center gap-1 text-[#D99B00] dark:text-[#EAB308]"
                    aria-label={`Note de ${review.rating} sur 5`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4"
                        fill={i < review.rating ? 'currentColor' : 'none'}
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#1C2733] dark:text-[#DCE5EE]">
                    « {review.comment} »
                  </p>
                </div>

                <div className="mt-5 border-t border-[#DDE3EA] pt-3 text-xs text-[#4B5968] dark:border-[#233242] dark:text-[#9FB0C2]">
                  <span className="font-semibold text-[#1C2733] dark:text-[#EEF2F6]">
                    {review.author}
                  </span>
                  <span aria-hidden="true"> · </span>
                  <span>{review.commune}</span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-xl border border-[#DDE3EA] bg-[#F7F8F9] p-6 sm:p-8 dark:border-[#233242] dark:bg-[#0C141C]">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1C2733] dark:text-[#EEF2F6]">
                  <ShieldCheck
                    className="h-5 w-5 shrink-0 text-[#0E5A7B] dark:text-[#3AA0C8]"
                    aria-hidden="true"
                  />
                  <span>
                    {reviews.items.length === 0
                      ? 'Engagement transparence : aucun faux témoignage sur ce site'
                      : 'Aucun avis enregistré pour cette prestation pour le moment'}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5968] dark:text-[#B4C3D2]">
                  {reviews.items.length === 0
                    ? 'Tous nos retours clients sont recueillis directement sur notre fiche Google Business Profile. Vous pouvez consulter les avis en direct sur Google ou partager votre retour après une intervention.'
                    : 'Essayez de sélectionner « Tous les services » ou consultez l’ensemble de nos avis vérifiés directement sur Google.'}
                </p>
              </div>

              <a
                href={reviews.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg border border-[#0E5A7B] bg-white px-4 py-2.5 text-sm font-semibold text-[#0E5A7B] whitespace-nowrap transition-colors hover:bg-[#0E5A7B] hover:text-white dark:border-[#3AA0C8] dark:bg-[#131E29] dark:text-[#3AA0C8] dark:hover:bg-[#16739B] dark:hover:text-white"
              >
                <span>Consulter la fiche Google</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
