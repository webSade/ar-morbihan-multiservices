import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { ProtectedPhoneButton } from './ProtectedContact';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onNavigateHome: (anchor?: string) => void;
  isHome: boolean;
}

const NAV_LINKS = [
  { label: 'Services', anchor: '#services' },
  { label: 'Réalisations', anchor: '#realisations' },
  { label: 'Avis', anchor: '#avis' },
  { label: 'Questions', anchor: '#faq' },
  { label: 'Contact', anchor: '#contact' },
];

export function Header({ theme, onToggleTheme, onNavigateHome, isHome }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, anchor: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigateHome(anchor);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DDE3EA] bg-[#F7F8F9]/95 backdrop-blur-md dark:border-[#233242] dark:bg-[#0C141C]/95">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-4 px-4 sm:h-16 sm:gap-8 sm:px-6">
        {/* Zone 1 : Wordmark unique sur une ligne */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="font-display inline-flex shrink-0 items-center gap-2.5 text-lg font-bold tracking-tight text-[#1C2733] whitespace-nowrap dark:text-[#EEF2F6]"
          aria-label={`${siteConfig.business.name} — Retour à l’accueil`}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0 text-[#0E5A7B] dark:text-[#3AA0C8]"
          >
            <path
              d="M3 15.5C5.2 13.7 7.4 13.7 9.6 15.5C11.8 17.3 14.2 17.3 16.4 15.5C18.1 14.1 19.7 13.8 21 14.4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M3 19.5C5.2 17.7 7.4 17.7 9.6 19.5C11.8 21.3 14.2 21.3 16.4 19.5C18.1 18.1 19.7 17.8 21 18.4"
              stroke="#D99B00"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M5.5 11.5L12 5.5L18.5 11.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>{siteConfig.business.shortName}</span>
        </a>

        {/* Zone 2 : 5 liens sobres sur une ligne */}
        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.anchor}
              href={isHome ? item.anchor : `/${item.anchor}`}
              onClick={(e) => handleLinkClick(e, item.anchor)}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#4B5968] underline-offset-4 transition-colors duration-150 hover:text-[#0E5A7B] hover:underline dark:text-[#9FB0C2] dark:hover:text-[#EEF2F6]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3 : Bascule clair/sombre + Action principale d'appel */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'}
            title={theme === 'dark' ? 'Mode clair' : 'Mode sombre'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DDE3EA] bg-white text-[#1C2733] transition-colors duration-150 hover:border-[#0E5A7B] hover:text-[#0E5A7B] dark:border-[#233242] dark:bg-[#131E29] dark:text-[#EEF2F6] dark:hover:border-[#3AA0C8]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>

          <ProtectedPhoneButton
            label="Appeler"
            compactMobileLabel="Appeler"
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-[#0E5A7B] px-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#0A4560] dark:bg-[#16739B] dark:hover:bg-[#1E87B5]"
          />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DDE3EA] bg-white text-[#1C2733] lg:hidden dark:border-[#233242] dark:bg-[#131E29] dark:text-[#EEF2F6]"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Menu mobile déroulant */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navigation mobile"
          className="border-t border-[#DDE3EA] bg-white px-4 py-3 lg:hidden dark:border-[#233242] dark:bg-[#131E29]"
        >
          <ul className="flex flex-col divide-y divide-[#EDF1F5] dark:divide-[#1E2B38]">
            {NAV_LINKS.map((item) => (
              <li key={item.anchor}>
                <a
                  href={item.anchor}
                  onClick={(e) => handleLinkClick(e, item.anchor)}
                  className="block py-3 text-base font-medium text-[#1C2733] hover:text-[#0E5A7B] dark:text-[#EEF2F6] dark:hover:text-[#3AA0C8]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
