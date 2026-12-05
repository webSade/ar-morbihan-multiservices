import { ArrowLeft, ArrowRight, Check, ChevronRight, ShieldCheck } from 'lucide-react';
import { siteConfig, type ServiceItem } from '../config/siteConfig';
import { ProtectedPhoneButton } from './ProtectedContact';

interface ServiceDetailPageProps {
  service: ServiceItem;
  onBackHome: () => void;
  onRequestQuoteForService: (serviceId: string) => void;
  onOpenOtherService: (slug: string) => void;
}

export function ServiceDetailPage({
  service,
  onBackHome,
  onRequestQuoteForService,
  onOpenOtherService,
}: ServiceDetailPageProps) {
  const otherServices = siteConfig.services.filter((s) => s.id !== service.id);

  return (
    <main className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6">
        <nav aria-label="Fil d’Ariane" className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-[#4B5968] dark:text-[#9FB0C2]">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackHome();
            }}
            className="hover:text-[#0E5A7B] hover:underline dark:hover:text-[#3AA0C8]"
          >
            Accueil
          </a>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Prestations</span>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="font-medium text-[#1C2733] dark:text-[#EEF2F6]" aria-current="page">
            {service.shortTitle}
          </span>
        </nav>

        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#0E5A7B] underline-offset-4 hover:underline dark:text-[#3AA0C8]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Toutes nos prestations</span>
        </button>

        <article className="mt-6 rounded-xl border border-[#DDE3EA] bg-white p-6 sm:p-10 dark:border-[#233242] dark:bg-[#131E29]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#4B5968] dark:text-[#9FB0C2]">
            <span className="text-[#0E5A7B] dark:text-[#3AA0C8]">
              Prestation {service.number}
            </span>
            <span aria-hidden="true">·</span>
            <span>{siteConfig.business.areaLabel}</span>
            <span aria-hidden="true">·</span>
            <span>Devis gratuit avant intervention</span>
          </div>

          <h1 className="font-display text-balance mt-3 text-3xl font-bold tracking-tight text-[#1C2733] sm:text-4xl dark:text-[#EEF2F6]">
            {service.seoPage.h1}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#4B5968] sm:text-lg dark:text-[#B4C3D2]">
            {service.seoPage.localIntro}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ProtectedPhoneButton
              label="Appeler maintenant"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0E5A7B] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#0A4560] dark:bg-[#16739B]"
            />

            <button
              type="button"
              onClick={() => onRequestQuoteForService(service.id)}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#1C2733]/25 bg-[#F7F8F9] px-5 py-2.5 text-sm font-semibold text-[#1C2733] whitespace-nowrap transition-colors hover:border-[#0E5A7B] dark:border-[#334659] dark:bg-[#0C141C] dark:text-[#EEF2F6]"
            >
              <span>Demander un devis gratuit</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          {/* Contexte local Morbihan */}
          <div className="mt-8 border-t border-[#EDF1F5] pt-6 dark:border-[#1E2B38]">
            <h2 className="font-display text-xl font-bold text-[#1C2733] dark:text-[#EEF2F6]">
              Intervention adaptée au littoral morbihannais
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5968] dark:text-[#B4C3D2]">
              {service.seoPage.localContext}
            </p>
          </div>

          {/* Tâches incluses */}
          <div className="mt-8 border-t border-[#EDF1F5] pt-6 dark:border-[#1E2B38]">
            <h2 className="font-display text-xl font-bold text-[#1C2733] dark:text-[#EEF2F6]">
              Exemples d’interventions réalisées
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {service.tasks.map((task) => (
                <li
                  key={task}
                  className="flex items-start gap-2.5 rounded-lg border border-[#EDF1F5] bg-[#F7F8F9] p-3.5 text-sm text-[#1C2733] dark:border-[#1E2B38] dark:bg-[#0C141C] dark:text-[#DCE5EE]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0E5A7B] dark:text-[#3AA0C8]"
                    aria-hidden="true"
                  />
                  <span>{task}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Déroulé en 3 étapes */}
          <div className="mt-8 border-t border-[#EDF1F5] pt-6 dark:border-[#1E2B38]">
            <h2 className="font-display text-xl font-bold text-[#1C2733] dark:text-[#EEF2F6]">
              Comment se déroule notre passage
            </h2>
            <ol className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              {service.seoPage.processSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-lg border border-[#DDE3EA] p-4 dark:border-[#233242]"
                >
                  <p className="text-xs font-semibold text-[#0E5A7B] tabular-nums dark:text-[#3AA0C8]">
                    Étape 0{index + 1}
                  </p>
                  <h3 className="mt-1 text-sm font-bold text-[#1C2733] dark:text-[#EEF2F6]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4B5968] dark:text-[#9FB0C2]">
                    {step.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Garanties & fiscalité */}
          <div className="mt-8 flex items-start gap-3 rounded-lg border border-[#DDE3EA] bg-[#F7F8F9] p-4 text-xs leading-relaxed text-[#4B5968] dark:border-[#233242] dark:bg-[#0C141C] dark:text-[#B4C3D2]">
            <ShieldCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-[#0E5A7B] dark:text-[#3AA0C8]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-[#1C2733] dark:text-[#EEF2F6]">
                {service.indicativeRate}
              </p>
              <p className="mt-1">{service.seoPage.guaranteeNote}</p>
            </div>
          </div>
        </article>

        {/* Liens vers les autres prestations */}
        <section aria-label="Autres services" className="mt-10">
          <h2 className="font-display text-lg font-bold text-[#1C2733] dark:text-[#EEF2F6]">
            Découvrir nos autres prestations dans le Morbihan
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {otherServices.map((other) => (
              <button
                key={other.id}
                type="button"
                onClick={() => onOpenOtherService(other.slug)}
                className="flex items-center justify-between gap-3 rounded-lg border border-[#DDE3EA] bg-white px-4 py-3 text-left text-sm font-semibold text-[#1C2733] transition-colors hover:border-[#0E5A7B] hover:text-[#0E5A7B] dark:border-[#233242] dark:bg-[#131E29] dark:text-[#EEF2F6] dark:hover:border-[#3AA0C8]"
              >
                <span>{other.title}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
