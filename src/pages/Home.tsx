import Hero from "@/components/Hero";
import SEO from "@/components/SEO";
import Process from "@/components/Process";
import ProjectEvidence from "@/components/ProjectEvidence";
import WhatWeDo from "@/components/WhatWeDo";
import WhyChooseUs from "@/components/WhyChooseUs";
import FAQ from "@/components/FAQ";
import { Button } from "@/components/ui/button";
import { SectionReveal } from "@/components/motion";
import { Link } from "react-router-dom";
import { useContent } from "@/lib/ContentProvider";
import { STATIC_PAGES, graphForRoute } from "@/lib/seo";

const Home = () => {
  const { content } = useContent();
  const meta = STATIC_PAGES.home;

  return (
    <main className="min-h-screen bg-background pt-20">
      <SEO {...meta} structuredData={graphForRoute(meta, content)} />
      <div id="home">
        <Hero />
      </div>
      <div>
        <WhatWeDo />
        <WhyChooseUs />
        <Process />
        <ProjectEvidence />
        <FAQ />
        <SectionReveal className="px-4 pb-24 pt-4">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-border bg-card px-6 py-16 text-center sm:px-10 md:py-20">
            <div className="animate-soft-pulse pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/25 to-transparent" aria-hidden />
            <div className="animate-soft-pulse pointer-events-none absolute inset-x-10 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent" aria-hidden />
            <div className="animate-soft-pulse pointer-events-none absolute inset-y-8 left-1/2 hidden w-px bg-gradient-to-b from-transparent via-foreground/15 to-transparent md:block" aria-hidden />
            <div className="relative">
              <div className="mb-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-foreground/70">
                <span className="h-px w-8 bg-foreground/60" aria-hidden />
                Get started
                <span className="h-px w-8 bg-foreground/60" aria-hidden />
              </div>
              <h2 className="mb-5 text-4xl font-black uppercase leading-[0.95] tracking-tight text-foreground md:text-6xl">
                Build the site your
                <br />
                <span className="headline-accent">business can run on</span>
              </h2>
              <p className="mx-auto mb-10 max-w-2xl text-base text-muted-foreground md:text-lg">
                Launch a web platform with clear structure, fast pages, and practical support after launch.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button asChild variant="hero" size="lg">
                  <Link to="/contact">Let&apos;s talk strategy</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-border bg-background text-foreground hover:bg-foreground/5"
                >
                  <Link to="/services">Explore services</Link>
                </Button>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </main>
  );
};

export default Home;
