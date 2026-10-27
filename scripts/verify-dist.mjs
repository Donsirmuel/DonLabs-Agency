#!/usr/bin/env node
/**
 * Post-build checks for generated HTML, sitemap, and static assets.
 *
 * This verifies what actually shipped in dist/, not just the source modules.
 * It is intentionally dependency-free so it can run in CI after `vite build`.
 */

import { access, readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { defaultContent } from '../src/lib/siteData.ts';
import {
  escapeHtml,
  getAllIndexableRoutes,
  renderSitemap,
} from '../src/lib/seo.ts';
import { SITE, buildCanonical } from '../src/lib/siteConfig.ts';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(rootDir, 'dist');
const routes = getAllIndexableRoutes(defaultContent);

const failures = [];

const check = (condition, message) => {
  if (!condition) failures.push(message);
};

const readDist = async (relativePath) => {
  try {
    return await readFile(path.join(distDir, relativePath), 'utf8');
  } catch (error) {
    failures.push(`Missing dist/${relativePath}: ${error.message}`);
    return '';
  }
};

const routeFile = (routePath) =>
  routePath === '/' ? 'index.html' : path.join(routePath.slice(1), 'index.html');

const extractTitle = (html) => html.match(/<title>([^<]*)<\/title>/)?.[1] || '';
const extractCanonical = (html) =>
  html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] || '';
const extractH1 = (html) => html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]?.trim() || '';

for (const route of routes) {
  const relative = routeFile(route.path);
  const html = await readDist(relative);

  check(html.length > 0, `${relative} is empty`);
  check(
    extractTitle(html) === escapeHtml(route.title),
    `${relative} title mismatch: "${extractTitle(html)}"`,
  );
  check(
    extractCanonical(html) === buildCanonical(route.path),
    `${relative} canonical mismatch: "${extractCanonical(html)}"`,
  );
  check(
    extractH1(html).replace(/<[^>]+>/g, '').trim() === escapeHtml(route.h1),
    `${relative} h1 mismatch: "${extractH1(html)}"`,
  );
  check(html.includes('data-prerender="true"'), `${relative} has no crawlable fallback`);
  check(html.includes('id="site-structured-data"'), `${relative} has no site JSON-LD`);
  check(
    html.includes('id="page-structured-data"'),
    `${relative} has no page JSON-LD`,
  );
  check(
    (html.match(/id="site-structured-data"/g) || []).length === 1,
    `${relative} has duplicate site JSON-LD`,
  );
  check(!html.includes('donlabs.agency'), `${relative} contains the old domain donlabs.agency`);
  check(
    !html.includes('googletagmanager.com/gtag/js'),
    `${relative} loads Google Analytics in the static HTML`,
  );

  for (const match of html.matchAll(
    /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
  )) {
    try {
      const parsed = JSON.parse(match[1]);
      const serialized = JSON.stringify(parsed);
      check(!serialized.includes('"@type":"FAQPage"'), `${relative} contains FAQPage markup`);
      check(!serialized.includes('"@type":"Review"'), `${relative} contains Review markup`);
      check(
        !serialized.includes('"@type":"AggregateRating"'),
        `${relative} contains AggregateRating markup`,
      );
    } catch (error) {
      failures.push(`${relative} has invalid JSON-LD: ${error.message}`);
    }
  }
}

const sitemap = await readDist('sitemap.xml');
check(sitemap === renderSitemap(routes), 'sitemap.xml does not match the route list');
check((sitemap.match(/<url>/g) || []).length === routes.length, 'sitemap URL count is wrong');
const sitemapLocations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
check(
  sitemapLocations.every((location) => location.startsWith('https://')),
  'sitemap contains a non-HTTPS <loc> URL',
);
check(sitemap.includes(`${SITE.url}/`), 'sitemap does not use the canonical host');

const robots = await readDist('robots.txt');
check(robots.includes(`Sitemap: ${SITE.url}/sitemap.xml`), 'robots.txt sitemap is missing');
check(robots.includes('User-agent: OAI-SearchBot'), 'robots.txt missing OAI-SearchBot');
check(robots.includes('User-agent: GPTBot'), 'robots.txt missing GPTBot policy');
check(!robots.includes('Disallow: /'), 'robots.txt blocks the site');

const notFound = await readDist('404.html');
check(notFound.includes('noindex'), '404.html is not noindex');
check(notFound.includes('<h1>Page not found</h1>'), '404.html has no page heading');

const distEntries = await readdir(distDir);
check(!distEntries.includes('schema.json'), 'stale public/schema.json was copied to dist');
await access(path.join(distDir, 'index.html')).catch(() =>
  failures.push('dist/index.html is missing'),
);

if (failures.length > 0) {
  console.error('\n[verify-dist] Failed:');
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log(`[verify-dist] OK: ${routes.length} route files, sitemap, robots, and 404 verified.`);
