import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';

function ServiceIcon({ icon }) {
  switch (icon) {
    case 'land-measure':
      return (
        <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6" />
        </svg>
      );
    case 'house-plan':
      return (
        <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="3" width="18" height="18" rx="1" />
          <path d="M3 9h18M9 21V9" />
        </svg>
      );
    case 'map-search':
      return (
        <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.3-4.3" />
        </svg>
      );
    case 'village-map':
      return (
        <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 4h16v16H4z" />
          <path d="M4 10h16M10 4v16" />
        </svg>
      );
    case 'revenue-doc':
      return (
        <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M6 2h9l5 5v15H6z" />
          <path d="M15 2v5h5M9 13h6M9 17h6" />
        </svg>
      );
    case 'boundary-check':
      return (
        <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2v20M2 12h20" />
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
    case 'construction-guide':
      return (
        <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-5h6v5" />
        </svg>
      );
    default:
      return null;
  }
}

export default function ServicesPage({ content, lang }) {
  const pageContent = content.pages.services;
  const { contact } = content;

  const breadcrumbs = [
    { label: lang === 'mr' ? 'मुख्यपृष्ठ' : 'Home', url: `/${lang}/` },
    { label: lang === 'mr' ? 'सेवा' : 'Services' }
  ];

  const serviceSchema = {
    '@type': 'ItemList',
    name: pageContent.title,
    description: pageContent.subtitle,
    itemListElement: pageContent.items.map((item, index) => ({
      '@type': 'Service',
      position: index + 1,
      name: item.title,
      description: item.desc,
      provider: {
        '@type': 'LocalBusiness',
        name: content.brand.namePrimary,
        telephone: `+91${contact.phone}`
      }
    }))
  };

  return (
    <>
      <SEO
        seo={pageContent.seo}
        lang={lang}
        pagePath="services"
        structuredData={serviceSchema}
      />
      <Breadcrumbs items={breadcrumbs} />

      <section className="page-hero grid-bg">
        <div className="section-inner">
          <div className="section-head reveal">
            <div className="eyebrow">{pageContent.eyebrow}</div>
            <h1>{pageContent.title}</h1>
            <p className="lead">{pageContent.subtitle}</p>
          </div>
        </div>
      </section>

      <section className="services-full-section">
        <div className="section-inner">
          <div className="services-grid-detailed">
            {pageContent.items.map((item) => (
              <article key={item.num} className="service-detailed-card reveal">
                <div className="service-card-top">
                  <span className="service-num">{item.num}</span>
                  <ServiceIcon icon={item.icon} />
                </div>
                <h2>{item.title}</h2>
                <p className="service-desc">{item.desc}</p>
                {item.features && (
                  <ul className="service-feature-list">
                    {item.features.map((feat, idx) => (
                      <li key={idx}>✓ {feat}</li>
                    ))}
                  </ul>
                )}
                <div className="service-card-action">
                  <a
                    href={`https://wa.me/91${contact.phone}?text=${encodeURIComponent(
                      lang === 'mr'
                        ? `नमस्कार, मला ${item.title} सेवेबाबत चौकशी करायची आहे.`
                        : `Hello, I would like to inquire about ${item.title}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    {lang === 'mr' ? 'माहिती विचारा' : 'Inquire Now'}
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Direct CTA Box */}
          <div className="service-inquiry-box reveal">
            <div className="inquiry-content">
              <h3>{pageContent.inquiryCard.text}</h3>
              <p>
                {lang === 'mr'
                  ? 'आमचे तज्ज्ञ तुम्हाला जमिनीच्या मोजणी, नकाशा वाचन आणि योग्य बांधकामासाठी विनामूल्य प्राथमिक सल्ला देतील.'
                  : 'Our certified experts provide upfront guidance on property demarcation, map interpretation, and building guidelines.'}
              </p>
            </div>
            <a
              href={contact.directWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
            >
              {pageContent.inquiryCard.ctaText}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
