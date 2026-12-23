import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import {
  CookieConsentBanner,
  type CookieConsentChoice,
} from './components/CookieConsentBanner';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LogoIntroOverlay } from './components/LogoIntroOverlay';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import {
  ALL_PAGE_META,
  getIstGymStatus,
  LEGAL_PAGES,
  MEMBERSHIP_TRACKS,
  SITE_PAGES,
  type PageId,
  type SessionWindow,
} from './data/gymProfile';
import { HomePage } from './pages/HomePage';
import type { TrialPassRecord } from './pages/LocationPage';
import type { LocalMemberReview } from './pages/ReviewsPage';
import {
  initializeAnalyticsIfConsented,
  readStoredConsent,
  saveStoredConsent,
  trackPageView,
  type ConsentState,
} from './utils/analytics';

// Route-level code splitting for fast initial LCP on HomePage
const BmiPage = lazy(() =>
  import('./pages/BmiPage').then((m) => ({ default: m.BmiPage }))
);
const ChallengesPage = lazy(() =>
  import('./pages/ChallengesPage').then((m) => ({ default: m.ChallengesPage }))
);
const FaqPage = lazy(() =>
  import('./pages/FaqPage').then((m) => ({ default: m.FaqPage }))
);
const GalleryPage = lazy(() =>
  import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage }))
);
const LocationPage = lazy(() =>
  import('./pages/LocationPage').then((m) => ({ default: m.LocationPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);
const PlansPage = lazy(() =>
  import('./pages/PlansPage').then((m) => ({ default: m.PlansPage }))
);
const PrivacyPage = lazy(() =>
  import('./pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage }))
);
const ProgramsPage = lazy(() =>
  import('./pages/ProgramsPage').then((m) => ({ default: m.ProgramsPage }))
);
const ProgressPage = lazy(() =>
  import('./pages/ProgressPage').then((m) => ({ default: m.ProgressPage }))
);
const ReviewsPage = lazy(() =>
  import('./pages/ReviewsPage').then((m) => ({ default: m.ReviewsPage }))
);
const TermsPage = lazy(() =>
  import('./pages/TermsPage').then((m) => ({ default: m.TermsPage }))
);
const TimingsPage = lazy(() =>
  import('./pages/TimingsPage').then((m) => ({ default: m.TimingsPage }))
);
const TrainersPage = lazy(() =>
  import('./pages/TrainersPage').then((m) => ({ default: m.TrainersPage }))
);

const STORAGE_KEYS = {
  saved: 'pbg_saved_gym_v1',
  reserved: 'pbg_reserved_blocks_v1',
  reviews: 'pbg_local_reviews_v1',
  trialPass: 'pbg_trial_pass_v1',
} as const;

const VALID_ROUTE_IDS = new Set<PageId>([
  ...SITE_PAGES.map((p) => p.id),
  ...LEGAL_PAGES.map((p) => p.id),
]);

function resolveCurrentRoute(): { page: PageId; attempted: string } {
  const rawHash = window.location.hash;
  const cleanedHash = rawHash.replace(/^#\/?/, '').trim().toLowerCase();
  const pathname = window.location.pathname;
  const isRootPath = pathname === '/' || pathname === '' || pathname === '/index.html';

  if (cleanedHash) {
    if (VALID_ROUTE_IDS.has(cleanedHash as PageId)) {
      return { page: cleanedHash as PageId, attempted: rawHash };
    }
    return { page: 'not-found', attempted: rawHash };
  }

  if (!isRootPath) {
    const cleanedPath = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
    if (VALID_ROUTE_IDS.has(cleanedPath as PageId)) {
      return { page: cleanedPath as PageId, attempted: pathname };
    }
    return { page: 'not-found', attempted: pathname };
  }

  return { page: 'home', attempted: '' };
}

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function App() {
  const initialRoute = resolveCurrentRoute();
  const [activePage, setActivePage] = useState<PageId>(initialRoute.page);
  const [attemptedRoute, setAttemptedRoute] = useState<string>(initialRoute.attempted);
  const [istStatus, setIstStatus] = useState(() => getIstGymStatus());
  const [preferredWindow, setPreferredWindow] = useState<SessionWindow>(() =>
    getIstGymStatus().activeWindow === 'evening' ? 'evening' : 'morning'
  );
  const [selectedPlanName, setSelectedPlanName] = useState<string>(
    MEMBERSHIP_TRACKS[1].name
  );
  const [selectedCoachingFocus, setSelectedCoachingFocus] = useState<string>('');
  const [showIntro, setShowIntro] = useState(true);

  const [cookieConsent, setCookieConsent] = useState<ConsentState>(() =>
    readStoredConsent()
  );
  const [cookieBannerVisible, setCookieBannerVisible] = useState<boolean>(
    () => readStoredConsent() === null
  );

  const [isSaved, setIsSaved] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.saved) === 'true';
    } catch {
      return false;
    }
  });

  const [reservedSessionIds, setReservedSessionIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.reserved);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [localReviews, setLocalReviews] = useState<LocalMemberReview[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.reviews);
      return raw ? (JSON.parse(raw) as LocalMemberReview[]) : [];
    } catch {
      return [];
    }
  });

  const [trialPass, setTrialPass] = useState<TrialPassRecord | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.trialPass);
      return raw ? (JSON.parse(raw) as TrialPassRecord) : null;
    } catch {
      return null;
    }
  });

  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    initializeAnalyticsIfConsented(cookieConsent);
  }, [cookieConsent]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.saved, String(isSaved));
    } catch {
      // Ignore storage error
    }
  }, [isSaved]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.reserved,
        JSON.stringify(reservedSessionIds)
      );
    } catch {
      // Ignore storage error
    }
  }, [reservedSessionIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(localReviews));
    } catch {
      // Ignore storage error
    }
  }, [localReviews]);

  useEffect(() => {
    try {
      if (trialPass) {
        localStorage.setItem(STORAGE_KEYS.trialPass, JSON.stringify(trialPass));
      } else {
        localStorage.removeItem(STORAGE_KEYS.trialPass);
      }
    } catch {
      // Ignore storage error
    }
  }, [trialPass]);

  useEffect(() => {
    const syncFromLocation = () => {
      const next = resolveCurrentRoute();
      setActivePage(next.page);
      setAttemptedRoute(next.attempted);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener('popstate', syncFromLocation);
    };
  }, []);

  // Synchronize per-page SEO title, description, OpenGraph, Twitter, canonical, and robots tags
  useEffect(() => {
    const meta =
      ALL_PAGE_META.find((p) => p.id === activePage) ?? ALL_PAGE_META[0];
    document.title = meta.title;

    setMetaTag('meta[name="description"]', 'name', 'description', meta.description);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
    setMetaTag(
      'meta[property="og:description"]',
      'property',
      'og:description',
      meta.description
    );
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    setMetaTag(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      meta.description
    );
    setMetaTag(
      'meta[name="robots"]',
      'name',
      'robots',
      activePage === 'not-found' ? 'noindex, follow' : 'index, follow'
    );

    const canonicalUrl = `${window.location.origin}/${
      activePage === 'home' ? '' : meta.hash
    }`;
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

    let canonicalEl = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    trackPageView(activePage, meta.title);
  }, [activePage]);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setIstStatus(getIstGymStatus());
    }, 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  const navigateTo = useCallback((page: PageId, windowChoice?: SessionWindow) => {
    if (windowChoice) {
      setPreferredWindow(windowChoice);
    }
    const targetHash = page === 'not-found' ? '#404' : `#${page}`;
    if (window.location.pathname !== '/' || window.location.hash !== targetHash) {
      window.history.pushState(null, '', `/${targetHash}`);
    }
    setActivePage(page);
    setAttemptedRoute(targetHash);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (page === 'location') {
      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 250);
    }
  }, []);

  const handleSelectCookieConsent = useCallback((choice: CookieConsentChoice) => {
    saveStoredConsent(choice);
    setCookieConsent(choice);
    setCookieBannerVisible(false);
    initializeAnalyticsIfConsented(choice);
  }, []);

  const handleToggleReserve = useCallback((sessionId: string) => {
    setReservedSessionIds((prev) =>
      prev.includes(sessionId)
        ? prev.filter((id) => id !== sessionId)
        : [...prev, sessionId]
    );
  }, []);

  const handleSelectPlanForTrial = useCallback(
    (planName: string) => {
      setSelectedPlanName(planName);
      navigateTo('location');
    },
    [navigateTo]
  );

  const handleBookWithCoachingFocus = useCallback(
    (focusLabel: string) => {
      setSelectedCoachingFocus(focusLabel);
      navigateTo('location');
    },
    [navigateTo]
  );

  const handleAddReview = useCallback((review: LocalMemberReview) => {
    setLocalReviews((prev) => [review, ...prev]);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#EAF0F8] text-slate-950">
      {showIntro ? <LogoIntroOverlay onComplete={handleIntroComplete} /> : null}

      <Header activePage={activePage} onNavigate={(page) => navigateTo(page)} />

      <main className="flex-1">
        {activePage === 'home' ? (
          <HomePage
            istStatus={istStatus}
            isSaved={isSaved}
            onToggleSave={() => setIsSaved((prev) => !prev)}
            onNavigate={(page) => navigateTo(page)}
          />
        ) : (
          <Suspense
            fallback={
              <div className="mx-auto max-w-[1380px] px-4 py-16 text-center text-sm text-slate-600 sm:px-6">
                Loading page…
              </div>
            }
          >
            {activePage === 'programs' ? (
              <ProgramsPage
                reservedSessionIds={reservedSessionIds}
                onToggleReserve={handleToggleReserve}
                onNavigate={(page) => navigateTo(page)}
              />
            ) : null}
            {activePage === 'plans' ? (
              <PlansPage
                selectedPlanName={selectedPlanName}
                onSelectPlanForTrial={handleSelectPlanForTrial}
              />
            ) : null}
            {activePage === 'trainers' ? (
              <TrainersPage onBookWithFocus={handleBookWithCoachingFocus} />
            ) : null}
            {activePage === 'progress' ? <ProgressPage /> : null}
            {activePage === 'challenges' ? <ChallengesPage /> : null}
            {activePage === 'timings' ? (
              <TimingsPage
                istStatus={istStatus}
                onSelectSessionAndBook={(slot) => navigateTo('location', slot)}
              />
            ) : null}
            {activePage === 'reviews' ? (
              <ReviewsPage
                localReviews={localReviews}
                onAddReview={handleAddReview}
              />
            ) : null}
            {activePage === 'gallery' ? <GalleryPage /> : null}
            {activePage === 'bmi' ? (
              <BmiPage onNavigate={(page) => navigateTo(page)} />
            ) : null}
            {activePage === 'faq' ? (
              <FaqPage onNavigate={(page) => navigateTo(page)} />
            ) : null}
            {activePage === 'location' ? (
              <LocationPage
                isSaved={isSaved}
                onToggleSave={() => setIsSaved((prev) => !prev)}
                preferredWindow={preferredWindow}
                onPreferredWindowChange={setPreferredWindow}
                selectedPlanName={selectedPlanName}
                selectedCoachingFocus={selectedCoachingFocus}
                trialPass={trialPass}
                onBookTrialPass={setTrialPass}
                onClearTrialPass={() => setTrialPass(null)}
                nameInputRef={nameInputRef}
              />
            ) : null}
            {activePage === 'privacy' ? (
              <PrivacyPage
                onNavigate={(page) => navigateTo(page)}
                onOpenCookieSettings={() => setCookieBannerVisible(true)}
              />
            ) : null}
            {activePage === 'terms' ? (
              <TermsPage onNavigate={(page) => navigateTo(page)} />
            ) : null}
            {activePage === 'not-found' ? (
              <NotFoundPage
                attemptedRoute={attemptedRoute}
                onNavigate={(page) => navigateTo(page)}
              />
            ) : null}
          </Suspense>
        )}
      </main>

      <Footer
        activePage={activePage}
        onNavigate={(page) => navigateTo(page)}
        onOpenCookieSettings={() => setCookieBannerVisible(true)}
      />
      <CookieConsentBanner
        visible={cookieBannerVisible}
        onSelectConsent={handleSelectCookieConsent}
        onOpenPrivacy={(page) => navigateTo(page)}
      />
      <WhatsAppFloat />
    </div>
  );
}
