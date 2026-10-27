import { Button } from "@/components/ui/button";
import { ArrowRight, Gauge, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import Section from "@/components/Section";
import { ASSETS } from "@/lib/assets";
import { motion } from "framer-motion";
import { StaggerItem, StaggerReveal, spring } from "@/components/motion";
import { useContent } from "@/lib/ContentProvider";
import { STATIC_PAGES } from "@/lib/seo";

const serviceMedia: Record<string, { image: string; alt: string }> = {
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
    alt: 'VeriClick SaaS link-security interface preview',
  },
  'ui-ux-design': {
    image: ASSETS.showcaseShobsDesktop,
    alt: 'Shobs graphic design portfolio design preview',
  },
};

const specialistCards = [
  {
    title: "Speed & Clarity Review",
    description: "We review your current site and show what is slowing people down, visually and technically.",
    icon: <Zap className="h-5 w-5" />,
  },
  {
    title: "Search Foundation",
    description: "We set up the basics that help customers find, understand, and trust your business online.",
    icon: <Gauge className="h-5 w-5" />,
  },
  {
    title: "Safe Launch Setup",
    description: "Practical checks for forms, payments, access, backups, and the important details people rarely see.",
    icon: <ShieldCheck className="h-5 w-5" />,
  },
];

const Services = () => {
  const { content } = useContent();
  const meta = STATIC_PAGES.services;

  return (
    <Section as="section" className="section-band-dark relative overflow-hidden border-y border-border px-4 py-16 sm:py-20" id="services" aria-labelledby="services-heading">
      <motion.div
        animate={{ opacity: [0.06, 0.18, 0.06] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/25 to-transparent"
        aria-hidden
      />
      <motion.div
        animate={{ opacity: [0.04, 0.14, 0.04] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent"
        aria-hidden
      />
      <div className="mx-auto max-w-6xl">
        <header className="mb-14 max-w-4xl">
          <div className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            What We Offer
          </div>
          <h1 id="services-heading" className="mb-6 text-4xl font-black uppercase leading-[0.98] text-foreground sm:text-5xl md:text-6xl">
            {meta.h1}
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {meta.intro}
          </p>
        </header>

        <StaggerReveal className="space-y-6">
          {content.services.map((service, index) => {
            const media = serviceMedia[service.slug];
            const imageFirst = index % 2 === 1;

            return (
              <StaggerItem key={service.slug}>
                <motion.article
                  id={service.slug}
                  whileHover={{ y: -4 }}
                  transition={spring}
                  className="scroll-mt-28 overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/35"
                >
                  <div className="grid lg:grid-cols-2">
                    <div className={`p-8 ${imageFirst ? 'order-2 lg:order-1' : ''}`}>
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <h2 className="text-3xl font-semibold text-foreground">{service.title}</h2>
                        {service.popular && (
                          <span className="rounded-md border border-primary/35 bg-primary/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">
                            Popular
                          </span>
                        )}
                      </div>
                      <p className="mb-6 text-muted-foreground">{service.description}</p>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {service.features.map((feature) => (
                          <div key={feature} className="rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground/80">
                            {feature}
                          </div>
                        ))}
                      </div>
                      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                        <Button asChild variant="hero">
                          <Link to="/contact">
                            Discuss this service
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button
                          asChild
                          variant="outline"
                          className="border-border bg-background text-foreground hover:bg-foreground/5"
                        >
                          <Link to="/projects">See related projects</Link>
                        </Button>
                      </div>
                    </div>

                    <div className={`border-border bg-background p-3 ${imageFirst ? 'order-1 border-b lg:order-2 lg:border-b-0 lg:border-l' : 'border-t lg:border-l lg:border-t-0'}`}>
                      {media ? (
                        <img
                          src={media.image}
                          alt={media.alt}
                          className="h-full min-h-[300px] w-full rounded-xl object-cover object-left"
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div className="flex min-h-[300px] items-center justify-center rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground">
                          Project preview coming soon.
                        </div>
                      )}
                    </div>
                  </div>
                </motion.article>
              </StaggerItem>
            );
          })}
        </StaggerReveal>

        <section className="mt-14 grid gap-5 md:grid-cols-3">
          {specialistCards.map((card) => (
            <motion.article key={card.title} whileHover={{ y: -5 }} transition={spring} className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/35">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary">
                {card.icon}
              </div>
              <h3 className="mb-2 text-2xl font-semibold text-foreground">{card.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{card.description}</p>
            </motion.article>
          ))}
        </section>

        <section className="relative mt-16 overflow-hidden rounded-2xl border border-border bg-card px-6 py-12 text-center sm:px-10">
          <div className="animate-soft-pulse pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent" aria-hidden />
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">Let&apos;s Shape the Right Build</h2>
          <p className="mx-auto mb-8 max-w-2xl text-muted-foreground">
            Tell us what you are trying to improve. We will recommend the simplest service or phased plan that fits.
          </p>
          <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button asChild variant="hero" size="lg">
              <Link to="/contact">Book a Strategy Session</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-border bg-background text-foreground hover:bg-foreground/5"
            >
              <Link to="/projects">View Our Work</Link>
            </Button>
          </div>
        </section>
      </div>
    </Section>
  );
};

export default Services;
