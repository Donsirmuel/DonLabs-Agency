import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { getStoredConsent, setStoredConsent, type ConsentChoice } from '@/lib/consent';
import { setAnalyticsConsent, trackPageView } from '@/lib/analytics';

/**
 * First-party consent banner for GA4.
 *
 * Analytics storage is denied by default and no Google Analytics script is
 * loaded until the visitor accepts. Declining keeps analytics off; the choice
 * is stored locally so the banner does not reappear on every visit.
 */
const ConsentBanner = () => {
  const [choice, setChoice] = useState<ConsentChoice | null>(() => getStoredConsent());

  if (choice) return null;

  const decide = async (next: ConsentChoice) => {
    setStoredConsent(next);
    setChoice(next);

    if (next === 'granted') {
      await setAnalyticsConsent(true);
      await trackPageView(`${window.location.pathname}${window.location.search}`);
      return;
    }

    await setAnalyticsConsent(false);
  };

  return (
    <div
      role="region"
      aria-label="Analytics consent"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-border bg-background/95 px-4 py-4 shadow-lg backdrop-blur"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
          DonLabs uses Google Analytics to understand which pages are useful. Analytics is
          off unless you accept. Advertising and profile tracking are disabled.
        </p>
        <div className="flex shrink-0 gap-2">
          <Button variant="outline" size="sm" onClick={() => void decide('denied')}>
            Decline
          </Button>
          <Button variant="hero" size="sm" onClick={() => void decide('granted')}>
            Accept analytics
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConsentBanner;
