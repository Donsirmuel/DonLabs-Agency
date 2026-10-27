import { getStoredConsent } from './consent';

const GA_MEASUREMENT_ID = (
  import.meta.env.VITE_GA4_MEASUREMENT_ID || 'G-G4JGN3QK49'
).trim();
const GA_SCRIPT_ID = 'google-analytics-gtag';
const GA_SCRIPT_SRC = (id: string) =>
  `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;

const DENIED_CONSENT = {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
} as const;

type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let analyticsInitialized = false;
let analyticsConfigured = false;
let analyticsLoadPromise: Promise<void> | null = null;
let consentGranted = false;

const hasWindow = () => typeof window !== 'undefined';

export const hasAnalyticsId = () => Boolean(GA_MEASUREMENT_ID);

export const hasAnalyticsConsent = () =>
  consentGranted || getStoredConsent() === 'granted';

const ensureGtag = () => {
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = (...args: unknown[]) => {
      window.dataLayer?.push(args);
    };
  }
};

const loadAnalyticsScript = () => {
  if (!hasWindow() || !hasAnalyticsId()) {
    return Promise.resolve();
  }

  if (document.getElementById(GA_SCRIPT_ID)) {
    return Promise.resolve();
  }

  if (analyticsLoadPromise) {
    return analyticsLoadPromise;
  }

  analyticsLoadPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.id = GA_SCRIPT_ID;
    script.async = true;
    script.src = GA_SCRIPT_SRC(GA_MEASUREMENT_ID);
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Google Analytics script'));
    document.head.appendChild(script);
  }).catch((error) => {
    analyticsLoadPromise = null;
    throw error;
  });

  return analyticsLoadPromise;
};

/**
 * Load GA4 only after explicit consent.
 *
 * - Consent Mode defaults are set to denied before the script loads.
 * - The measurement ID is configured once, with automatic page views disabled.
 * - No event is sent before `setAnalyticsConsent(true)` / stored consent.
 */
export const initAnalytics = async (granted = getStoredConsent() === 'granted') => {
  if (!hasWindow() || !hasAnalyticsId()) return;

  if (!granted) {
    consentGranted = false;
    return;
  }

  ensureGtag();

  if (!analyticsConfigured) {
    window.gtag?.('consent', 'default', DENIED_CONSENT);
    window.gtag?.('consent', 'update', { analytics_storage: 'granted' });
    window.gtag?.('js', new Date());
    window.gtag?.('config', GA_MEASUREMENT_ID, {
      anonymize_ip: true,
      send_page_view: false,
    });
    analyticsConfigured = true;
  }

  try {
    await loadAnalyticsScript();
  } catch (error) {
    console.warn('Google Analytics script could not be loaded', error);
    return;
  }

  analyticsInitialized = true;
  consentGranted = true;
};

export const setAnalyticsConsent = async (granted: boolean) => {
  if (!hasWindow()) return;

  if (!granted) {
    consentGranted = false;
    ensureGtag();
    window.gtag?.('consent', 'update', DENIED_CONSENT);
    return;
  }

  await initAnalytics(true);
};

export const trackPageView = async (path: string) => {
  if (!hasAnalyticsId() || !hasAnalyticsConsent()) return;

  await initAnalytics(true);
  if (!analyticsInitialized || !window.gtag) return;

  window.gtag('event', 'page_view', {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
};

export const trackEvent = async (eventName: string, params: EventParams = {}) => {
  if (!hasAnalyticsId() || !hasAnalyticsConsent()) return;

  await initAnalytics(true);
  if (!analyticsInitialized || !window.gtag) return;

  window.gtag('event', eventName, params);
};
