import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackPageView } from '@/lib/analytics';

/**
 * ScrollToTop resets scroll on navigation and records a page view only after
 * analytics consent has been granted. The timeout lets each page's SEO effect
 * update `document.title` before the page view is sent.
 */
const ScrollToTop = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    const timeout = window.setTimeout(() => {
      void trackPageView(`${pathname}${search}`);
    }, 0);

    return () => window.clearTimeout(timeout);
  }, [pathname, search]);

  return null;
};

export default ScrollToTop;
