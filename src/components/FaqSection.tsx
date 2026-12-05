import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { ProtectedInlinePhone } from './ProtectedContact';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(siteConfig.faqs[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold text-[#0E5A7B] dark:text-[#3AA0C8]">
              Questions fréquentes
            </p>
            <h2
              id="faq-heading"
              className="font-display text-balance mt-2 text-3xl font-bold tracking-tight text-[#1C2733] sm:text-4xl dark:text-[#EEF2F6]"
            >
              Tout ce qu’il faut savoir avant notre passage
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5968] dark:text-[#B4C3D2]">
              Une question particulière sur un chantier, une urgence ou un devis ?{' '}
              <ProtectedInlinePhone
                label="Afficher le numéro de téléphone"
                className="font-semibold text-[#0E5A7B] hover:text-[#0A4560] dark:text-[#3AA0C8]"
              />
              .
            </p>
          </div>

          <div className="divide-y divide-[#DDE3EA] rounded-xl border border-[#DDE3EA] bg-white lg:col-span-8 dark:divide-[#233242] dark:border-[#233242] dark:bg-[#131E29]">
            {siteConfig.faqs.map((faq) => {
              const isOpen = openId === faq.id;
              const panelId = `panel-${faq.id}`;
              return (
                <div key={faq.id}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(faq.id)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-semibold text-[#1C2733] transition-colors hover:text-[#0E5A7B] dark:text-[#EEF2F6] dark:hover:text-[#3AA0C8]"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#4B5968] transition-transform duration-150 dark:text-[#9FB0C2] ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={panelId}
                      className="px-6 pb-5 text-sm leading-relaxed text-[#4B5968] dark:text-[#B4C3D2]"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
