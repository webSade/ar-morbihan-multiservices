import { Clock, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { ProtectedContactCard } from './ProtectedContact';

interface ContactFormSectionProps {
  preselectedServiceId: string;
}

export function ContactFormSection({ preselectedServiceId }: ContactFormSectionProps) {
  const selectedService = siteConfig.services.find((s) => s.id === preselectedServiceId);
  const mailSubject = selectedService
    ? `Demande de devis — ${selectedService.title}`
    : 'Demande de devis — Ar Mor Bihan Multiservices';
  const mailBody = selectedService
    ? `Bonjour,\n\nJe souhaite un devis pour : ${selectedService.title}.\nCommune :\nTéléphone :\nDétails de mon besoin :\n`
    : `Bonjour,\n\nJe souhaite obtenir un devis.\nCommune :\nTéléphone :\nDétails de mon besoin :\n`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-b border-[#DDE3EA] bg-white py-16 sm:py-20 dark:border-[#233242] dark:bg-[#131E29]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#0E5A7B] dark:text-[#3AA0C8]">
              Contact & devis gratuit
            </p>
            <h2
              id="contact-heading"
              className="font-display text-balance mt-2 text-3xl font-bold tracking-tight text-[#1C2733] sm:text-4xl dark:text-[#EEF2F6]"
            >
              Appelez ou écrivez directement à votre artisan
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5968] dark:text-[#B4C3D2]">
              Aucun intermédiaire : vous échangez directement avec {siteConfig.business.ownerName}{' '}
              pour convenir d’un devis gratuit ou d’une intervention rapide autour de Vannes, Auray
              et du Golfe du Morbihan.
            </p>

            {selectedService && (
              <p className="mt-4 text-sm text-[#4B5968] dark:text-[#B4C3D2]">
                Prestation sélectionnée :{' '}
                <strong className="text-[#1C2733] dark:text-[#EEF2F6]">
                  {selectedService.title}
                </strong>
              </p>
            )}

            <div className="mt-5 space-y-2 text-sm text-[#4B5968] dark:text-[#9FB0C2]">
              <p className="flex items-center gap-2">
                <Clock
                  className="h-4 w-4 shrink-0 text-[#0E5A7B] dark:text-[#3AA0C8]"
                  aria-hidden="true"
                />
                <span>{siteConfig.hours.displayDetail}</span>
              </p>
              <p className="flex items-center gap-2 text-xs">
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-[#0E5A7B] dark:text-[#3AA0C8]"
                  aria-hidden="true"
                />
                <span>
                  Coordonnées affichées en un clic (protection anti-spam sans CAPTCHA).
                </span>
              </p>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-6">
            <ProtectedContactCard
              kind="phone"
              subtitle={`Appel direct (${siteConfig.hours.displaySummary})`}
              hiddenActionText="Afficher et appeler le numéro"
            />

            <ProtectedContactCard
              kind="email"
              subtitle="Courriel direct (objet pré-rempli)"
              hiddenActionText="Afficher l’adresse e-mail"
              emailSubject={mailSubject}
              emailBody={mailBody}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
