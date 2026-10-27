import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import SEO from "@/components/SEO";
import { STATIC_PAGES } from "@/lib/seo";

const NotFound = () => {
  const location = useLocation();
  const meta = STATIC_PAGES.notFound;

  useEffect(() => {
    console.warn("404: attempted route does not exist:", location.pathname);
  }, [location.pathname]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 pt-20">
      <SEO {...meta} canonical={null} structuredData={null} />
      <div className="max-w-xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-primary">404</p>
        <h1 className="mb-4 text-4xl font-bold text-foreground sm:text-5xl">{meta.h1}</h1>
        <p className="mb-8 text-base leading-relaxed text-muted-foreground">
          {meta.intro}
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <Link
            to="/"
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            Return home
          </Link>
          <Link
            to="/services"
            className="rounded-md border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary/40"
          >
            Services
          </Link>
          <Link
            to="/projects"
            className="rounded-md border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary/40"
          >
            Projects
          </Link>
          <Link
            to="/contact"
            className="rounded-md border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary/40"
          >
            Contact
          </Link>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
