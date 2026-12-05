import { ArrowLeft } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { ProtectedInlineEmail, ProtectedInlinePhone } from './ProtectedContact';

interface LegalPageProps {
  page: 'mentions' | 'confidentialite';
  onBackHome: () => void;
  onOpenCookieSettings: () => void;
}

export function LegalPages({ page, onBackHome, onOpenCookieSettings }: LegalPageProps) {
  const { business, legal } = siteConfig;

  return (
    <main className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#0E5A7B] underline-offset-4 hover:underline dark:text-[#3AA0C8]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Retour à l’accueil</span>
        </button>

        {page === 'mentions' ? (
          <article className="mt-6 rounded-xl border border-[#DDE3EA] bg-white p-6 sm:p-10 dark:border-[#233242] dark:bg-[#131E29]">
            <p className="text-xs font-medium text-[#4B5968] dark:text-[#9FB0C2]">
              Dernière mise à jour : {legal.lastUpdatedFr}
            </p>
            <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#1C2733] dark:text-[#EEF2F6]">
              Mentions légales
            </h1>

            <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#4B5968] dark:text-[#B4C3D2]">
              <section>
                <h2 className="font-display text-lg font-bold text-[#1C2733] dark:text-[#EEF2F6]">
                  1. Éditeur du site
                </h2>
                <p className="mt-2">
                  Le présent site est édité par <strong>{business.name}</strong>, entreprise
                  exploitée par <strong>{business.ownerName}</strong> ({business.legalStatus}).
                </p>
                <ul className="mt-3 list-disc space-y-1 pl-5">
                  <li>
                    <strong>Numéro SIRET :</strong>{' '}
                    <span className="tabular-nums">{business.siret}</span>
                  </li>
                  <li>
                    <strong>Adresse professionnelle :</strong> {business.address.street},{' '}
                    {business.address.postcode} {business.address.city}, {business.address.country}
                  </li>
                  <li>
                    <strong>Téléphone :</strong>{' '}
                    <ProtectedInlinePhone
                      label="Afficher le numéro"
                      className="text-[#0E5A7B] dark:text-[#3AA0C8]"
                    />
                  </li>
                  <li>
                    <strong>Courriel :</strong>{' '}
                    <ProtectedInlineEmail
                      label="Afficher l’adresse e-mail"
                      className="text-[#0E5A7B] dark:text-[#3AA0C8]"
                    />
                  </li>
                  <li>
                    <strong>Directeur de la publication :</strong> {legal.publicationDirector}
                  </li>
                  <li>
                    <strong>Régime fiscal :</strong> {business.vatMention}
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-lg font-bold text-[#1C2733] dark:text-[#EEF2F6]">
                  2. Assurance professionnelle
                </h2>
                <p className="mt-2">
                  Assurance Responsabilité Civile Professionnelle (RC Pro) :{' '}
                  {legal.insuranceProvider}.
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-bold text-[#1C2733] dark:text-[#EEF2F6]">
                  3. Hébergement du site
                </h2>
                <p className="mt-2">
                  <strong>Hébergeur :</strong> {legal.hostingProvider.name}
                  <br />
                  <strong>Adresse :</strong> {legal.hostingProvider.address}
                  <br />
                  <strong>Téléphone :</strong> {legal.hostingProvider.phone}
                  <br />
                  <strong>Site web :</strong> {legal.hostingProvider.website}
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-bold text-[#1C2733] dark:text-[#EEF2F6]">
                  4. Médiation de la consommation
                </h2>
                <p className="mt-2">
                  Conformément aux articles L.616-1 et R.616-1 du Code de la consommation, en cas de
                  litige non résolu à l’amiable, vous pouvez recourir gratuitement au médiateur de
                  la consommation dont relève l’entreprise :
                </p>
                <p className="mt-2">
                  <strong>Organisme :</strong> {legal.consumerMediator.name}
                  <br />
                  <strong>Adresse :</strong> {legal.consumerMediator.address}
                  <br />
                  <strong>Site web :</strong> {legal.consumerMediator.website}
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-bold text-[#1C2733] dark:text-[#EEF2F6]">
                  5. Propriété intellectuelle
                </h2>
                <p className="mt-2">
                  L’ensemble des textes, photographies et éléments graphiques présents sur ce site
                  sont la propriété exclusive de {business.name}, sauf mention contraire. Toute
                  reproduction non autorisée est interdite.
                </p>
              </section>
            </div>
          </article>
        ) : (
          <article className="mt-6 rounded-xl border border-[#DDE3EA] bg-white p-6 sm:p-10 dark:border-[#233242] dark:bg-[#131E29]">
            <p className="text-xs font-medium text-[#4B5968] dark:text-[#9FB0C2]">
              Dernière mise à jour : {legal.lastUpdatedFr}
            </p>
            <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#1C2733] dark:text-[#EEF2F6]">
              Politique de confidentialité (RGPD)
            </h1>

            <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#4B5968] dark:text-[#B4C3D2]">
              <section>
                <h2 className="font-display text-lg font-bold text-[#1C2733] dark:text-[#EEF2F6]">
                  1. Responsable de traitement
                </h2>
                <p className="mt-2">
                  Les données personnelles échangées lors d’une prise de contact sont traitées par{' '}
                  <strong>{business.name}</strong> ({business.ownerName}), joignable par courriel (
                  <ProtectedInlineEmail
                    label="afficher l’adresse e-mail"
                    className="text-[#0E5A7B] dark:text-[#3AA0C8]"
                  />
                  ).
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-bold text-[#1C2733] dark:text-[#EEF2F6]">
                  2. Données collectées et finalité
                </h2>
                <p className="mt-2">
                  Lorsque vous nous contactez par téléphone ou par courriel, nous utilisons
                  uniquement les informations nécessaires pour vous répondre et chiffrer votre
                  besoin. Aucune base de données commerciale ni espace compte utilisateur n’est
                  créée sur ce site. Vos données ne sont jamais vendues ni cédées à des tiers.
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-bold text-[#1C2733] dark:text-[#EEF2F6]">
                  3. Base légale et durée de conservation
                </h2>
                <p className="mt-2">
                  Le traitement repose sur votre consentement explicite (article 6.1.a du RGPD) et
                  sur l’exécution de mesures précontractuelles à votre demande (article 6.1.b). Les
                  échanges liés à une demande de devis sans suite sont conservés au maximum{' '}
                  <strong>{legal.dataRetentionYears} ans</strong> à compter du dernier contact. Les
                  factures établies après intervention sont conservées 10 ans conformément aux
                  obligations comptables légales françaises.
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-bold text-[#1C2733] dark:text-[#EEF2F6]">
                  4. Vos droits sur vos données
                </h2>
                <p className="mt-2">
                  Conformément au RGPD et à la loi Informatique et Libertés, vous disposez d’un
                  droit d’accès, de rectification, d’effacement, de limitation, d’opposition et de
                  portabilité de vos données. Pour exercer vos droits, contactez-nous par courriel (
                  <ProtectedInlineEmail
                    label="afficher l’adresse e-mail"
                    className="text-[#0E5A7B] dark:text-[#3AA0C8]"
                  />
                  ). En cas de désaccord, vous pouvez introduire une réclamation auprès de la{' '}
                  <strong>CNIL</strong> (www.cnil.fr).
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-bold text-[#1C2733] dark:text-[#EEF2F6]">
                  5. Cookies et services tiers
                </h2>
                <p className="mt-2">
                  Ce site fonctionne sans cookie publicitaire ni mesure d’audience intrusive. Le
                  choix de thème (clair/sombre) et votre préférence cookies sont enregistrés
                  localement sur votre appareil à des fins strictement techniques.
                </p>
                <button
                  type="button"
                  onClick={onOpenCookieSettings}
                  className="mt-3 inline-flex min-h-[40px] items-center rounded-lg border border-[#0E5A7B] px-4 py-2 text-xs font-semibold text-[#0E5A7B] transition-colors hover:bg-[#0E5A7B] hover:text-white dark:border-[#3AA0C8] dark:text-[#3AA0C8]"
                >
                  Modifier mes choix de cookies
                </button>
              </section>
            </div>
          </article>
        )}
      </div>
    </main>
  );
}
