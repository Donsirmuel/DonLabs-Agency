import { SITE } from './siteConfig.ts';
import { getProjectPath } from './projectSlug.ts';
import { breadcrumbItems, escapeHtml, type RouteMeta } from './seo.ts';
import type { Project, SiteContent } from './siteData.ts';

/**
 * Crawlable HTML rendered inside #root at build time.
 *
 * React replaces this markup on mount. It deliberately mirrors the visible
 * headings, descriptions, and internal links from `siteData` so a crawler that
 * does not execute JavaScript still sees the real page, not an empty shell.
 * Keep this content derived from `siteData`; do not hardcode page copy here.
 */

const navItems = [
  ['Home', '/'],
  ['Services', '/services'],
  ['Projects', '/projects'],
  ['Pricing', '/pricing'],
  ['About', '/about'],
  ['Contact', '/contact'],
] as const;

const linkClass = 'font-medium text-primary underline-offset-4 hover:underline';

const link = (href: string, text: string, className = linkClass) =>
  `<a href="${escapeHtml(href)}" class="${className}">${escapeHtml(text)}</a>`;

const externalLink = (href: string, text: string) =>
  `<a href="${escapeHtml(href)}" class="${linkClass}" rel="noopener noreferrer" target="_blank">${escapeHtml(text)}</a>`;

const list = (items: string[], className = 'mt-4 space-y-2 text-sm text-muted-foreground') =>
  `<ul class="${className}">${items
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join('')}</ul>`;

const section = (heading: string, body: string, id?: string) =>
  `<section${id ? ` id="${escapeHtml(id)}"` : ''} class="mt-12 border-t border-border pt-8">
      <h2 class="text-2xl font-semibold tracking-tight text-foreground">${escapeHtml(heading)}</h2>
      ${body}
    </section>`;

const breadcrumb = (meta: RouteMeta) => {
  const items = breadcrumbItems(meta);
  if (items.length === 0) return '';

  return `<nav aria-label="Breadcrumb" class="mb-6">
      <ol class="flex flex-wrap gap-2 text-sm text-muted-foreground">
        ${items
          .map(
            (item, index) =>
              `<li>${index > 0 ? '<span aria-hidden="true">/</span> ' : ''}<a href="${escapeHtml(item.path)}" class="hover:text-foreground">${escapeHtml(item.name)}</a></li>`,
          )
          .join('')}
      </ol>
    </nav>`;
};

const shell = (meta: RouteMeta, content: SiteContent, body: string): string => {
  const year = new Date().getFullYear();

  return `<div data-prerender="true" class="min-h-screen bg-background text-foreground">
  <header class="border-b border-border bg-background">
    <div class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
      <a href="/" class="text-lg font-semibold tracking-tight text-foreground">${escapeHtml(SITE.name)}</a>
      <nav aria-label="Primary navigation">
        <ul class="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          ${navItems
            .map(
              ([label, href]) =>
                `<li><a href="${escapeHtml(href)}" class="hover:text-foreground">${escapeHtml(label)}</a></li>`,
            )
            .join('')}
        </ul>
      </nav>
      <a href="/contact" class="rounded-md border border-primary/40 bg-primary/10 px-3 py-2 text-sm font-semibold text-primary">Start a project</a>
    </div>
  </header>

  <main class="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
    ${breadcrumb(meta)}
    <h1 class="max-w-4xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">${escapeHtml(meta.h1)}</h1>
    <p class="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">${escapeHtml(meta.intro)}</p>
    ${body}
  </main>

  <footer class="mt-16 border-t border-border bg-background">
    <div class="mx-auto grid max-w-5xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
      <div>
        <p class="font-semibold text-foreground">${escapeHtml(SITE.name)}</p>
        <p class="mt-2 text-sm leading-relaxed text-muted-foreground">${escapeHtml(SITE.shortDescription)}</p>
        <p class="mt-3 text-sm text-muted-foreground">Remote, Nigeria. Working with clients worldwide.</p>
      </div>
      <nav aria-label="Footer navigation">
        <p class="mb-3 text-sm font-semibold text-foreground">Explore</p>
        <ul class="space-y-2 text-sm text-muted-foreground">
          ${navItems
            .map(
              ([label, href]) =>
                `<li><a href="${escapeHtml(href)}" class="hover:text-foreground">${escapeHtml(label)}</a></li>`,
            )
            .join('')}
        </ul>
      </nav>
      <div>
        <p class="mb-3 text-sm font-semibold text-foreground">Contact</p>
        <ul class="space-y-2 text-sm text-muted-foreground">
          <li><a href="mailto:${escapeHtml(SITE.email)}" class="hover:text-foreground">${escapeHtml(SITE.email)}</a></li>
          <li><a href="tel:${escapeHtml(SITE.telephone)}" class="hover:text-foreground">${escapeHtml(SITE.telephoneDisplay)}</a></li>
          <li><a href="${escapeHtml(SITE.whatsapp)}" class="hover:text-foreground" rel="noopener noreferrer">WhatsApp</a></li>
          <li><a href="${escapeHtml(SITE.sameAs[2])}" class="hover:text-foreground" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href="${escapeHtml(SITE.sameAs[0])}" class="hover:text-foreground" rel="noopener noreferrer">GitHub</a></li>
        </ul>
      </div>
    </div>
    <div class="border-t border-border px-4 py-4 text-center text-xs text-muted-foreground">
      © ${year} ${escapeHtml(SITE.name)}. All rights reserved.
    </div>
  </footer>
</div>`;
};

