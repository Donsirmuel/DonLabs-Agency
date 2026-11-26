import {
  ORGANIZATION_ID,
  SITE,
  WEBSITE_ID,
  buildCanonical,
  normalizePath,
  toAbsoluteUrl,
} from './siteConfig.ts';
import { getProjectPath } from './projectSlug.ts';
import { defaultContent, type Project, type Service, type SiteContent } from './siteData.ts';

export type PageKind =
  | 'home'
  | 'about'
  | 'services'
  | 'projects'
  | 'project'
  | 'pricing'
  | 'contact'
  | 'notfound';

export type RouteMeta = {
  kind: PageKind;
  path: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  shortName: string;
  ogType?: 'website' | 'article';
  robots?: string;
  image?: string;
  imageAlt?: string;
  project?: Project;
};

const INDEXABLE_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

export const STATIC_PAGES = {
  home: {
    kind: 'home',
    path: '/',
    title: 'DonLabs | Web Development Agency for Business Websites & Web Apps',
    description:
      'DonLabs is a web development agency building business websites, e-commerce stores, booking systems, and custom web applications for businesses in Nigeria and remote clients.',
    h1: 'Websites that convert & scale with you',
    intro:
      'DonLabs designs and builds business websites, online stores, and custom web applications with clear structure, fast performance, and practical post-launch support.',
    shortName: 'Home',
    ogType: 'website',
    robots: INDEXABLE_ROBOTS,
  },
  about: {
    kind: 'about',
    path: '/about',
    title: 'About DonLabs | Web Development Agency in Nigeria',
    description:
      'Learn how DonLabs approaches business websites, e-commerce, and custom web platforms: clear scope, practical design, dependable engineering, and launch support.',
    h1: 'About DonLabs',
    intro:
      'DonLabs builds websites, commerce systems, and custom web platforms for businesses that need their online presence to look credible, load fast, and support real operations.',
    shortName: 'About',
    ogType: 'website',
    robots: INDEXABLE_ROBOTS,
  },
  services: {
    kind: 'services',
    path: '/services',
    title: 'Web Development Services | DonLabs',
    description:
      'Business websites, e-commerce stores, custom web apps, SaaS platforms, and UI/UX design from DonLabs. Explore the services and the problems each one is built to solve.',
    h1: 'Web Solutions for Growing Businesses.',
    intro:
      'From business websites to custom platforms, every engagement is scoped around the problem, the people using it, and what happens after launch.',
    shortName: 'Services',
    ogType: 'website',
    robots: INDEXABLE_ROBOTS,
  },
  projects: {
    kind: 'projects',
    path: '/projects',
    title: 'Projects | DonLabs Web Development Case Studies',
    description:
      'Explore DonLabs projects: business websites, e-commerce storefronts, SaaS products, and custom web platforms. Each case study documents the brief, build, and intended outcome.',
    h1: 'Selected Work',
    intro:
      'A selection of websites, storefronts, and web platforms built by DonLabs. Each case study documents the brief, the build, and the intended outcome.',
    shortName: 'Projects',
    ogType: 'website',
    robots: INDEXABLE_ROBOTS,
  },
  pricing: {
    kind: 'pricing',
    path: '/pricing',
    title: 'Pricing | DonLabs Landing Page, Website & E-commerce Packages',
    description:
      'View starting packages for landing pages, corporate websites, and e-commerce builds from DonLabs. Custom platforms are scoped after discovery so the budget matches the work.',
    h1: 'Website & E-commerce Packages',
    intro:
      'Clear starting packages for landing pages, business websites, and e-commerce. Custom platforms are scoped after discovery so the budget matches the work.',
    shortName: 'Pricing',
    ogType: 'website',
    robots: INDEXABLE_ROBOTS,
  },
  contact: {
    kind: 'contact',
    path: '/contact',
    title: 'Contact DonLabs | Start a Website or Web App Project',
    description:
      'Tell DonLabs what you want to build. Share the project, timeline, and budget, and get a clear next step by email or WhatsApp.',
    h1: 'Tell Us What You Want to Build',
    intro:
      'Tell us what you are building, what is not working, and when you need it live. We will reply with a clear next step.',
    shortName: 'Contact',
    ogType: 'website',
    robots: INDEXABLE_ROBOTS,
  },
  notFound: {
    kind: 'notfound',
    path: '/404',
    title: 'Page not found | DonLabs',
    description:
      'The page you requested could not be found. Browse DonLabs services, projects, pricing, or contact the team.',
    h1: 'Page not found',
    intro:
      'The page you requested does not exist or has moved. Use the links below to continue.',
    shortName: 'Page not found',
    ogType: 'website',
    robots: 'noindex, follow',
  },
} as const satisfies Record<string, RouteMeta>;

