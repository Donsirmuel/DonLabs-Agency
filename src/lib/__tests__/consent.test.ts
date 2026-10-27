import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  CONSENT_KEY,
  clearStoredConsent,
  getStoredConsent,
  parseConsent,
  setStoredConsent,
} from '../consent';

const makeStorage = () => {
  const data = new Map<string, string>();
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => {
      data.set(key, value);
    },
    removeItem: (key: string) => {
      data.delete(key);
    },
  };
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('consent parsing', () => {
  it('accepts only explicit granted or denied values', () => {
    expect(parseConsent('granted')).toBe('granted');
    expect(parseConsent(' DENIED ')).toBe('denied');
    expect(parseConsent('true')).toBeNull();
    expect(parseConsent('')).toBeNull();
    expect(parseConsent(null)).toBeNull();
    expect(parseConsent(undefined)).toBeNull();
  });
});

describe('consent storage', () => {
  it('returns null before a choice is stored', () => {
    vi.stubGlobal('window', { localStorage: makeStorage() });
    expect(getStoredConsent()).toBeNull();
  });

  it('stores and reads a decision', () => {
    vi.stubGlobal('window', { localStorage: makeStorage() });

    setStoredConsent('denied');
    expect(getStoredConsent()).toBe('denied');

    setStoredConsent('granted');
    expect(getStoredConsent()).toBe('granted');

    clearStoredConsent();
    expect(getStoredConsent()).toBeNull();
  });

  it('does not throw when storage is unavailable', () => {
    vi.stubGlobal('window', {
      localStorage: {
        getItem: () => {
          throw new Error('blocked');
        },
        setItem: () => {
          throw new Error('blocked');
        },
        removeItem: () => {
          throw new Error('blocked');
        },
      },
    });

    expect(getStoredConsent()).toBeNull();
    expect(() => setStoredConsent('granted')).not.toThrow();
    expect(() => clearStoredConsent()).not.toThrow();
  });

  it('uses a namespaced key', () => {
    expect(CONSENT_KEY).toBe('donlabs_analytics_consent');
  });
});
