import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';

function isAnalyticsEnabled() {
  return import.meta.env.PROD || window.location.hostname === 'vicohhotel.com' || window.location.hostname === 'www.vicohhotel.com';
}

function initializeAnalytics() {
  if (typeof window === 'undefined' || !isAnalyticsEnabled()) return false;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments);
  };

  if (!document.querySelector('script[data-vicoh-ga="true"]')) {
    const script = document.createElement('script');
    script.async = true;
    script.dataset.vicohGa = 'true';
    script.src = `https://www.googletagmanager.com/gtag/js?id=${siteConfig.analyticsId}`;
    document.head.appendChild(script);
  }

  if (!window.__vicohGaConfigured) {
    window.gtag('js', new Date());
    window.gtag('config', siteConfig.analyticsId, { send_page_view: false });
    window.__vicohGaConfigured = true;
  }

  return true;
}

export default function RouteTracker() {
  const location = useLocation();

  useEffect(() => {
    if (!initializeAnalytics()) return undefined;

    const timeoutId = window.setTimeout(() => {
      try {
        if (typeof window.gtag !== 'function') return;
        window.gtag('event', 'page_view', {
          page_path: `${location.pathname}${location.search}`,
          page_location: window.location.href,
          page_title: document.title,
        });
      } catch {
        // Analytics must never interfere with navigation or rendering.
      }
    }, 50);

    return () => window.clearTimeout(timeoutId);
  }, [location.pathname, location.search]);

  return null;
}
