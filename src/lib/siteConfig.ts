/**
 * Canonical site identity.
 *
 * This module is intentionally dependency-free so it can be imported by the
 * React app, the Node prerender script, and tests without pulling in browser
 * APIs. Keep brand facts here; do not duplicate them in components.
 */

export const SITE = {
  name: 'DonLabs',
  alternateName: ['DonLabs Development Agency', 'DonLabs Agency'],
  url: 'https://donlabs.site',
  domain: 'donlabs.site',
  email: 'samuel@donlabs.site',
  telephone: '+2349031386928',
  telephoneDisplay: '+234 903 138 6928',
  whatsapp: 'https://wa.me/2349031386928',
  logo: 'https://donlabs.site/logo-icon-512.png',
  logoFull: 'https://donlabs.site/logo-full.png',
  ogImage: 'https://donlabs.site/og/Donlabs-OG.png',
  ogImageWidth: 1139,
  ogImageHeight: 601,
  shortDescription:
    'DonLabs builds business websites, online stores, and custom web applications.',
  description:
    'DonLabs is a web and software development agency building business websites, e-commerce stores, booking systems, and custom web applications for businesses in Nigeria and remote clients.',
  sameAs: [
    'https://github.com/Donsirmuel',
    'https://x.com/_donsirmuel',
    'https://www.linkedin.com/in/samuel-olaonipekun',
    'https://www.tiktok.com/@_donlabs',
  ],
  areaServed: ['Nigeria', 'Worldwide (remote)'],
  addressCountry: 'NG',
  knowsAbout: [
    'Business websites',
    'E-commerce',
    'Custom web applications',
    'Booking systems',
    'Django',
    'Python',
    'React',
    'TypeScript',
    'PostgreSQL',
    'REST APIs',
    'Progressive web apps',
    'UI/UX design',
    'SaaS platforms',
    'Technical SEO',
  ],
  twitter: '@_donsirmuel',
  locale: 'en_NG',
  language: 'en',
} as const;

export const ORGANIZATION_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;

/**
 * Normalize any path or absolute URL to a canonical, root-relative path.
 * Removes query strings, fragments, duplicate slashes, `index.html`, and
 * trailing slashes (except for the root path).
 */
export const normalizePath = (input = '/'): string => {
  let value = String(input || '/').trim();

  if (/^https?:\/\//i.test(value)) {
    try {
      value = new URL(value).pathname;
    } catch {
      value = '/';
    }
  }

  value = value.split('#')[0].split('?')[0];
  value = value.replace(/\/index\.html$/i, '/');
  if (/^index\.html$/i.test(value)) value = '/';

  if (!value.startsWith('/')) value = `/${value}`;
  value = value.replace(/\/{2,}/g, '/');

  if (value.length > 1) value = value.replace(/\/+$/, '');

  return value || '/';
};

/** Build the one canonical URL for a page. */
export const buildCanonical = (input = '/'): string => {
  const path = normalizePath(input);
  return path === '/' ? `${SITE.url}/` : `${SITE.url}${path}`;
};

/** Turn a public asset path into an absolute URL on the canonical host. */
export const toAbsoluteUrl = (input: string): string => {
  const value = String(input || '').trim();
  if (/^https?:\/\//i.test(value)) return value;
  if (!value) return SITE.ogImage;
  return `${SITE.url}${value.startsWith('/') ? value : `/${value}`}`;
};

/** True when the current host is the canonical production host. */
export const isPrimaryHost = (host: string): boolean =>
  host === SITE.domain;

/** True when running on a Vercel preview or any non-production host. */
export const isPreviewHost = (host: string): boolean =>
  Boolean(host) && host !== SITE.domain && host !== `www.${SITE.domain}`;
