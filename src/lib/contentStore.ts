/**
 * Backwards-compatible re-export of the canonical site data.
 *
 * The old localStorage content cache has been removed deliberately: a cached
 * copy could disagree with the static HTML generated at build time. React and
 * the prerender script now read the same `siteData` module.
 */
export type {
  AboutContent,
  Package,
  Project,
  Service,
  SiteContent,
} from './siteData.ts';
export { defaultContent } from './siteData.ts';
