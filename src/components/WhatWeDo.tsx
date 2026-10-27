import { ArrowRight, Braces, LayoutTemplate, Orbit } from "lucide-react";
import { Link } from "react-router-dom";
import { StaggerReveal, StaggerItem, spring } from "@/components/motion";
import { motion, useReducedMotion } from "framer-motion";
import { ASSETS } from "@/lib/assets";
import { useContent } from "@/lib/ContentProvider";

const mediaBySlug: Record<string, { image: string; alt: string }> = {
  'business-websites': {
    image: ASSETS.businessWebsite,
    alt: 'Business website project preview',
  },
  'e-commerce-stores': {
    image: ASSETS.glitglam,
    alt: 'Glitglam e-commerce storefront preview',
  },
  'custom-web-apps': {
    image: ASSETS.showcaseNearHomeDesktop,
    alt: 'Near Home booking website preview',
  },
  'saas-platforms': {
    image: ASSETS.showcaseVericlickDesktop,
    alt: 'VeriClick SaaS interface preview',
  },
  'ui-ux-design': {
    image: ASSETS.showcaseShobsDesktop,
    alt: 'Shobs portfolio design preview',
  },
};

const iconByIndex = [
  <LayoutTemplate key="layout" className="h-5 w-5" />,
  <Braces key="braces" className="h-5 w-5" />,
  <LayoutTemplate key="layout-2" className="h-5 w-5" />,
  <Orbit key="orbit" className="h-5 w-5" />,
  <Orbit key="orbit-2" className="h-5 w-5" />,
];

const WhatWeDo = () => {
  const { content } = useContent();
  const prefersReduced = useReducedMotion() ?? false;

  const items = content.services.map((service, index) => {
    const media = mediaBySlug[service.slug];
    return {
      title: service.title,
      desc: service.description,
      bullets: service.features.slice(0, 3),
      icon: iconByIndex[index],
      span: index < 2 ? 'md:col-span-2 md:row-span-1' : '',
      image: media?.image ?? null,
      imgAlt: media?.alt ?? '',
      href: `/services#${service.slug}`,
    };
  });

  return (
    <section className="section-band-card relative overflow-hidden border-y border-border px-4 py-24" aria-labelledby="what-we-do">
      <motion.div
        animate={prefersReduced ? {} : { opacity: [0.06, 0.18, 0.06] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/30 to-transparent"
        aria-hidden
      />
      <motion.div
        animate={prefersReduced ? {} : { opacity: [0.04, 0.14, 0.04] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent"
        aria-hidden
      />
      <div className="pointer-events-none absolute right-10 top-6 hidden text-[120px] font-black uppercase tracking-tight text-foreground/[0.04] lg:block">
        Services
      </div>
      <div className="relative mx-auto max-w-6xl">
        <div className="mb-14 flex items-end justify-between gap-6">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-foreground/70">
              <span className="h-px w-8 bg-foreground/60" aria-hidden />
              What we build
            </div>
            <h2 id="what-we-do" className="mb-3 text-4xl font-bold text-foreground md:text-5xl">Capabilities</h2>
            <p className="max-w-3xl text-lg text-foreground/65">
              Websites, commerce systems, and custom platforms scoped around how the business actually works.
            </p>
          </div>
        </div>

        <StaggerReveal className="grid gap-5 md:grid-cols-2" margin="-40px">
          {items.map((it, i) => (
            <StaggerItem key={it.title} className={it.span}>
              <motion.div
                whileHover={prefersReduced ? {} : { y: -6 }}
                transition={spring}
                whileTap={prefersReduced ? {} : { scale: 0.99 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background p-6 transition-colors duration-300 hover:border-primary/40 hover:shadow-hover"
              >
                {!prefersReduced && (
                  <motion.span
                    initial={{ x: "-110%" }}
                    whileInView={{ x: "110%" }}
                    viewport={{ once: false, margin: "-20%" }}
                    transition={{ duration: 1.2, delay: i * 0.12, repeat: Infinity, repeatDelay: 5.5, ease: "easeInOut" }}
                    className="pointer-events-none absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-primary/60 to-transparent"
                    aria-hidden
                  />
                )}
                {it.image ? (
                  <div className="mb-6 -mx-2 overflow-hidden rounded-lg border border-border bg-card">
                    <div className="relative mx-auto w-full max-w-[420px]">
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" aria-hidden />
                      <img
                        src={it.image}
                        alt={it.imgAlt}
                        loading="lazy"
                        decoding="async"
                        className="block max-h-72 w-full object-contain object-top transition-all duration-500 group-hover:-translate-y-1 group-hover:opacity-95 group-hover:grayscale-0 sm:max-h-80"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-foreground/25 bg-foreground/[0.06] text-foreground transition-colors duration-300 group-hover:border-primary/40 group-hover:text-primary">
                    {it.icon}
                  </div>
                )}
                <h3 className="mb-3 text-xl font-semibold text-foreground">{it.title}</h3>
                <p className="mb-5 text-sm leading-relaxed text-foreground/65">{it.desc}</p>
                <ul className="mt-auto space-y-2 text-sm text-foreground/80">
                  {it.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-foreground transition-colors duration-300 group-hover:bg-primary" />
                      {bullet}
                    </li>
                  ))}
                </ul>
                <Link
                  to={it.href}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                >
                  Explore {it.title}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
};

export default WhatWeDo;
