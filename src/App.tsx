import { useEffect, useState } from 'react';
import { BeforeAfterGallery } from './components/BeforeAfterGallery';
import { ContactFormSection } from './components/ContactFormSection';
import { CookieBanner, type ConsentPreferences } from './components/CookieBanner';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LegalPages } from './components/LegalPages';
import { ReviewsSection } from './components/ReviewsSection';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import { ServicesSection } from './components/ServicesSection';
import { StickyMobileBar } from './components/StickyMobileBar';
import { siteConfig } from './config/siteConfig';

type RouteState =
  | { type: 'home' }
  | { type: 'legal'; page: 'mentions' | 'confidentialite' }
  | { type: 'service'; slug: string };

const CONSENT_STORAGE_KEY = 'amb_consent_v1';
const THEME_STORAGE_KEY = 'amb_theme';

/**
 * Résout la route depuis des URL propres crawlables (/services/..., /mentions-legales)
 * tout en conservant la compatibilité avec les anciens liens hash (#/...).
 */
function parseCurrentRoute(pathname: string, hash: string): RouteState {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';

  if (cleanPath === '/mentions-legales' || hash === '#/mentions-legales') {
    return { type: 'legal', page: 'mentions' };
  }
  if (cleanPath === '/confidentialite' || hash === '#/confidentialite') {
    return { type: 'legal', page: 'confidentialite' };
  }
  if (cleanPath.startsWith('/services/')) {
    const slug = cleanPath.replace('/services/', '').trim();
    if (siteConfig.services.some((s) => s.slug === slug)) {
      return { type: 'service', slug };
    }
  }
  if (hash.startsWith('#/service/')) {
    const slug = hash.replace('#/service/', '').trim();
    if (siteConfig.services.some((s) => s.slug === slug)) {
      return { type: 'service', slug };
    }
  }
  return { type: 'home' };
}

function loadStoredConsent(): ConsentPreferences {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return { decided: false, maps: false };
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    return {
      decided: Boolean(parsed.decided),
      maps: Boolean(parsed.maps),
    };
  } catch {
    return { decided: false, maps: false };
  }
}