const cta = (text: string, href = '/contact', label = 'Start a project') =>
  `<p class="mt-8 text-base text-foreground">${escapeHtml(text)} ${link(href, label)}</p>`;

const renderHome = (content: SiteContent) => {
  const services = content.services
    .map(
      (service) => `<article class="rounded-xl border border-border bg-card p-5">
        <h3 class="text-lg font-semibold text-foreground">${escapeHtml(service.title)}</h3>
        <p class="mt-2 text-sm leading-relaxed text-muted-foreground">${escapeHtml(service.description)}</p>
        <p class="mt-3 text-sm">${link(`/services#${service.slug}`, `Explore ${service.title}`)}</p>
      </article>`,
    )
    .join('');

  const projects = content.projects
    .slice(0, 6)
    .map(
      (project) => `<article class="rounded-xl border border-border bg-card p-5">
        <p class="text-xs font-semibold uppercase tracking-wider text-primary">${escapeHtml(project.projectType || 'Project')}</p>
        <h3 class="mt-2 text-lg font-semibold text-foreground">${escapeHtml(project.title)}</h3>
        <p class="mt-2 text-sm leading-relaxed text-muted-foreground">${escapeHtml(project.description)}</p>
        <p class="mt-3 text-sm">${link(getProjectPath(project), `Read the ${project.title} case study`)}</p>
      </article>`,
    )
    .join('');

  const faq = (content.servicesInfo?.faq || [])
    .map(
      (item) => `<div class="mt-4 rounded-lg border border-border bg-card p-4">
        <h3 class="text-base font-semibold text-foreground">${escapeHtml(item.q)}</h3>
        <p class="mt-2 text-sm leading-relaxed text-muted-foreground">${escapeHtml(item.a)}</p>
      </div>`,
    )
    .join('');

  return [
    section('Services', `<div class="mt-5 grid gap-4 md:grid-cols-2">${services}</div>`),
    section(
      'Selected work',
      `<div class="mt-5 grid gap-4 md:grid-cols-2">${projects}</div>
      <p class="mt-5 text-sm">${link('/projects', 'Browse all projects')}</p>`,
    ),
    section('Common questions', `<div class="mt-2">${faq}</div>`),
    cta('Have a project in mind?', '/contact', 'Tell us about it'),
  ].join('');
};

const renderAbout = (content: SiteContent) => {
  const outcomes = (content.about.outcomes || [])
    .map(
      (item) => `<article class="rounded-xl border border-border bg-card p-5">
        <h3 class="text-lg font-semibold text-foreground">${escapeHtml(item.title)}</h3>
        <p class="mt-2 text-sm leading-relaxed text-muted-foreground">${escapeHtml(item.description)}</p>
      </article>`,
    )
    .join('');

  const process = (content.servicesInfo?.howItWorks || [])
    .map((step) => `<li>${escapeHtml(step)}</li>`)
    .join('');

  return [
    section(
      'How DonLabs works',
      `<p class="mt-4 text-base leading-relaxed text-muted-foreground">${escapeHtml(content.about.details || '')}</p>`,
    ),
    section('What the work is built around', `<div class="mt-5 grid gap-4 md:grid-cols-3">${outcomes}</div>`),
    section('Process', `<ol class="mt-4 space-y-3 text-sm text-muted-foreground">${process}</ol>`),
    cta('Want to discuss a project?', '/contact', 'Contact DonLabs'),
  ].join('');
};

const renderServices = (content: SiteContent) => {
  const services = content.services
    .map(
      (service) => `<article id="${escapeHtml(service.slug)}" class="mt-8 rounded-xl border border-border bg-card p-6">
        <h2 class="text-2xl font-semibold text-foreground">${escapeHtml(service.title)}</h2>
        <p class="mt-3 text-base leading-relaxed text-muted-foreground">${escapeHtml(service.description)}</p>
        ${list(service.features)}
        <p class="mt-5 text-sm">${link('/contact', `Discuss ${service.title}`)} · ${link('/projects', 'See related projects')}</p>
      </article>`,
    )
    .join('');

  const process = (content.servicesInfo?.howItWorks || [])
    .map((step) => `<li>${escapeHtml(step)}</li>`)
    .join('');

  return [
    `<div class="mt-8">${services}</div>`,
    section('How an engagement works', `<ol class="mt-4 space-y-3 text-sm text-muted-foreground">${process}</ol>`),
    cta('Not sure which service fits?', '/contact', 'Ask DonLabs'),
  ].join('');
};

const renderProjects = (content: SiteContent) => {
  const projects = content.projects
    .map(
      (project) => `<article class="mt-8 rounded-xl border border-border bg-card p-6">
        <p class="text-xs font-semibold uppercase tracking-wider text-primary">${escapeHtml(project.projectType || 'Project')}</p>
        <h2 class="mt-2 text-2xl font-semibold text-foreground">${escapeHtml(project.title)}</h2>
        <p class="mt-3 text-base leading-relaxed text-muted-foreground">${escapeHtml(project.description)}</p>
        ${list(project.features.slice(0, 3))}
        <p class="mt-5 text-sm">${link(getProjectPath(project), `Read the ${project.title} case study`)}</p>
      </article>`,
    )
    .join('');

  return [
    `<div>${projects}</div>`,
    cta('Have a similar project?', '/contact', 'Start a conversation'),
  ].join('');
};

const renderPricing = (content: SiteContent) => {
  const packages = content.pricing
    .map(
      (item) => `<article id="${escapeHtml(item.id)}" class="mt-6 rounded-xl border border-border bg-card p-6">
        <h2 class="text-xl font-semibold text-foreground">${escapeHtml(item.name)}</h2>
        <p class="mt-1 text-2xl font-bold text-foreground">${escapeHtml(item.price)}</p>
        <p class="mt-2 text-sm leading-relaxed text-muted-foreground">${escapeHtml(item.desc)}</p>
        ${list(item.includes)}
      </article>`,
    )
    .join('');

  const faq = (content.pricingFaqs || [])
    .map(
      (item) => `<div class="mt-4 rounded-lg border border-border bg-card p-4">
        <h3 class="text-base font-semibold text-foreground">${escapeHtml(item.q)}</h3>
        <p class="mt-2 text-sm leading-relaxed text-muted-foreground">${escapeHtml(item.a)}</p>
      </div>`,
    )
    .join('');

  return [
    `<div class="mt-8">${packages}</div>`,
    `<p class="mt-6 text-sm text-muted-foreground">These are starting prices. Hosting, domain registration, paid tools, and transaction fees are separate. After discovery, DonLabs confirms the exact scope, timeline, and support.</p>`,
    section('Pricing questions', `<div class="mt-2">${faq}</div>`),
    cta('Need help choosing a package?', '/contact', 'Ask for a recommendation'),
  ].join('');
};

const renderContact = () => `
  <div class="mt-8 grid gap-6 md:grid-cols-2">
    <div class="rounded-xl border border-border bg-card p-6">
      <h2 class="text-xl font-semibold text-foreground">Email</h2>
      <p class="mt-2 text-sm text-muted-foreground"><a href="mailto:${escapeHtml(SITE.email)}" class="${linkClass}">${escapeHtml(SITE.email)}</a></p>
      <h2 class="mt-6 text-xl font-semibold text-foreground">Phone and WhatsApp</h2>
      <p class="mt-2 text-sm text-muted-foreground"><a href="tel:${escapeHtml(SITE.telephone)}" class="${linkClass}">${escapeHtml(SITE.telephoneDisplay)}</a></p>
      <p class="mt-2 text-sm text-muted-foreground"><a href="${escapeHtml(SITE.whatsapp)}" class="${linkClass}" rel="noopener noreferrer">Message DonLabs on WhatsApp</a></p>
      <h2 class="mt-6 text-xl font-semibold text-foreground">Location</h2>
      <p class="mt-2 text-sm text-muted-foreground">Remote, Nigeria. Working with clients worldwide.</p>
    </div>
    <div class="rounded-xl border border-border bg-card p-6">
      <h2 class="text-xl font-semibold text-foreground">What to include</h2>
      <p class="mt-2 text-sm leading-relaxed text-muted-foreground">Share what you are building, what is not working today, the timeline you have in mind, and a rough budget. If you already have a website or references, include those too.</p>
      <p class="mt-4 text-sm leading-relaxed text-muted-foreground">The interactive form on this page opens WhatsApp with your details. You can also email directly.</p>
      <p class="mt-5 text-sm">${link('/pricing', 'View starting packages')} · ${link('/services', 'Explore services')}</p>
    </div>
  </div>
`;

const renderProject = (meta: RouteMeta, content: SiteContent) => {
  const project = meta.project;
  if (!project) return '';

  const liveLink = project.hasLive && project.liveUrl?.startsWith('http')
    ? `<p class="mt-4 text-sm">${externalLink(project.liveUrl, `Visit ${project.title}`)}</p>`
    : '';

  const relatedService = content.services.find((service) => {
    const type = (project.projectType || '').toLowerCase();
    if (type.includes('commerce') || type.includes('marketplace')) return service.slug === 'e-commerce-stores';
    if (type.includes('saas')) return service.slug === 'saas-platforms';
    if (type.includes('portfolio')) return service.slug === 'ui-ux-design';
    if (type.includes('landing') || type.includes('website')) return service.slug === 'business-websites';
    return service.slug === 'custom-web-apps';
  });

  return [
    section('Project brief', `<p class="mt-4 text-base leading-relaxed text-muted-foreground">${escapeHtml(project.clientBenefit || project.description)}</p>`),
    section('What the build includes', list(project.features)),
    section(
      'Project details',
      `<p class="mt-4 text-sm text-muted-foreground">Project type: ${escapeHtml(project.projectType || 'Web project')}</p>
      ${liveLink}`,
    ),
    section(
      'Related service',
      `<p class="mt-4 text-base text-muted-foreground">${escapeHtml(relatedService?.title || 'Custom web apps')} — ${escapeHtml(relatedService?.description || '')}</p>
      <p class="mt-3 text-sm">${link(`/services#${relatedService?.slug || 'custom-web-apps'}`, `Explore ${relatedService?.title || 'custom web apps'}`)}</p>`,
    ),
    cta('Planning something similar?', '/contact', 'Talk to DonLabs'),
  ].join('');
};

export const renderFallback = (
  meta: RouteMeta,
  content: SiteContent,
): string => {
  let body = '';

  switch (meta.kind) {
    case 'home':
      body = renderHome(content);
      break;
    case 'about':
      body = renderAbout(content);
      break;
    case 'services':
      body = renderServices(content);
      break;
    case 'projects':
      body = renderProjects(content);
      break;
    case 'project':
      body = renderProject(meta, content);
      break;
    case 'pricing':
      body = renderPricing(content);
      break;
    case 'contact':
      body = renderContact();
      break;
    default:
      body = '';
  }

  return shell(meta, content, body);
};

export type { Project };