export const INDEXABLE_STATIC_PAGES: RouteMeta[] = [
  STATIC_PAGES.home,
  STATIC_PAGES.about,
  STATIC_PAGES.services,
  STATIC_PAGES.projects,
  STATIC_PAGES.pricing,
  STATIC_PAGES.contact,
];

export const getProjectMeta = (project: Project): RouteMeta => ({
  kind: 'project',
  path: getProjectPath(project),
  title: `${project.title} | DonLabs Case Study`,
  description: project.description,
  h1: project.title,
  intro: project.description,
  shortName: project.title,
  ogType: 'article',
  robots: INDEXABLE_ROBOTS,
  image: project.caseStudyDesktopImageUrl || project.imageUrl,
  imageAlt: `${project.title} project preview`,
  project,
});

export const getAllIndexableRoutes = (
  content: SiteContent = defaultContent,
): RouteMeta[] => [
  ...INDEXABLE_STATIC_PAGES,
  ...content.projects.map(getProjectMeta),
];

export const findRouteMeta = (
  input: string,
  content: SiteContent = defaultContent,
): RouteMeta | undefined => {
  const path = normalizePath(input);

  if (path === STATIC_PAGES.notFound.path) return STATIC_PAGES.notFound;

  const staticPage = INDEXABLE_STATIC_PAGES.find((page) => page.path === path);
  if (staticPage) return staticPage;

  const project = content.projects.find((item) => getProjectPath(item) === path);
  return project ? getProjectMeta(project) : undefined;
};

export const organizationSchema = () => ({
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: SITE.name,
  alternateName: [...SITE.alternateName],
  url: `${SITE.url}/`,
  logo: {
    '@type': 'ImageObject',
    url: SITE.logo,
  },
  image: SITE.ogImage,
  description: SITE.description,
  email: SITE.email,
  telephone: SITE.telephone,
  sameAs: [...SITE.sameAs],
  knowsAbout: [...SITE.knowsAbout],
  areaServed: [
    { '@type': 'Country', name: 'Nigeria' },
    { '@type': 'Place', name: 'Worldwide (remote)' },
  ],
  address: {
    '@type': 'PostalAddress',
    addressCountry: SITE.addressCountry,
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: SITE.email,
      telephone: SITE.telephone,
      availableLanguage: ['English'],
      areaServed: ['NG', 'Worldwide (remote)'],
    },
  ],
});

export const websiteSchema = () => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE.url}/`,
  name: SITE.name,
  alternateName: [...SITE.alternateName],
  description: SITE.shortDescription,
  publisher: { '@id': ORGANIZATION_ID },
  inLanguage: SITE.language,
});

export const siteGraph = () => ({
  '@context': 'https://schema.org',
  '@graph': [organizationSchema(), websiteSchema()],
});

export const breadcrumbItems = (meta: RouteMeta): { name: string; path: string }[] => {
  if (meta.kind === 'home' || meta.kind === 'notfound') return [];

  if (meta.kind === 'project') {
    return [
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects' },
      { name: meta.h1, path: meta.path },
    ];
  }

  return [
    { name: 'Home', path: '/' },
    { name: meta.shortName, path: meta.path },
  ];
};

const breadcrumbNode = (meta: RouteMeta) => {
  const items = breadcrumbItems(meta);
  if (items.length === 0) return null;

  return {
    '@type': 'BreadcrumbList',
    '@id': `${buildCanonical(meta.path)}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: buildCanonical(item.path),
    })),
  };
};

const webPageNode = (meta: RouteMeta, type: string) => {
  const canonical = buildCanonical(meta.path);
  const hasBreadcrumb = breadcrumbItems(meta).length > 0;

  return {
    '@type': type,
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: meta.title,
    description: meta.description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORGANIZATION_ID },
    inLanguage: SITE.language,
    ...(hasBreadcrumb ? { breadcrumb: { '@id': `${canonical}#breadcrumb` } } : {}),
    ...(meta.image
      ? { primaryImageOfPage: { '@type': 'ImageObject', url: toAbsoluteUrl(meta.image) } }
      : {}),
  };
};

const serviceNodes = (services: Service[]) =>
  services.map((service) => ({
    '@type': 'Service',
    '@id': `${SITE.url}/services#${service.slug}`,
    name: service.title,
    description: service.description,
    serviceType: service.title,
    url: `${SITE.url}/services#${service.slug}`,
    provider: { '@id': ORGANIZATION_ID },
    areaServed: [
      { '@type': 'Country', name: 'Nigeria' },
      { '@type': 'Place', name: 'Worldwide (remote)' },
    ],
  }));

const serviceItemList = (meta: RouteMeta, services: Service[]) => ({
  '@type': 'ItemList',
  '@id': `${buildCanonical(meta.path)}#services`,
  name: 'DonLabs services',
  itemListElement: services.map((service, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: service.title,
    item: { '@id': `${SITE.url}/services#${service.slug}` },
    url: `${SITE.url}/services#${service.slug}`,
  })),
});

