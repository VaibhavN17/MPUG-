import React, { useEffect } from 'react';
import { SITE_METADATA } from '../data/content';

export default function SEO({ seo, lang, pagePath, structuredData }) {
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = seo.title;

    // Update meta description
    let descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', seo.description);
    }

    // Update meta keywords
    let kwMeta = document.querySelector('meta[name="keywords"]');
    if (!kwMeta) {
      kwMeta = document.createElement('meta');
      kwMeta.name = 'keywords';
      document.head.appendChild(kwMeta);
    }
    kwMeta.setAttribute('content', seo.keywords);

    // Canonical link
    const cleanPath = pagePath ? `${pagePath}/` : '';
    const canonicalUrl = `${SITE_METADATA.domain}/${lang}/${cleanPath}`;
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
          image: `${SITE_METADATA.domain}/assets/og-image.jpg`,
          priceRange: '₹₹',
          address: {
            '@type': 'PostalAddress',
            addressLocality: lang === 'mr' ? 'छत्रपती संभाजीनगर' : 'Chhatrapati Sambhajinagar',
            addressRegion: 'Maharashtra',
            addressCountry: 'IN',
            postalCode: '431001'
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: 19.8762,
            longitude: 75.3433
          },
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
              opens: '09:00',
              closes: '19:00'
            }
          ]
        },
        structuredData || {}
      ]
    };

    scriptTag.text = JSON.stringify(defaultSchema);
  }, [seo, lang, pagePath, structuredData]);

  return null;
}
