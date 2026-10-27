import { ASSETS } from "@/lib/assets";
import { Github, Linkedin, Twitter } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/siteConfig";

const social = {
  github: SITE.sameAs[0],
  x: SITE.sameAs[1],
  linkedin: SITE.sameAs[2],
  tiktok: SITE.sameAs[3],
};

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-10 border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <img src={ASSETS.logoNav} alt="DonLabs logo" className="h-10 w-10 rounded-lg object-cover" width={40} height={40} />
              <div className="font-brand text-lg font-bold text-foreground">DonLabs</div>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Websites, online stores, and custom web applications for businesses that need a credible, practical online presence.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-border bg-card p-2.5 text-muted-foreground transition-all hover:border-primary/50 hover:text-primary"
                aria-label="DonLabs on GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-border bg-card p-2.5 text-muted-foreground transition-all hover:border-primary/50 hover:text-primary"
                aria-label="Samuel Olaonipekun on LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={social.x}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-border bg-card p-2.5 text-muted-foreground transition-all hover:border-primary/50 hover:text-primary"
                aria-label="DonLabs on X"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-base font-semibold text-foreground">Navigation</h3>
            <nav className="flex flex-col gap-2.5" aria-label="Footer navigation">
              <Link to="/services" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                Services
              </Link>
              <Link to="/projects" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                Projects
              </Link>
              <Link to="/pricing" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                Pricing
              </Link>
              <Link to="/about" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                About
              </Link>
              <Link to="/contact" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                Contact
              </Link>
            </nav>
          </div>

          <div>
            <h3 className="mb-4 text-base font-semibold text-foreground">Contact</h3>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                WhatsApp
              </a>
              <a
                href={`tel:${SITE.telephone}`}
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                {SITE.telephoneDisplay}
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="break-words text-muted-foreground transition-colors hover:text-primary"
              >
                {SITE.email}
              </a>
              <a
                href={social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                TikTok
              </a>
              <p className="text-muted-foreground">Remote, Nigeria</p>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-base font-semibold text-foreground">Start a project</h3>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
              Tell us what you are building and what is not working today. We will reply with a clear next step.
            </p>
            <Button asChild className="w-full">
              <Link to="/contact">Request a quote</Link>
            </Button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border py-6 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <p>© {currentYear} DonLabs. All rights reserved.</p>
          <p>Remote, Nigeria · Working with clients worldwide.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
