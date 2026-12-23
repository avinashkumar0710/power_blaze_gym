export type ConsentState = 'all' | 'essential' | null;

const CONSENT_STORAGE_KEY = 'pbg_cookie_consent_v1';
const GA_MEASUREMENT_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID ?? '').trim();

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let analyticsInitialized = false;
let vitalsObserved = false;

export function readStoredConsent(): ConsentState {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (raw === 'all' || raw === 'essential') return raw;
  } catch {
    // Ignore storage read errors
  }
  return null;
}

export function saveStoredConsent(choice: Exclude<ConsentState, null>): void {
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Ignore storage write errors
  }
}

function isValidGaId(id: string): boolean {
  return /^G-[A-Z0-9]{6,16}$/i.test(id);
}

export function initializeAnalyticsIfConsented(consent: ConsentState): void {
  if (consent !== 'all') return;

  if (!analyticsInitialized && isValidGaId(GA_MEASUREMENT_ID)) {
    analyticsInitialized = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID, {
      anonymize_ip: true,
      send_page_view: false,
    });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
      GA_MEASUREMENT_ID
    )}`;
    document.head.appendChild(script);
  }

  observeCoreWebVitals();
}

export function trackPageView(pageId: string, pageTitle: string): void {
  if (readStoredConsent() !== 'all') return;
  if (typeof window.gtag === 'function' && isValidGaId(GA_MEASUREMENT_ID)) {
    window.gtag('event', 'page_view', {
      page_title: pageTitle,
      page_location: window.location.href,
      page_path: `/#${pageId}`,
    });
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (readStoredConsent() !== 'all') return;
  if (typeof window.gtag === 'function' && isValidGaId(GA_MEASUREMENT_ID)) {
    window.gtag('event', eventName, params ?? {});
  }
}

function observeCoreWebVitals(): void {
  if (vitalsObserved || typeof PerformanceObserver === 'undefined') return;
  vitalsObserved = true;

  try {
    const lcpObserver = new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      const last = entries[entries.length - 1];
      if (last) {
        trackEvent('web_vital_lcp', {
          value: Math.round(last.startTime),
          unit: 'ms',
        });
      }
    });
    lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
  } catch {
    // PerformanceObserver LCP unsupported
  }

  try {
    let clsValue = 0;
    const clsObserver = new PerformanceObserver((entryList) => {
      for (const entry of entryList.getEntries()) {
        const shift = entry as PerformanceEntry & {
          value?: number;
          hadRecentInput?: boolean;
        };
        if (!shift.hadRecentInput && typeof shift.value === 'number') {
          clsValue += shift.value;
        }
      }
      if (clsValue > 0) {
        trackEvent('web_vital_cls', {
          value: Math.round(clsValue * 1000) / 1000,
        });
      }
    });
    clsObserver.observe({ type: 'layout-shift', buffered: true });
  } catch {
    // PerformanceObserver CLS unsupported
  }
}