const projectCreativeWork = (meta: RouteMeta) => {
  if (!meta.project) return null;
  const canonical = buildCanonical(meta.path);
  const image = meta.project.caseStudyDesktopImageUrl || meta.project.imageUrl;

  return {
    '@type': 'CreativeWork',
    '@id': `${canonical}#project`,
    name: meta.project.title,
    description: meta.project.description,
    url: canonical,
    mainEntityOfPage: canonical,
    creator: { '@id': ORGANIZATION_ID },
    ...(meta.project.projectType ? { genre: meta.project.projectType } : {}),
    ...(image ? { image: toAbsoluteUrl(image) } : {}),
  };
};

const projectItemList = (meta: RouteMeta, projects: Project[]) => ({
  '@type': 'ItemList',
  '@id': `${buildCanonical(meta.path)}#projects`,
  name: 'DonLabs projects',
  itemListElement: projects.map((project, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: project.title,
    url: buildCanonical(getProjectPath(project)),
  })),
});

const pricingItemList = (meta: RouteMeta, content: SiteContent) => ({
  '@type': 'ItemList',
  '@id': `${buildCanonical(meta.path)}#packages`,
  name: 'DonLabs starting packages',
  itemListElement: content.pricing.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    description: item.desc,
    url: `${buildCanonical(meta.path)}#${item.id}`,
  })),
});

/**
 * Build the page-level JSON-LD graph. This is the only schema builder used by
 * both the React app and the static prerender script.
 */
export const graphForRoute = (
  meta: RouteMeta,
  content: SiteContent = defaultContent,
) => {
  if (meta.kind === 'notfound') return null;

  const pageType =
    meta.kind === 'about'
      ? 'AboutPage'
      : meta.kind === 'contact'
        ? 'ContactPage'
        : meta.kind === 'services' || meta.kind === 'projects' || meta.kind === 'pricing'
          ? 'CollectionPage'
          : 'WebPage';

  const graph: Record<string, unknown>[] = [webPageNode(meta, pageType)];

  const breadcrumb = breadcrumbNode(meta);
  if (breadcrumb) graph.push(breadcrumb);

  if (meta.kind === 'services') {
    graph.push(serviceItemList(meta, content.services), ...serviceNodes(content.services));
  }

  if (meta.kind === 'projects') {
    graph.push(projectItemList(meta, content.projects));
  }

  if (meta.kind === 'project') {
    const project = projectCreativeWork(meta);
    if (project) graph.push(project);
  }

  if (meta.kind === 'pricing') {
    graph.push(pricingItemList(meta, content));
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
};

export const escapeHtml = (value: string): string =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const safeJson = (value: unknown): string =>
  JSON.stringify(value).replace(/</g, '\\u003c');

const escapeXml = (value: string): string =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

/**
 * Render the XML sitemap from the same route list used by the prerender script.
 * `lastmod` is intentionally omitted: using the build timestamp for every
 * deployment would claim changes that did not happen.
 */
export const renderSitemap = (routes: RouteMeta[]): string => {
  const urls = routes
    .filter((route) => route.kind !== 'notfound')
    .map((route) => {
      const loc = route.path === '/' ? `${SITE.url}/` : `${SITE.url}${route.path}`;
      return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
};

export const renderHead = (
  meta: RouteMeta,
  content: SiteContent = defaultContent,
): string => {
  const canonical = buildCanonical(meta.path);
  const image = toAbsoluteUrl(meta.image || SITE.ogImage);
  const imageAlt = meta.imageAlt || `${meta.title} preview`;
  const robots = meta.robots || INDEXABLE_ROBOTS;
  const pageGraph = graphForRoute(meta, content);
  const useDefaultImage = !meta.image;

  const tags = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="robots" content="${escapeHtml(robots)}" />`,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    `<meta property="og:type" content="${meta.ogType || 'website'}" />`,
    `<meta property="og:site_name" content="${escapeHtml(SITE.name)}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />`,
    ...(useDefaultImage
      ? [
          `<meta property="og:image:width" content="${SITE.ogImageWidth}" />`,
          `<meta property="og:image:height" content="${SITE.ogImageHeight}" />`,
        ]
      : []),
    `<meta property="og:locale" content="${escapeHtml(SITE.locale)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:site" content="${escapeHtml(SITE.twitter)}" />`,
    `<meta name="twitter:creator" content="${escapeHtml(SITE.twitter)}" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(imageAlt)}" />`,
    `<script type="application/ld+json" id="site-structured-data">${safeJson(siteGraph())}</script>`,
    ...(pageGraph
      ? [
          `<script type="application/ld+json" id="page-structured-data">${safeJson(pageGraph)}</script>`,
        ]
      : []),
  ];

  return tags.join('\n    ');
};

export { INDEXABLE_ROBOTS };
