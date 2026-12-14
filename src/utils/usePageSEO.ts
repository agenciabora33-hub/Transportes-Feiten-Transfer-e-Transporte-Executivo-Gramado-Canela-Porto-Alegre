import { useEffect } from 'react';
import { RouteSEOConfig, getRouteSEO } from '../seo/routeMetadata';

function setMetaContent(selector: string, content: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

export function usePageSEO(config?: RouteSEOConfig) {
  useEffect(() => {
    const resolved = config || getRouteSEO(window.location.pathname);

    document.title = resolved.title;
    setMetaContent('meta[name="description"]', resolved.description);
    setMetaContent('meta[name="robots"]', resolved.robots);
    setMetaContent('meta[name="Bingbot"]', resolved.robots);
    setMetaContent('meta[property="og:type"]', resolved.ogType);
    setMetaContent('meta[property="og:title"]', resolved.title);
    setMetaContent('meta[property="og:description"]', resolved.description);
    setMetaContent('meta[property="og:url"]', resolved.canonicalUrl || window.location.href);
    setMetaContent('meta[itemprop="name"]', resolved.title);
    setMetaContent('meta[itemprop="description"]', resolved.description);
    setMetaContent('meta[name="twitter:title"]', resolved.title);
    setMetaContent('meta[name="twitter:description"]', resolved.description);

    const existingCanonical = document.querySelector('link[rel="canonical"]');
    if (resolved.canonicalUrl) {
      if (existingCanonical) {
        existingCanonical.setAttribute('href', resolved.canonicalUrl);
      } else {
        const link = document.createElement('link');
        link.rel = 'canonical';
        link.href = resolved.canonicalUrl;
        document.head.appendChild(link);
      }
    } else if (existingCanonical) {
      existingCanonical.remove();
    }

    const legacyScript = document.getElementById('dynamic-page-schema');
    if (legacyScript) {
      legacyScript.remove();
    }
    const existingScript = document.getElementById('page-schema');
    if (existingScript) {
      existingScript.remove();
    }

    if (resolved.jsonLd) {
      const script = document.createElement('script');
      script.id = 'page-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(resolved.jsonLd);
      document.head.appendChild(script);
    }
  }, [config]);
}
