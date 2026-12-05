import { siteConfig } from '../config/siteConfig';
import { ProtectedInlineEmail, ProtectedInlinePhone } from './ProtectedContact';

interface FooterProps {
  onOpenLegal: (page: 'mentions' | 'confidentialite') => void;
  onOpenServicePage: (slug: string) => void;
  onOpenCookieSettings: () => void;
  onNavigateHome: (anchor?: string) => void;
}

export function Footer({
  onOpenLegal,
  onOpenServicePage,
  onOpenCookieSettings,
  onNavigateHome,
}: FooterProps) {
  const { business, hours, services } = siteConfig;

  return (
    <footer className="border-t border-[#DDE3EA] bg-white pt-12 pb-24 md:pb-12 dark:border-[#233242] dark:bg-[#131E29]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Identité & coordonnées protégées anti-spam */}
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('#top');
              }}
              className="font-display text-lg font-bold tracking-tight text-[#1C2733] dark:text-[#EEF2F6]"
            >
              {business.name}
            </a>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#4B5968] dark:text-[#9FB0C2]">
              {business.ownerName} — {business.legalStatus}. Interventions de proximité à Vannes,
              Auray, Arradon, Séné, Baden, Sarzeau, Carnac et autour du Golfe du Morbihan (56).
            </p>
            <dl className="mt-4 space-y-1.5 text-sm text-[#4B5968] dark:text-[#B4C3D2]">
              <div>
                <dt className="sr-only">Téléphone</dt>
                <dd>
                  <ProtectedInlinePhone
                    label="Afficher le numéro de téléphone"
                    className="font-semibold text-[#1C2733] hover:text-[#0E5A7B] dark:text-[#EEF2F6] dark:hover:text-[#3AA0C8]"
                  />
                </dd>
              </div>
              <div>
                <dt className="sr-only">E-mail</dt>
                <dd>
                  <ProtectedInlineEmail
                    label="Afficher l’adresse e-mail"
                    className="hover:text-[#0E5A7B] dark:hover:text-[#3AA0C8]"
                  />
                </dd>
              </div>
              <div>
                <dt className="sr-only">Horaires</dt>
                <dd>{hours.displayDetail}</dd>
              </div>
              <div className="pt-1 text-xs text-[#4B5968] tabular-nums dark:text-[#9FB0C2]">
                SIRET : {business.siret} · {business.vatMention}
              </div>
            </dl>
          </div>

          {/* Pages services locales (URLs propres crawlables pour SEO local) */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-[#1C2733] dark:text-[#EEF2F6]">
              Prestations dans le Morbihan
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#4B5968] dark:text-[#9FB0C2]">
              {services.map((s) => (
                <li key={s.slug}>
                  <a
                    href={`/services/${s.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenServicePage(s.slug);
                    }}
                    className="underline-offset-4 transition-colors hover:text-[#0E5A7B] hover:underline dark:hover:text-[#3AA0C8]"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Informations légales & vie privée */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#1C2733] dark:text-[#EEF2F6]">
              Informations légales
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#4B5968] dark:text-[#9FB0C2]">
              <li>
                <a
                  href="/mentions-legales"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenLegal('mentions');
                  }}
                  className="underline-offset-4 transition-colors hover:text-[#0E5A7B] hover:underline dark:hover:text-[#3AA0C8]"
                >
                  Mentions légales
                </a>
              </li>
              <li>
                <a
                  href="/confidentialite"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenLegal('confidentialite');
                  }}
                  className="underline-offset-4 transition-colors hover:text-[#0E5A7B] hover:underline dark:hover:text-[#3AA0C8]"
                >
                  Politique de confidentialité (RGPD)
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCookieSettings}
                  className="underline-offset-4 transition-colors hover:text-[#0E5A7B] hover:underline dark:hover:text-[#3AA0C8]"
                >
                  Gérer mes cookies
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-[#EDF1F5] pt-6 text-xs text-[#4B5968] sm:flex-row dark:border-[#1E2B38] dark:text-[#9FB0C2]">
          <p>
            © {new Date().getFullYear()} {business.name} — {business.address.postcode}{' '}
            {business.address.city}, {business.address.department}.
          </p>
          <p>Aucun suivi publicitaire · Site conçu dans le respect des recommandations CNIL.</p>
        </div>
      </div>
    </footer>
  );
}
