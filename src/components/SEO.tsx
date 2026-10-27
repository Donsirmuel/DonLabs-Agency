import { useEffect } from 'react';
import {
  INDEXABLE_ROBOTS,
  graphForRoute,
  siteGraph,
  type RouteMeta,
} from '@/lib/seo';
import { SITE, buildCanonical, toAbsoluteUrl } from '@/lib/siteConfig';

type SEOProps = RouteMeta & {
  canonical?: string | null;
  structuredData?: object | null;
};

const ensureMeta = (
  attr: 'name' | 'property',
  key: string,
  content: string,
) => {
  const selector = `meta[${attr}="${key}"]`;
  let element = document.head.querySelector<HTMLMetaElement>(selector);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
};

const removeMeta = (attr: 'name' | 'property', key: string) => {
  document.head.querySelector(`meta[${attr}="${key}"]`)?.remove();
};

const ensureLink = (rel: string, href: string) => {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);

  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }

  element.setAttribute('href', href);
};

const setStructuredData = (id: string, data: object | null) => {
  let element = document.getElementById(id) as HTMLScriptElement | null;

  if (!data) {
    element?.remove();
    return;
  }

  if (!element) {
    element = document.createElement('script');
    element.type = 'application/ld+json';
    element.id = id;
    document.head.appendChild(element);
  }

  element.textContent = JSON.stringify(data);
};

/**
 * Client-side metadata updates for SPA navigation.
 *
 * Initial page loads are served from pre-rendered HTML. This component only
 * keeps the head in sync after client-side route changes. The values come from
 * `RouteMeta` in `src/lib/seo.ts`, the same module used by the build script.
 */
const SEO = ({
  title,
  description,
  path,
  canonical,
  image,
  imageAlt,
  robots,
  ogType = 'website',
  structuredData = null,
}: SEOProps) => {
  const structuredDataJson = structuredData ? JSON.stringify(structuredData) : '';

  useEffect(() => {
    const isBrowser = typeof window !== 'undefined';
    const host = isBrowser ? window.location.hostname : SITE.domain;
    const isProductionHost = host === SITE.domain || host === `www.${SITE.domain}`;
    const robotsValue = robots || (isProductionHost ? INDEXABLE_ROBOTS : 'noindex, nofollow');
    const canonicalHref =
      canonical === null
        ? null
        : canonical || buildCanonical(path || (isBrowser ? window.location.pathname : '/'));
    const imageUrl = toAbsoluteUrl(image || SITE.ogImage);
    const imageAltText = imageAlt || `${title} preview`;
    const useDefaultImage = !image;

    document.title = title;

    ensureMeta('name', 'description', description);
    ensureMeta('name', 'robots', robotsValue);

    // Keywords are intentionally not set: they are ignored by major search
    // engines and were previously used as a keyword-stuffing shortcut.
    removeMeta('name', 'keywords');

    ensureMeta('property', 'og:type', ogType);
    ensureMeta('property', 'og:site_name', SITE.name);
    ensureMeta('property', 'og:title', title);
    ensureMeta('property', 'og:description', description);
    if (canonicalHref) {
      ensureMeta('property', 'og:url', canonicalHref);
    } else {
      removeMeta('property', 'og:url');
    }
    ensureMeta('property', 'og:image', imageUrl);
    ensureMeta('property', 'og:image:alt', imageAltText);
    ensureMeta('property', 'og:locale', SITE.locale);

    if (useDefaultImage) {
      ensureMeta('property', 'og:image:width', String(SITE.ogImageWidth));
      ensureMeta('property', 'og:image:height', String(SITE.ogImageHeight));
    } else {
      removeMeta('property', 'og:image:width');
      removeMeta('property', 'og:image:height');
    }

    ensureMeta('name', 'twitter:card', 'summary_large_image');
    ensureMeta('name', 'twitter:site', SITE.twitter);
    ensureMeta('name', 'twitter:creator', SITE.twitter);
    ensureMeta('name', 'twitter:title', title);
    ensureMeta('name', 'twitter:description', description);
    ensureMeta('name', 'twitter:image', imageUrl);
    ensureMeta('name', 'twitter:image:alt', imageAltText);

    if (canonicalHref) {
      ensureLink('canonical', canonicalHref);
    } else {
      document.head.querySelector('link[rel="canonical"]')?.remove();
    }

    setStructuredData('site-structured-data', siteGraph());
    setStructuredData(
      'page-structured-data',
      structuredDataJson ? (JSON.parse(structuredDataJson) as object) : null,
    );
  }, [
    title,
    description,
    path,
    canonical,
    image,
    imageAlt,
    robots,
    ogType,
    structuredDataJson,
  ]);

  return null;
};

export type { SEOProps };
export { graphForRoute };
export default SEO;
