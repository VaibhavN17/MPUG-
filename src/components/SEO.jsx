import React, { useEffect } from 'react';
import { SITE_METADATA } from '../data/content';

export default function SEO({ seo, lang, pagePath, structuredData }) {
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = seo.title;

    const cleanPath = pagePath ? `${pagePath}/` : '';
    const canonicalUrl = `${SITE_METADATA.domain}/${lang}/${cleanPath}`;
    const setMeta = (attribute, key, content) => {
      let meta = document.querySelector(`meta[${attribute}="${key}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, key);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    setMeta('name', 'description', seo.description);
    setMeta('name', 'keywords', seo.keywords);
    setMeta('property', 'og:title', seo.title);
    setMeta('property', 'og:description', seo.description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:site_name', lang === 'mr' ? 'मोरे पाटील उद्योग समूह' : 'More Patil Udyog Samuh');
    setMeta('name', 'twitter:title', seo.title);
    setMeta('name', 'twitter:description', seo.description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    // Alternate hreflang tags
    const updateHreflang = (targetLang, href) => {
      let link = document.querySelector(`link[rel="alternate"][hreflang="${targetLang}"]`);
      if (!link) {
        link = document.createElement('link');
        link.rel = 'alternate';
        link.hreflang = targetLang;
        document.head.appendChild(link);
      }
      link.href = href;
    };

    updateHreflang('mr', `${SITE_METADATA.domain}/mr/${cleanPath}`);
    updateHreflang('en', `${SITE_METADATA.domain}/en/${cleanPath}`);
    updateHreflang('x-default', `${SITE_METADATA.domain}/mr/${cleanPath}`);

    // Inject Structured Data (Schema.org JSON-LD)
    let scriptTag = document.getElementById('jsonld-structured-data');
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'jsonld-structured-data';
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }

    const defaultSchema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'LocalBusiness',
          '@id': `${SITE_METADATA.domain}/#organization`,
          name: lang === 'mr' ? 'मोरे पाटील उद्योग समूह (MPUG)' : 'More Patil Udyog Samuh (MPUG)',
          url: `${SITE_METADATA.domain}/${lang}/`,
          telephone: `+91${SITE_METADATA.phone}`,
          priceRange: '₹₹',
          address: {
            '@type': 'PostalAddress',
            addressLocality: SITE_METADATA.cityEnglish,
            addressRegion: 'Maharashtra',
            addressCountry: 'IN'
          },
          areaServed: SITE_METADATA.serviceAreas,
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
              opens: '09:00',
              closes: '19:00'
            }
          ]
        },
        ...(structuredData ? [structuredData] : [])
      ]
    };

    scriptTag.text = JSON.stringify(defaultSchema);
  }, [seo, lang, pagePath, structuredData]);

  return null;
}
