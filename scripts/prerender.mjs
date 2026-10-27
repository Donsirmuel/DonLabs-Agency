#!/usr/bin/env node
/**
 * Build-time static generation.
 *
 * Vite produces a single SPA shell. This script turns that shell into one HTML
 * file per indexable route, with a route-specific head, JSON-LD, and crawlable
 * fallback content. React still hydrates/replaces #root and handles navigation.
 *
 * The page metadata and fallback content are generated from the same modules
 * the React app uses (`src/lib/seo.ts`, `src/lib/siteData.ts`). There is no
 * second hand-maintained copy of titles, descriptions, or page content.
 */

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { defaultContent } from '../src/lib/siteData.ts';
import { renderFallback } from '../src/lib/fallback.ts';
import {
  getAllIndexableRoutes,
  renderHead,
  renderSitemap,
} from '../src/lib/seo.ts';
import { SITE } from '../src/lib/siteConfig.ts';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(rootDir, 'dist');
const shellPath = path.join(distDir, 'index.html');

const SEO_BLOCK = /<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/;
const ROOT_BLOCK = /<div id="root">\s*<\/div>/;

const fail = (message) => {
  console.error(`\n[prerender] ${message}\n`);
  process.exitCode = 1;
  throw new Error(message);
};

const writeRoute = async (shell, route) => {
  const head = renderHead(route, defaultContent);
  const fallback = renderFallback(route, defaultContent);

  let html = shell.replace(SEO_BLOCK, `<!-- SEO_HEAD_START -->\n    ${head}\n    <!-- SEO_HEAD_END -->`);

  if (!html.includes('id="site-structured-data"')) {
    fail(`Site JSON-LD was not inserted for ${route.path}`);
  }

  if (!ROOT_BLOCK.test(html)) {
    fail('Could not find the empty #root container in dist/index.html');
  }

  html = html.replace(ROOT_BLOCK, `<div id="root">${fallback}</div>`);

  const canonical = route.path === '/' ? `${SITE.url}/` : `${SITE.url}${route.path}`;
  if (!html.includes(`<link rel="canonical" href="${canonical}"`)) {
    fail(`Canonical URL missing for ${route.path}`);
  }

  if (html.includes('http://localhost') || html.includes('http://127.0.0.1')) {
    fail(`Local URL leaked into ${route.path}`);
  }

  if (route.kind !== 'notfound' && !html.includes('id="page-structured-data"')) {
    fail(`Page JSON-LD missing for ${route.path}`);
  }

  for (const script of html.matchAll(
    /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
  )) {
    try {
      JSON.parse(script[1]);
    } catch (error) {
      fail(`Invalid JSON-LD in ${route.path}: ${error.message}`);
    }
  }

  const relative = route.path === '/' ? 'index.html' : path.join(route.path.slice(1), 'index.html');
  const outputPath = path.join(distDir, relative);
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, html, 'utf8');

  return outputPath;
};

const main = async () => {
  const shell = await readFile(shellPath, 'utf8');

  if (!SEO_BLOCK.test(shell)) {
    fail('SEO_HEAD_START/SEO_HEAD_END markers missing from dist/index.html');
  }

  const routes = getAllIndexableRoutes(defaultContent);
  const outputs = [];

  for (const route of routes) {
    outputs.push(await writeRoute(shell, route));
  }

  const sitemap = renderSitemap(routes);
  await writeFile(path.join(distDir, 'sitemap.xml'), sitemap, 'utf8');

  const sitemapUrlCount = (sitemap.match(/<url>/g) || []).length;
  if (sitemapUrlCount !== routes.length) {
    fail(`Sitemap URL count ${sitemapUrlCount} does not match ${routes.length} routes`);
  }

  console.log(`[prerender] Generated ${outputs.length} route files and sitemap.xml (${sitemapUrlCount} URLs).`);
  for (const route of routes) {
    console.log(`  ${route.path}`);
  }
};

main().catch((error) => {
  if (!process.exitCode) {
    console.error(error);
    process.exitCode = 1;
  }
});
