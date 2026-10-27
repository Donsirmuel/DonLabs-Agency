import { describe, expect, it } from 'vitest';
import { defaultContent } from '../siteData';
import {
  STATIC_PAGES,
  breadcrumbItems,
  escapeHtml,
  getAllIndexableRoutes,
  getProjectMeta,
  graphForRoute,
  renderHead,
  renderSitemap,
} from '../seo';
import { renderFallback } from '../fallback';
import { SITE, buildCanonical, normalizePath } from '../siteConfig';
import { getProjectPath } from '../projectSlug';

describe('route inventory', () => {
  const routes = getAllIndexableRoutes(defaultContent);

  it('has 6 static pages and 12 project routes', () => {
    expect(routes).toHaveLength(18);
    expect(routes.filter((route) => route.kind === 'project')).toHaveLength(12);
  });

  it('has unique canonical paths', () => {
    const paths = routes.map((route) => buildCanonical(route.path));
    expect(new Set(paths).size).toBe(paths.length);
  });

  it('has a title, description, and h1 for every route', () => {
    for (const route of routes) {
      expect(route.title.length).toBeGreaterThan(10);
      expect(route.description.length).toBeGreaterThan(30);
      expect(route.h1.length).toBeGreaterThan(1);
      expect(route.path.startsWith('/')).toBe(true);
    }
  });

  it('uses the apex domain and no trailing slash', () => {
    for (const route of routes) {
      const canonical = buildCanonical(route.path);
      expect(canonical.startsWith(`${SITE.url}/`)).toBe(true);
      expect(canonical).not.toContain('www.');
      if (route.path !== '/') expect(canonical.endsWith('/')).toBe(false);
    }
  });

  it('resolves project paths to stable slugs', () => {
    const project = defaultContent.projects.find((item) => item.slug === 'jurista-law');
    expect(project).toBeDefined();
    expect(getProjectPath(project!)).toBe('/projects/jurista-law');
  });
});

describe('metadata rendering', () => {
  it('renders canonical, social tags, and JSON-LD for services', () => {
    const meta = STATIC_PAGES.services;
    const head = renderHead(meta, defaultContent);

    expect(head).toContain(`<title>${escapeHtml(meta.title)}</title>`);
    expect(head).toContain(
      `<link rel="canonical" href="${buildCanonical(meta.path)}"`,
    );
    expect(head).toContain('property="og:title"');
    expect(head).toContain('name="twitter:card"');
    expect(head).toContain('id="site-structured-data"');
    expect(head).toContain('id="page-structured-data"');
    expect(head).not.toContain('name="keywords"');
  });

  it('uses article Open Graph type for case studies', () => {
    const meta = getProjectMeta(defaultContent.projects[0]);
    const head = renderHead(meta, defaultContent);
    expect(head).toContain('property="og:type" content="article"');
    expect(head).toContain(escapeHtml(meta.title));
  });
});

describe('structured data', () => {
  it('keeps one Organization and one WebSite identity across pages', () => {
    const head = renderHead(STATIC_PAGES.home, defaultContent);
    expect(head).toContain('"@type":"Organization"');
    expect(head).toContain('"@id":"https://donlabs.site/#organization"');
    expect(head).toContain('"@type":"WebSite"');
    expect(head).toContain('"@id":"https://donlabs.site/#website"');

    const graph = JSON.stringify(graphForRoute(STATIC_PAGES.home, defaultContent));
    expect(graph).toContain('"@type":"WebPage"');
    expect(graph).toContain('"@id":"https://donlabs.site/#organization"');
    expect(graph).toContain('"@id":"https://donlabs.site/#website"');
    expect(graph).not.toContain('"@type":"Review"');
  });

  it('lists all five services with a single service identity', () => {
    const graph = graphForRoute(STATIC_PAGES.services, defaultContent) as {
      '@graph': Array<Record<string, unknown>>;
    };
    const services = graph['@graph'].filter((node) => node['@type'] === 'Service');
    expect(services).toHaveLength(5);
    expect(services[0]['@id']).toContain('/services#business-websites');
  });

  it('describes a project without review or rating claims', () => {
    const meta = getProjectMeta(defaultContent.projects[0]);
    const graph = graphForRoute(meta, defaultContent);
    const serialized = JSON.stringify(graph);
    expect(serialized).toContain('"@type":"CreativeWork"');
    expect(serialized).toContain('"@type":"BreadcrumbList"');
    expect(serialized).not.toContain('AggregateRating');
    expect(serialized).not.toContain('"Review"');
  });

  it('builds project breadcrumbs as Home > Projects > Project', () => {
    const meta = getProjectMeta(defaultContent.projects[0]);
    expect(breadcrumbItems(meta).map((item) => item.name)).toEqual([
      'Home',
      'Projects',
      meta.h1,
    ]);
  });

  it('includes pricing packages in the pricing graph', () => {
    const serialized = JSON.stringify(graphForRoute(STATIC_PAGES.pricing, defaultContent));
    for (const item of defaultContent.pricing) {
      expect(serialized).toContain(item.name);
    }
  });
});

describe('crawlable fallback', () => {
  it('renders the page heading and internal navigation without JavaScript', () => {
    const html = renderFallback(STATIC_PAGES.projects, defaultContent);
    expect(html).toContain('data-prerender="true"');
    expect(html).toContain(`<h1`);
    expect(html).toContain(escapeHtml(STATIC_PAGES.projects.h1));
    expect(html).toContain('href="/services"');
    expect(html).toContain('href="/contact"');
    for (const project of defaultContent.projects) {
      expect(html).toContain(escapeHtml(project.title));
    }
  });

  it('renders every service and feature in the services fallback', () => {
    const html = renderFallback(STATIC_PAGES.services, defaultContent);
    for (const service of defaultContent.services) {
      expect(html).toContain(escapeHtml(service.title));
      expect(html).toContain(`id="${service.slug}"`);
    }
  });

  it('contains no fabricated testimonial or metric copy', () => {
    const home = renderFallback(STATIC_PAGES.home, defaultContent);
    const about = renderFallback(STATIC_PAGES.about, defaultContent);
    for (const text of [home, about]) {
      expect(text).not.toContain('Verified Client');
      expect(text).not.toContain('5.49/5.0');
      expect(text).not.toContain('2.4×');
      expect(text).not.toContain('99.9%');
    }
  });
});

describe('sitemap', () => {
  it('contains every route and no fabricated lastmod', () => {
    const routes = getAllIndexableRoutes(defaultContent);
    const sitemap = renderSitemap(routes);
    expect((sitemap.match(/<url>/g) || [])).toHaveLength(routes.length);
    expect(sitemap).not.toContain('<lastmod>');
    expect(sitemap).not.toContain('priority');
    expect(sitemap).toContain(`${SITE.url}/projects/jurista-law`);
  });
});

describe('path normalization', () => {
  it.each([
    ['/', '/'],
    ['/about/', '/about'],
    ['https://donlabs.site/services/?utm=1#top', '/services'],
    ['index.html', '/'],
    ['//projects//jurista-law//', '/projects/jurista-law'],
  ])('normalizes %s to %s', (input, expected) => {
    expect(normalizePath(input)).toBe(expected);
  });
});
