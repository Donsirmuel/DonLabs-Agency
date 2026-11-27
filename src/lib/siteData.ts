import { ASSETS } from './assets.ts';

/**
 * Single source of truth for public site content.
 *
 * The React app, the static prerender script, the sitemap generator, and the
 * tests all read from this module. Do not create a second copy of this content
 * in `index.html`, components, or build scripts.
 */

export type Project = {
  title: string;
  description: string;
  features: string[];
  slug?: string;
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  caseStudyDesktopImageUrl?: string;
  caseStudyMobileImageUrl?: string;
  hasLive?: boolean;
  projectType?: string;
  clientBenefit?: string;
};

export type Service = {
  title: string;
  slug: string;
  description: string;
  features: string[];
  popular?: boolean;
  recommendedPackage?: string;
};

export type Package = {
  id: string;
  name: string;
  price: string;
  desc: string;
  includes: string[];
  popular?: boolean;
};

export type AboutContent = {
  heading?: string;
  intro?: string;
  details?: string;
  outcomes?: { title: string; description: string }[];
};

export type SiteContent = {
  about: AboutContent;
  projects: Project[];
  services: Service[];
  servicesInfo?: {
    howItWorks?: string[];
    faq?: { q: string; a: string }[];
  };
  pricing: Package[];
  pricingFaqs?: { q: string; a: string }[];
};

