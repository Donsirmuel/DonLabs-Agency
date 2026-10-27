import { Link } from "react-router-dom";
import { useContent } from "@/lib/ContentProvider";
import { StaggerReveal, StaggerItem } from "@/components/motion";

type FaqItem = {
  q: string;
  a: string;
};

const FAQ = () => {
  const { content } = useContent();
  const faq = (content.servicesInfo?.faq ?? []) as FaqItem[];

  return (
    <section className="section-band-card relative overflow-hidden border-y border-border px-4 py-24" aria-labelledby="faq-heading">
      <div className="animate-soft-pulse pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/25 to-transparent" aria-hidden />
      <div className="animate-soft-pulse pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" aria-hidden />
      <div className="mx-auto max-w-4xl">
        <div className="mb-12">
          <div className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-foreground/70">
            <span className="h-px w-8 bg-foreground/60" aria-hidden />
            FAQ
          </div>
          <h2 id="faq-heading" className="mb-4 text-4xl font-bold text-foreground md:text-5xl">Frequently Asked Questions</h2>
          <p className="max-w-2xl text-muted-foreground">
            Clear answers on delivery, ownership, and support. For starting prices, see{' '}
            <Link to="/pricing" className="font-semibold text-primary underline-offset-4 hover:underline">
              pricing
            </Link>
            .
          </p>
        </div>

        <StaggerReveal className="space-y-4">
          {faq.map((qa) => (
            <StaggerItem key={qa.q}>
              <details className="group rounded-xl border border-border bg-background p-5 transition-colors hover:border-foreground/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-foreground sm:text-lg [&::-webkit-details-marker]:hidden">
                  <span>{qa.q}</span>
                  <span className="text-xl leading-none text-foreground transition-transform group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <div className="mt-4 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {qa.a}
                </div>
              </details>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
};

export default FAQ;
