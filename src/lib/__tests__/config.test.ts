import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { SITE } from '../siteConfig';

const read = (relativePath: string) => readFileSync(resolve(process.cwd(), relativePath), 'utf8');
const readBuffer = (relativePath: string) =>
  readFileSync(resolve(process.cwd(), relativePath));
const exists = (relativePath: string) => existsSync(resolve(process.cwd(), relativePath));

type RobotsGroup = {
  agents: string[];
  rules: Array<{ key: string; value: string }>;
};

const parseRobots = (text: string): { groups: RobotsGroup[]; sitemaps: string[] } => {
  const groups: RobotsGroup[] = [];
  const sitemaps: string[] = [];
  let current: RobotsGroup | null = null;

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;

    const separator = line.indexOf(':');
    if (separator === -1) continue;

    const key = line.slice(0, separator).trim().toLowerCase();
    const value = line.slice(separator + 1).trim();

    if (key === 'user-agent') {
      if (!current || current.rules.length > 0) {
        current = { agents: [], rules: [] };
        groups.push(current);
      }
      current.agents.push(value);
      continue;
    }

    if (key === 'sitemap') {
      sitemaps.push(value);
      continue;
    }

    current?.rules.push({ key, value });
  }

  return { groups, sitemaps };
};

describe('Vercel routing and headers', () => {
  const config = JSON.parse(read('vercel.json')) as {
    trailingSlash: boolean;
    redirects: Array<{ source: string; destination: string; has?: Array<{ type: string; value: string }> }>;
    rewrites: Array<{ source: string; destination: string }>;
    headers: Array<{ source: string; headers: Array<{ key: string; value: string }> }>;
  };

  it('forces a single canonical URL shape', () => {
    expect(config.trailingSlash).toBe(false);

    const wwwRedirect = config.redirects.find(
      (redirect) =>
        redirect.has?.some(
          (condition) => condition.type === 'host' && condition.value === 'www.donlabs.site',
        ) && redirect.destination === 'https://donlabs.site/$1',
    );
    expect(wwwRedirect).toBeDefined();

    expect(
      config.redirects.some(
        (redirect) => redirect.source === '/index.html' && redirect.destination === '/',
      ),
    ).toBe(true);
  });

  it('serves prerendered route files instead of a catch-all SPA shell', () => {
    for (const source of ['/about', '/services', '/projects', '/pricing', '/contact']) {
      expect(config.rewrites.some((rewrite) => rewrite.source === source)).toBe(true);
    }

    expect(
      config.rewrites.some(
        (rewrite) =>
          rewrite.source === '/projects/:slug' &&
          rewrite.destination === '/projects/:slug/index.html',
      ),
    ).toBe(true);

    expect(
      config.rewrites.some((rewrite) => rewrite.destination === '/index.html'),
    ).toBe(false);
  });

  it('keeps the security policy tight and allows consent-gated GA4', () => {
    const csp = config.headers
      .flatMap((entry) => entry.headers)
      .find((header) => header.key === 'Content-Security-Policy')?.value;

    expect(csp).toBeDefined();
    expect(csp).toContain("script-src 'self' https://www.googletagmanager.com");
    expect(csp).toContain('https://www.google-analytics.com');
    expect(csp).not.toContain("'unsafe-inline'");
  });

  it('marks the 404 response as noindex', () => {
    const notFoundHeaders = config.headers
      .filter((entry) => entry.source === '/404.html')
      .flatMap((entry) => entry.headers);

    expect(
      notFoundHeaders.some(
        (header) =>
          header.key.toLowerCase() === 'x-robots-tag' &&
          header.value.toLowerCase().includes('noindex'),
      ),
    ).toBe(true);
  });
});

describe('robots.txt policy', () => {
  const robots = read('public/robots.txt');
  const { groups, sitemaps } = parseRobots(robots);

  const groupFor = (agent: string) =>
    groups.find((group) => group.agents.some((value) => value.toLowerCase() === agent.toLowerCase()));

  const allowsAll = (group?: RobotsGroup) =>
    Boolean(
      group &&
        group.rules.every(
          (rule) => rule.key !== 'disallow' || rule.value === '',
        ) &&
        group.rules.some((rule) => rule.key === 'allow' && rule.value === '/'),
    );

  it('allows public pages for all crawlers', () => {
    expect(allowsAll(groupFor('*'))).toBe(true);
  });

  it('explicitly allows AI search crawlers', () => {
    for (const agent of [
      'OAI-SearchBot',
      'ChatGPT-User',
      'Claude-SearchBot',
      'Claude-User',
      'PerplexityBot',
    ]) {
      expect(allowsAll(groupFor(agent))).toBe(true);
    }
  });

  it('preserves the existing AI training allowance', () => {
    for (const agent of ['GPTBot', 'ClaudeBot', 'Google-Extended']) {
      expect(allowsAll(groupFor(agent))).toBe(true);
    }
  });

  it('does not block the site or omit the sitemap', () => {
    expect(robots).not.toContain('Disallow: /');
    expect(sitemaps).toContain('https://donlabs.site/sitemap.xml');
  });
});

describe('static shell and assets', () => {
  const html = read('index.html');

  it('contains prerender markers and no duplicate analytics bootstrap', () => {
    expect(html).toContain('<!-- SEO_HEAD_START -->');
    expect(html).toContain('<!-- SEO_HEAD_END -->');
    expect(html).not.toContain('googletagmanager.com/gtag/js');
    expect(html).not.toContain("gtag('config'");
    expect(html).not.toContain('name="keywords"');
  });

  it('contains no fabricated rating or review schema', () => {
    expect(html).not.toContain('AggregateRating');
    expect(html).not.toContain('"@type": "Review"');
    expect(html).not.toContain('FAQPage');
  });

  it('uses a real 404 page instead of the GitHub Pages redirect hack', () => {
    const notFound = read('public/404.html');
    expect(notFound).toContain('noindex');
    expect(notFound).toContain('<h1>Page not found</h1>');
    expect(notFound).not.toContain('spa-github-pages');
    expect(notFound).not.toContain('sessionStorage.redirect');
  });

  it('declares the actual Open Graph image dimensions', () => {
    const png = readBuffer('public/og/Donlabs-OG.png');
    expect(png.subarray(1, 4).toString('ascii')).toBe('PNG');
    expect(png.readUInt32BE(16)).toBe(SITE.ogImageWidth);
    expect(png.readUInt32BE(20)).toBe(SITE.ogImageHeight);
  });

  it('removes stale public sitemap and schema duplicates', () => {
    expect(exists('public/sitemap.xml')).toBe(false);
    expect(exists('public/schema.json')).toBe(false);
  });

  it('ships the prerender and post-build verification steps', () => {
    const packageJson = JSON.parse(read('package.json')) as {
      scripts: Record<string, string>;
      engines?: { node?: string };
    };

    expect(packageJson.scripts.build).toContain('scripts/prerender.mjs');
    expect(packageJson.scripts.build).toContain('scripts/verify-dist.mjs');
    expect(packageJson.scripts.typecheck).toContain('tsconfig.app.json');
    expect(packageJson.scripts.test).toContain('vitest');
    expect(packageJson.engines?.node).toContain('>=22.18');
  });
});