export const defaultContent: SiteContent = {
  about: {
    heading: 'About DonLabs',
    intro:
      'DonLabs builds websites, commerce systems, and custom web platforms for businesses that need their online presence to look credible, load fast, and support real operations.',
    details:
      'We pair sharp React interfaces with dependable Django/Python backends, clean admin workflows, payments, analytics, and deployment support. The goal is not just a better-looking site; it is a web system your team can run, improve, and trust after launch.',
    outcomes: [
      {
        title: 'Business websites',
        description:
          'Clear service pages, credible presentation, and direct enquiry paths for the people most likely to buy.',
      },
      {
        title: 'Commerce systems',
        description:
          'Product browsing, checkout, payments, and order management designed around how the store actually operates.',
      },
      {
        title: 'Custom platforms',
        description:
          'Dashboards, booking flows, portals, and workflow tools that replace manual steps with a system the team can run.',
      },
    ],
  },
  projects: [
    {
      title: 'Shindara Style Hub',
      slug: 'shindara-style-hub',
      description:
        'A fashion storefront and admin system built for larger catalogs, seasonal drops, promotions, and day-to-day order visibility.',
      features: [
        'Product variants and collection management',
        'Promotions, discounting and coupon support',
        'Robust checkout with fraud prevention measures',
        'Admin tools for orders, returns and reporting',
        'Scalable deployment and monitoring',
      ],
      liveUrl: 'https://shindara-style.vercel.app',
      imageUrl: ASSETS.shindaraScreenshot,
      caseStudyDesktopImageUrl: ASSETS.showcaseShindaraDesktop,
      caseStudyMobileImageUrl: ASSETS.showcaseShindaraMobile,
      hasLive: true,
      projectType: 'E-Commerce',
      clientBenefit:
        'The project set out to make catalog growth easier to handle through clearer product controls, promotional tools, and a storefront designed for fast browsing.',
    },
    {
      title: 'Bubbalicious Hair & Co',
      slug: 'bubbalicious-hair-and-co',
      description:
        'A premium salon website designed to make specialist hair services easier to understand, showcase the brand beautifully, and guide visitors toward booking.',
      features: [
        'Responsive design optimized for mobile and desktop',
        'Service showcase with detailed descriptions',
        'Online booking system integration',
        'Gallery section for portfolio display',
        'Contact forms and location information',
        'SEO-optimized for local search visibility',
      ],
      liveUrl: 'https://bubbalicioushairandco.vercel.app',
      imageUrl: ASSETS.bubbaliciousScreenshot,
      caseStudyDesktopImageUrl: ASSETS.showcaseBubbaliciousDesktop,
      caseStudyMobileImageUrl: ASSETS.showcaseBubbaliciousMobile,
      hasLive: true,
      projectType: 'Business Website',
      clientBenefit:
        'The site was structured to turn a service-heavy offer into a clearer browsing experience with stronger visual trust, local SEO foundations, and direct booking paths.',
    },
    {
      title: 'Shobs Graphic Design Portfolio',
      slug: 'shobs-graphic-design-portfolio',
      description:
        'A portfolio website for a graphic design brand, structured around strong visual proof, clear service positioning, and easier client enquiries.',
      features: [
        'Portfolio-driven layout with visual project highlights',
        'Services and brand story sections for lead generation',
        'Responsive design optimized for mobile browsing',
        'Performance-focused asset loading for crisp visuals',
        'Clear contact paths for client inquiries',
      ],
      liveUrl: 'https://shobs-portfolio-site.vercel.app/',
      imageUrl: ASSETS.shobsPortfolioScreenshot,
      caseStudyDesktopImageUrl: ASSETS.showcaseShobsDesktop,
      caseStudyMobileImageUrl: ASSETS.showcaseShobsMobile,
      hasLive: true,
      projectType: 'Portfolio Website',
      clientBenefit:
        'The goal was a stronger digital showroom where prospects can understand the offer, scan the work, and start a conversation quickly.',
    },
    {
      title: 'Northline Wears',
      slug: 'northline-wears',
      description:
        'A fashion storefront created to give the brand a sharper online presence, stronger product presentation, and clearer shopping intent.',
      features: [
        'Responsive storefront layout for mobile and desktop shoppers',
        'Clear product presentation with polished visual hierarchy',
        'Simple navigation that helps visitors browse faster',
        'Brand-focused design that feels modern and trustworthy',
        'Optimized enquiry and conversion pathways',
      ],
      liveUrl: 'https://northline-wears.vercel.app',
      imageUrl: ASSETS.northlineScreenshot,
      caseStudyDesktopImageUrl: ASSETS.showcaseNorthlineDesktop,
      caseStudyMobileImageUrl: ASSETS.showcaseNorthlineMobile,
      hasLive: true,
      projectType: 'Fashion E-Commerce',
      clientBenefit:
        'The storefront was designed to make the brand feel more credible online while helping shoppers browse products, understand the style direction, and move toward enquiry or purchase.',
    },
    {
      title: 'OOH JAY Plumbing & Construction',
      slug: 'ooh-jay',
      description:
        'A service website for a Nigerian plumbing and construction brand, built to explain specialist water systems clearly and turn visits into fast WhatsApp and call enquiries.',
      features: [
        'Service breakdown for water systems, bathrooms, plant rooms and construction support',
        'Click-to-chat WhatsApp and call enquiry paths',
        'SEO foundations for Lagos, Abuja and Abeokuta plumbing searches',
        'Responsive layout tuned for mobile enquiries',
        'Structured data for services, FAQs and service areas',
      ],
      liveUrl: 'https://ooh-jay.vercel.app',
      imageUrl: ASSETS.oohjayscreenshot,
      caseStudyDesktopImageUrl: ASSETS.showcaseOohJayDesktop,
      caseStudyMobileImageUrl: ASSETS.showcaseOohJayMobile,
      hasLive: true,
      projectType: 'Construction Website',
      clientBenefit:
        'The site was structured to make a specialist trade easier to understand by clarifying the offer, showing engineering standards, and shortening the path to a quote.',
    },
    {
      title: 'Jurista Law',
      slug: 'jurista-law',
      description:
        'A law-firm website built around transparent counsel, with upfront fee quotes, plain-English contracts, and clear paths to reach an attorney.',
      features: [
        'Practice-area positioning with plain-English messaging',
        'Upfront fee-quote and consultation enquiry paths',
        'Attorney contact details, office hours and location info',
        'Responsive layout with accessible typography',
        'SEO and structured data for legal-service discovery',
      ],
      liveUrl: 'https://jurista-law.vercel.app/',
      imageUrl: ASSETS.juristaScreenshot,
      caseStudyDesktopImageUrl: ASSETS.showcaseJuristaDesktop,
      caseStudyMobileImageUrl: ASSETS.showcaseJuristaMobile,
      hasLive: true,
      projectType: 'Legal Website',
      clientBenefit:
        'The site was designed to make legal services a clearer decision by leading with transparency, simple next steps, and direct attorney access.',
    },
    {
      title: 'SunGrid Systems',
      slug: 'sungrid-systems',
      description:
        'A solar-company website for Nigerian homes and businesses, built to explain load sizing, lithium storage packages, and inverter installs with clear quote paths.',
      features: [
        'Solar package presentation from 3.5kVA apartments to 10kVA family homes',
        'Load-calculation guidance for fridges, ACs, pumps and workstations',
        'Service-area coverage for Lagos, Abuja, Port Harcourt and Ibadan',
        'Quote and consultation enquiry flows',
        'SEO foundations for solar and inverter searches',
      ],
      liveUrl: 'https://sungrid-systems.vercel.app',
      imageUrl: ASSETS.sungridScreenshot,
      caseStudyDesktopImageUrl: ASSETS.showcaseSungridDesktop,
      caseStudyMobileImageUrl: ASSETS.showcaseSungridMobile,
      hasLive: true,
      projectType: 'Energy Website',
      clientBenefit:
        'The project focused on making solar easier to evaluate by translating panels, batteries and inverters into package sizes, running loads, and a clear next step.',
    },
    {
      title: 'Near Home',
      slug: 'near-home',
      description:
        'A premium shortlet website showcasing furnished apartments across ten cities, set up with proper desks, tested fiber internet, and quiet bedrooms.',
      features: [
        'Apartment showcase built around work-ready stays',
        'Amenity highlights: fiber internet, workspaces, quiet rooms and backup power',
        'Keyless self check-in and stay information',
        'Booking and enquiry paths with multi-currency context',
        'Responsive design tuned for mobile browsing and booking',
      ],
      liveUrl: 'https://nearhome-luxe.vercel.app/',
      imageUrl: ASSETS.nearhomeScreenshot,
      caseStudyDesktopImageUrl: ASSETS.showcaseNearHomeDesktop,
      caseStudyMobileImageUrl: ASSETS.showcaseNearHomeMobile,
      hasLive: true,
      projectType: 'Hospitality Website',
      clientBenefit:
        'The site was designed to help guests judge a stay faster by leading with work essentials, sleep quality, and simple booking steps.',
    },
    {
      title: 'Glow Lab NG',
      slug: 'glow-lab-ng',
      description:
        'A single-page landing website for a skincare clinic in Lekki Phase 1, Lagos, built to explain non-bleaching treatments clearly, publish upfront pricing, and book free consultations on WhatsApp.',
      features: [
        'Treatment guide with category filters and upfront Naira pricing',
        '60-second skin quiz matching visitors to the right treatment',
        'Glow Club monthly membership breakdown and clinic FAQ',
        'Direct WhatsApp booking for first-visit skin consultations',
        'Local SEO and structured data for Lekki and Lagos searches',
      ],
      liveUrl: 'https://glow-lab-nice.vercel.app/',
      imageUrl: ASSETS.glowLabScreenshot,
      caseStudyDesktopImageUrl: ASSETS.showcaseGlowLabDesktop,
      caseStudyMobileImageUrl: ASSETS.showcaseGlowLabMobile,
      hasLive: true,
      projectType: 'Landing Page',
      clientBenefit:
        'The landing page was structured to build trust early by stating the clinic’s zero-bleaching stance upfront, showing treatment rates before booking, and guiding visitors straight to a WhatsApp consultation.',
    },
    {
      title: 'DevBlog Platform',
      slug: 'devblog-platform',
      description:
        'An editorial publishing system built to replace slow manual article handling with role-based workflows, scheduled publishing, and fast SEO-ready pages.',
      features: [
        'Custom CMS with editorial roles and scheduling',
        'Markdown and rich-text support with media management',
        'SEO-friendly routing and metadata management',
        'Performance optimizations for fast time-to-interactive',
        'Responsive layout and accessible components',
      ],
      imageUrl: ASSETS.devblogScreenshot,
      caseStudyDesktopImageUrl: ASSETS.devblogScreenshot,
      hasLive: false,
      projectType: 'Content Management',
      clientBenefit:
        'The project focused on reducing editorial friction by centralising author roles, scheduling, media handling, metadata, and performance-focused reading pages.',
    },
    {
      title: 'Glitglam Storefront',
      slug: 'glitglam-storefront',
      description:
        'An e-commerce storefront built to focus on clearer product discovery, faster mobile shopping, smoother checkout, and easier order management.',
      features: [
        'Improved checkout UX and faster cart flows',
        'Server-side rendering for product pages',
        'Inventory sync and admin dashboards',
        'Mobile-first responsive design',
        'Payment gateway integration and analytics',
      ],
      imageUrl: ASSETS.glitglam,
      caseStudyDesktopImageUrl: ASSETS.glitglam,
      hasLive: false,
      projectType: 'E-Commerce',
      clientBenefit:
        'The build focused on reducing buying friction by improving the mobile journey, simplifying checkout decisions, and giving the business a cleaner way to manage products and orders.',
    },
    {
      title: 'Vendora',
      slug: 'vendora',
      description:
        'A marketplace-style commerce experience focused on faster product discovery, reliable checkout, and cleaner vendor/order workflows.',
      features: [
        'Multi-vendor product listings with search and filtering',
        'Secure checkout with payment gateway integration',
        'Responsive UX tuned for mobile shoppers',
        'Admin workflows for vendors and order management',
      ],
      imageUrl: ASSETS.vendoraScreenshot,
      caseStudyDesktopImageUrl: ASSETS.showcaseVendoraDesktop,
      caseStudyMobileImageUrl: ASSETS.showcaseVendoraMobile,
      hasLive: false,
      projectType: 'Marketplace',
      clientBenefit:
        'The project focused on making search, filtering, checkout, and admin handling feel more predictable across a multi-vendor catalog.',
    },
    {
      title: 'VeriClick',
      slug: 'vericlick',
      description:
        'A SaaS link-security product that checks traffic before it reaches protected pages, helping teams filter bot clicks, suspicious IPs, and distorted analytics.',
      features: [
        'Bot detection and suspicious traffic screening on every click',
        'Custom IP rules and allow/block configurations',
        'Plain-language explanations for why each request was flagged',
        'Real-time click analytics and request insights',
        'SaaS subscription model with a free beta tier',
      ],
      liveUrl: 'https://vericlick.site',
      imageUrl: ASSETS.vericlickScreenshot,
      caseStudyDesktopImageUrl: ASSETS.showcaseVericlickDesktop,
      caseStudyMobileImageUrl: ASSETS.showcaseVericlickMobile,
      hasLive: true,
      projectType: 'SaaS',
      clientBenefit:
        'The product was designed to screen suspicious clicks automatically and explain every allow/block decision in plain language.',
    },
  ],
  services: [
    {
      title: 'Business Websites',
      slug: 'business-websites',
      description:
        'Business websites for service brands, teams, and companies that need a credible online presence with clear messaging and enquiry paths.',
      features: [
        'Mobile-first interface design with a polished brand feel',
        'Clear page structure for services, proof, and enquiries',
        'Simple content editing with Django CMS or headless options',
        'Technical SEO, metadata, and performance foundations',
        'Lead capture and contact workflows',
        'Launch support with optional care after handoff',
      ],
      popular: false,
      recommendedPackage: 'Landing Page / Corporate Website',
    },
    {
      title: 'E-commerce Stores',
      slug: 'e-commerce-stores',
      description:
        'Commerce stores built around fast browsing, confident product decisions, reliable checkout, and admin workflows your team can manage.',
      features: [
        'Product catalogs with search, filtering, and categories',
        'Fast, secure cart and checkout flows tuned for mobile',
        'Payment integrations (Paystack / Flutterwave / Stripe)',
        'Order, inventory, and customer management',
        'Analytics setup for tracking sales and drop-off points',
        'Launch support, testing, and basic fraud protections',
      ],
      popular: true,
      recommendedPackage: 'Small e-commerce / Medium e-commerce',
    },
    {
      title: 'Custom Web Apps',
      slug: 'custom-web-apps',
      description:
        'Custom dashboards, portals, booking tools, marketplaces, and workflow systems designed to remove manual bottlenecks from your business.',
      features: [
        'Custom workflows mapped around how your team operates',
        'User accounts, roles and secure access',
        'APIs and integrations (payments, shipping, CRM)',
        'Reports, dashboards and admin tools',
        'Performance-minded architecture that can grow with usage',
        'Progressive web app (PWA) options where they fit',
        'Transparent milestones, documentation, and ongoing support',
      ],
      popular: false,
      recommendedPackage: 'Custom / Enterprise scope',
    },
    {
      title: 'SaaS Platforms',
      slug: 'saas-platforms',
      description:
        'Product engineering for subscription software, from the first usable release to billing, accounts, dashboards, and operational tooling.',
      features: [
        'Product scoping and a focused first release',
        'Authentication, roles, and subscription-ready account models',
        'Billing and payment provider integration',
        'Customer dashboards, admin tools, and usage reporting',
        'API design and third-party integrations',
        'Deployment, monitoring, and iteration support',
      ],
      popular: false,
      recommendedPackage: 'Custom / Enterprise scope',
    },
    {
      title: 'UI/UX Design',
      slug: 'ui-ux-design',
      description:
        'Interface and experience design for websites and web apps, focused on readable layouts, clear navigation, and decisions that support the business goal.',
      features: [
        'Page structure and user-journey mapping',
        'Wireframes and high-fidelity interface design',
        'Responsive layouts for mobile, tablet, and desktop',
        'Design-system foundations for consistent components',
        'Accessibility and readability checks',
        'Design handoff that developers can implement directly',
      ],
      popular: false,
      recommendedPackage: 'Corporate / Custom scope',
    },
  ],
  servicesInfo: {
    howItWorks: [
      'Discovery - We clarify the business goal, audience, offer, and what success should look like after launch.',
      'Proposal - You get a clear scope, timeline, deliverables, and budget before build work starts.',
      'Build - We design and develop in visible milestones so feedback happens before anything drifts.',
      'Launch - We handle deployment, DNS support, testing, analytics, and initial monitoring.',
      'Support - After launch, we keep the system stable with maintenance, improvements, and practical handoff.',
    ],
    faq: [
      {
        q: 'How long does a project take?',
        a: 'Small business sites can take 3-7 days. Commerce stores often take 7-14 days. Custom platforms depend on scope, but we give you a clear timeline before work begins.',
      },
      {
        q: 'How much will it cost?',
        a: 'The pricing page gives starting ranges. After discovery, we provide a fixed quote or a clear phased budget so you know what is included before we start.',
      },
      {
        q: 'Do you offer ongoing support?',
        a: 'Yes. We offer maintenance for updates, backups, security checks, small improvements, and post-launch support when your team needs help up to 2 weeks after launch.',
      },
    ],
  },
  pricing: [
    {
      id: 'landing-page',
      name: 'Landing Page',
      price: '₦150,000+',
      desc: 'For campaigns, clinics, product launches, and focused offers that need a fast single-page site built to drive enquiries or bookings.',
      includes: [
        'Single-page layout structured around one clear offer and call to action',
        'Mobile-first design with fast asset loading and clean typography',
        'WhatsApp, form, or booking link integration for direct enquiries',
        'Technical SEO, metadata, analytics setup & 2 weeks post-launch support',
      ],
    },
    {
      id: 'corporate',
      name: 'Corporate / Business Website',
      price: '₦250,000+',
      desc: 'For service businesses, professionals, and teams that need a credible website with clear messaging, proof, and enquiry paths.',
      includes: [
        '5–10 content pages (About, Services, Team, Blog, Contact)',
        'Fast frontend with optional content editing',
        'Structured service, proof, blog, and contact sections',
        'Lead capture and enquiry workflows',
        'Analytics setup, accessibility checks & 1 month support',
      ],
    },
    {
      id: 'small-ecom',
      name: 'Small e-commerce',
      price: '₦400,000+',
      desc: 'For small stores that need polished product pages, reliable checkout, and a backend that keeps orders manageable.',
      includes: [
        'Product catalog, product pages, search and category browsing',
        'Cart, checkout and order confirmation flows',
        'Payment gateway integration (Paystack / Flutterwave / Stripe)',
        'Reliable backend with secure data storage',
        'Admin order/product management, basic reporting & 3 months support',
      ],
      popular: true,
    },
    {
      id: 'medium-ecom',
      name: 'Medium e-commerce',
      price: '₦600,000+',
      desc: 'For growing stores that need accounts, inventory, discounts, better reporting, and room to scale.',
      includes: [
        'Everything in Small e-commerce',
        'User accounts, order history and customer dashboards',
        'Inventory management, discounts & coupon systems',
        'Email/SMS notifications and sales tracking',
        'Performance tuning, test environment & 4 months support',
      ],
    },
    {
      id: 'premium-ecom',
      name: 'Premium e-commerce / Enterprise',
      price: '₦1,200,000+',
      desc: 'For serious commerce operations that need custom workflows, integrations, automation, and scaling support.',
      includes: [
        'Custom backend setup and React storefront',
        'Database setup, caching, and background processing',
        'Third-party integrations (ERP/CRM, logistics, payment providers)',
        'Reliable deployment, monitoring, documentation & 6 months support',
      ],
    },
  ],
  pricingFaqs: [
    {
      q: 'What does each package include?',
      a: 'Each package includes planning, design, build, testing, and launch support. Larger projects add deeper workflows, integrations, and longer support windows.',
    },
    {
      q: 'Which payment gateways do you support?',
      a: 'We commonly support Paystack, Flutterwave, and Stripe. We will recommend the best option based on your customers, location, and checkout needs.',
    },
    {
      q: 'How is inventory managed?',
      a: 'For online stores, we provide a simple admin area for products, stock, orders, and basic reporting so daily management stays practical.',
    },
    {
      q: 'What support do I get after launch?',
      a: 'Every package includes post-launch support. If you need extended maintenance, we provide monthly support plans and on-demand updates.',
    },
  ],
};
