import React from 'react';
import { Link } from 'react-router-dom';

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

export default function Services({ content, isPreview = false, lang = 'mr' }) {
  const { services } = content.pages;
  const { contact } = content;

  return (
    <section id="services">
      <div className="section-inner">
        <div className="section-head reveal">
          <div className="eyebrow">{services.eyebrow}</div>
          <h2>{services.title}</h2>
          <p>{services.subtitle}</p>
        </div>

        <div className="services-grid">
          {services.items.map((item) => (
            <div key={item.num} className="service-card reveal">
              <div className="service-num">{item.num}</div>
              <ServiceIcon icon={item.icon} />
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}

          <div
            className="service-card reveal"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'flex-start',
              background: 'var(--land-green)'
            }}
          >
            <p style={{ color: 'rgba(244,238,223,0.85)', fontSize: '0.95rem', marginBottom: '16px' }}>
              {services.inquiryCard.text}
            </p>
            {isPreview ? (
              <Link to={`/${lang}/services/`} className="btn btn-whatsapp">
                {lang === 'mr' ? 'सर्व सेवा सविस्तर पहा →' : 'View All Services →'}
              </Link>
            ) : (
              <a
                href={contact.directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                {services.inquiryCard.ctaText}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
