export const CONSENT_KEY = 'donlabs_analytics_consent';

export type ConsentChoice = 'granted' | 'denied';

export const parseConsent = (value: unknown): ConsentChoice | null => {
  if (typeof value !== 'string') return null;
  const normalized = value.trim().toLowerCase();
  if (normalized === 'granted' || normalized === 'denied') return normalized;
  return null;
};

const getStorage = (): Storage | null => {
  try {
    if (typeof window === 'undefined') return null;
    return window.localStorage;
  } catch {
    return null;
  }
};

export const getStoredConsent = (): ConsentChoice | null => {
  try {
    return parseConsent(getStorage()?.getItem(CONSENT_KEY));
  } catch {
    return null;
  }
};

export const setStoredConsent = (choice: ConsentChoice): void => {
  try {
    getStorage()?.setItem(CONSENT_KEY, choice);
  } catch {
    // Storage can be unavailable in private mode. The in-memory choice still
    // applies for this session; no analytics is loaded before acceptance.
  }
};

export const clearStoredConsent = (): void => {
  try {
    getStorage()?.removeItem(CONSENT_KEY);
  } catch {
    // ignore
  }
};
