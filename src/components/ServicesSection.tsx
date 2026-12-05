import { ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';
import { siteConfig, type ServiceItem } from '../config/siteConfig';

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceId: string) => void;
  onOpenServicePage: (slug: string) => void;
}

export function ServicesSection({
  onSelectServiceForQuote,
  onOpenServicePage,
}: ServicesSectionProps) {
  const [plumbingImgError, setPlumbingImgError] = useState(false);

  const renderCard = (service: ServiceItem, spanClass: string, showSideImage = false) => (
    <article
      key={service.id}
      className={`flex flex-col justify-between rounded-xl border border-[#DDE3EA] bg-white p-6 transition-colors duration-150 hover:border-[#0E5A7B]/50 dark:border-[#233242] dark:bg-[#131E29] dark:hover:border-[#3AA0C8]/50 ${spanClass}`}
    >
      <div className={showSideImage ? 'grid grid-cols-1 gap-6 md:grid-cols-12' : ''}>
        <div className={showSideImage ? 'md:col-span-7' : ''}>
          {/* Ligne de métadonnées sobres sans pilule */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#4B5968] dark:text-[#9FB0C2]">
            <span className="tabular-nums text-[#0E5A7B] dark:text-[#3AA0C8]">
              {service.number}.
            </span>
            <span aria-hidden="true">·</span>
            <span>Devis gratuit avant intervention</span>
          </div>

          <h3 className="font-display mt-2.5 text-xl font-bold tracking-tight text-[#1C2733] sm:text-2xl dark:text-[#EEF2F6]">
            {service.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#4B5968] dark:text-[#B4C3D2]">
            {service.description}
          </p>

          <ul className="mt-4 space-y-2 border-t border-[#EDF1F5] pt-4 text-sm text-[#1C2733] dark:border-[#1E2B38] dark:text-[#DCE5EE]">
            {service.tasks.map((task) => (
              <li key={task} className="flex items-start gap-2.5">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0E5A7B] dark:text-[#3AA0C8]"
                  aria-hidden="true"
                />
                <span>{task}</span>
              </li>
            ))}
          </ul>
        </div>

        {showSideImage && service.image && (
          <div className="overflow-hidden rounded-lg border border-[#DDE3EA] bg-[#EDF1F5] md:col-span-5 dark:border-[#233242] dark:bg-[#0C141C]">
            {!plumbingImgError ? (
              <img
                src={service.image}
                alt={service.imageAlt || service.title}
                width={800}
                height={600}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setPlumbingImgError(true)}
                className="h-52 w-full object-cover md:h-full"
              />
            ) : (
              <div className="flex h-52 w-full items-center justify-center p-4 text-center text-sm text-[#4B5968] md:h-full dark:text-[#9FB0C2]">
                {service.title}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Pied de carte : délai + actions */}
      <div className="mt-6 border-t border-[#EDF1F5] pt-4 dark:border-[#1E2B38]">
        <div className="mb-4 space-y-1 text-xs text-[#4B5968] dark:text-[#9FB0C2]">
          <p className="font-medium text-[#1C2733] dark:text-[#DCE5EE]">
            Délai : {service.urgencyNote}
          </p>
          <p>{service.indicativeRate}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectServiceForQuote(service.id)}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#0E5A7B] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#0A4560] dark:bg-[#16739B] dark:hover:bg-[#1E87B5]"
          >
            <span>Demander un devis</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onOpenServicePage(service.slug)}
            className="text-sm font-medium text-[#0E5A7B] underline-offset-4 transition-colors hover:underline whitespace-nowrap dark:text-[#3AA0C8]"
          >
            En savoir plus
          </button>
        </div>
      </div>
    </article>
  );

  const [plomberie, bricolage, jardin, nettoyage, conciergerie] = siteConfig.services;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#0E5A7B] dark:text-[#3AA0C8]">
            Nos prestations dans le Morbihan
          </p>
          <h2
            id="services-heading"
            className="font-display text-balance mt-2 text-3xl font-bold tracking-tight text-[#1C2733] sm:text-4xl dark:text-[#EEF2F6]"
          >
            Cinq savoir-faire concrets pour votre maison et vos extérieurs
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4B5968] dark:text-[#B4C3D2]">
            Choisissez la prestation souhaitée pour nous contacter directement par téléphone ou par
            e-mail et obtenir un devis gratuit.
          </p>
        </div>

        {/* Grille éditoriale asymétrique : 7+5 sur le 1er rang, 4+4+4 sur le 2e rang */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {renderCard(plomberie, 'lg:col-span-7', true)}
          {renderCard(bricolage, 'lg:col-span-5')}
          {renderCard(jardin, 'lg:col-span-4')}
          {renderCard(nettoyage, 'lg:col-span-4')}
          {renderCard(conciergerie, 'lg:col-span-4')}
        </div>
      </div>
    </section>
  );
}