function setMetaContent(selector: string, content: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute('content', content);
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() =>
    parseCurrentRoute(window.location.pathname, window.location.hash)
  );
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  );
  const [consent, setConsent] = useState<ConsentPreferences>(() => loadStoredConsent());
  const [cookieDrawerOpen, setCookieDrawerOpen] = useState<boolean>(
    () => !loadStoredConsent().decided
  );

  const [selectedServiceId, setSelectedServiceId] = useState<string>('');

  useEffect(() => {
    const onRouteChange = () => {
      setRoute(parseCurrentRoute(window.location.pathname, window.location.hash));
    };
    window.addEventListener('popstate', onRouteChange);
    window.addEventListener('hashchange', onRouteChange);
    return () => {
      window.removeEventListener('popstate', onRouteChange);
      window.removeEventListener('hashchange', onRouteChange);
    };
  }, []);

  // Synchronisation complète SEO par route : title, meta description, canonical, OpenGraph, Twitter, JSON-LD dynamique
  useEffect(() => {
    const baseUrl = window.location.origin || siteConfig.business.websiteUrl;
    const defaultTitle =
      'Ar Mor Bihan Multiservices — Artisan Plomberie, Bricolage & Jardin (56)';
    const defaultDesc =
      'Artisan multiservices à Vannes, Auray et Golfe du Morbihan : plomberie d’urgence 7j/7, petits travaux, entretien de jardin, nettoyage et conciergerie. Devis gratuit.';

    let nextTitle = defaultTitle;
    let nextDesc = defaultDesc;
    let canonicalPath = '/';
    let dynamicSchema: Record<string, unknown> | null = null;

    if (route.type === 'legal') {
      const isMentions = route.page === 'mentions';
      nextTitle = isMentions
        ? `Mentions légales — ${siteConfig.business.name}`
        : `Politique de confidentialité (RGPD) — ${siteConfig.business.name}`;
      nextDesc = isMentions
        ? `Mentions légales, numéro SIRET, régime TVA et informations d’hébergement d’${siteConfig.business.name} à Vannes (Morbihan).`
        : `Politique de confidentialité RGPD et gestion des cookies d’${siteConfig.business.name}.`;
      canonicalPath = isMentions ? '/mentions-legales' : '/confidentialite';
      dynamicSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${baseUrl}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: isMentions ? 'Mentions légales' : 'Politique de confidentialité',
            item: `${baseUrl}${canonicalPath}`,
          },
        ],
      };
    } else if (route.type === 'service') {
      const srv = siteConfig.services.find((s) => s.slug === route.slug);
      if (srv) {
        nextTitle = srv.seoPage.metaTitle;
        nextDesc = srv.seoPage.metaDescription;
        canonicalPath = `/services/${srv.slug}`;
        dynamicSchema = {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${baseUrl}/` },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: srv.title,
                  item: `${baseUrl}${canonicalPath}`,
                },
              ],
            },
            {
              '@type': 'Service',
              name: srv.title,
              description: srv.seoPage.metaDescription,
              url: `${baseUrl}${canonicalPath}`,
              serviceType: srv.title,
              provider: {
                '@type': 'HomeAndConstructionBusiness',
                name: siteConfig.business.name,
                url: `${baseUrl}/`,
              },
              areaServed: {
                '@type': 'AdministrativeArea',
                name: 'Morbihan, Bretagne, France',
              },
            },
          ],
        };
      }
    }

    const canonicalUrl = `${baseUrl}${canonicalPath}`;
    document.title = nextTitle;
    setMetaContent('meta[name="description"]', nextDesc);
    setMetaContent('meta[property="og:title"]', nextTitle);
    setMetaContent('meta[property="og:description"]', nextDesc);
    setMetaContent('meta[property="og:url"]', canonicalUrl);
    setMetaContent('meta[name="twitter:title"]', nextTitle);
    setMetaContent('meta[name="twitter:description"]', nextDesc);

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', canonicalUrl);
    }

    const existingScript = document.getElementById('dynamic-route-jsonld');
    if (dynamicSchema) {
      const script = existingScript ?? document.createElement('script');
      script.id = 'dynamic-route-jsonld';
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify(dynamicSchema);
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [route]);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.toggle('dark', next === 'dark');
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignorer si stockage indisponible
      }
      return next;
    });
  };

  const persistConsent = (next: ConsentPreferences) => {
    setConsent(next);
    setCookieDrawerOpen(false);
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignorer si stockage indisponible
    }
  };

  const navigateHome = (anchor?: string) => {
    const targetUrl = anchor && anchor !== '#top' ? `/${anchor}` : '/';
    if (route.type !== 'home' || window.location.pathname !== '/') {
      window.history.pushState(null, '', targetUrl);
      setRoute({ type: 'home' });
      window.requestAnimationFrame(() => {
        if (anchor && anchor !== '#top') {
          const target = document.querySelector(anchor);
          target?.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
      return;
    }

    if (anchor && anchor !== '#top') {
      const target = document.querySelector(anchor);
      target?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openLegal = (page: 'mentions' | 'confidentialite') => {
    const path = page === 'mentions' ? '/mentions-legales' : '/confidentialite';
    window.history.pushState(null, '', path);
    setRoute({ type: 'legal', page });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openServicePage = (slug: string) => {
    window.history.pushState(null, '', `/services/${slug}`);
    setRoute({ type: 'service', slug });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToContactWithService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    navigateHome('#contact');
  };

  const activeService =
    route.type === 'service'
      ? siteConfig.services.find((s) => s.slug === route.slug) ?? null
      : null;

  return (
    <div className="min-h-screen bg-[#F7F8F9] text-[#1C2733] dark:bg-[#0C141C] dark:text-[#EEF2F6]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#0E5A7B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Aller au contenu principal
      </a>

      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigateHome={navigateHome}
        isHome={route.type === 'home'}
      />

      <div id="main-content">
        {route.type === 'legal' ? (
          <LegalPages
            page={route.page}
            onBackHome={() => navigateHome('#top')}
            onOpenCookieSettings={() => setCookieDrawerOpen(true)}
          />
        ) : route.type === 'service' && activeService ? (
          <ServiceDetailPage
            service={activeService}
            onBackHome={() => navigateHome('#services')}
            onRequestQuoteForService={scrollToContactWithService}
            onOpenOtherService={openServicePage}
          />
        ) : (
          <main>
            <Hero onRequestQuote={() => navigateHome('#contact')} />

            <ServicesSection
              onSelectServiceForQuote={scrollToContactWithService}
              onOpenServicePage={openServicePage}
            />

            <BeforeAfterGallery />

            <ReviewsSection />

            <ContactFormSection preselectedServiceId={selectedServiceId} />

            <FaqSection />
          </main>
        )}
      </div>

      <Footer
        onOpenLegal={openLegal}
        onOpenServicePage={openServicePage}
        onOpenCookieSettings={() => setCookieDrawerOpen(true)}
        onNavigateHome={navigateHome}
      />

      <StickyMobileBar onRequestQuote={() => navigateHome('#contact')} />

      <CookieBanner
        visible={cookieDrawerOpen}
        preferences={consent}
        onAcceptAll={() => persistConsent({ decided: true, maps: true })}
        onRejectAll={() => persistConsent({ decided: true, maps: false })}
        onSaveCustom={(prefs) => persistConsent({ decided: true, maps: prefs.maps })}
        onCloseIfDecided={() => setCookieDrawerOpen(false)}
        onOpenPrivacy={() => {
          setCookieDrawerOpen(false);
          openLegal('confidentialite');
        }}
      />
    </div>
  );
}
