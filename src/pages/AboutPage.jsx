import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';
import { SITE_METADATA } from '../data/content';

export default function AboutPage({ content, lang }) {
  const pageContent = content.pages.about;
  const { contact } = content;

  const breadcrumbs = [
    { label: lang === 'mr' ? 'मुख्यपृष्ठ' : 'Home', url: `/${lang}/` },
    { label: lang === 'mr' ? 'आमच्याबद्दल' : 'About Us' }
  ];

  const aboutSchema = {
    '@type': 'AboutPage',
    name: pageContent.title,
    description: pageContent.lead,
    mainEntity: {
      '@type': 'LocalBusiness',
      name: content.brand.namePrimary,
      telephone: `+91${contact.phone}`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: SITE_METADATA.cityEnglish,
        addressRegion: 'Maharashtra',
        addressCountry: 'IN'
      },
      areaServed: SITE_METADATA.serviceAreas
    }
  };

  return (
    <>
      <SEO
        seo={pageContent.seo}
        lang={lang}
        pagePath="about"
        structuredData={aboutSchema}
      />
      <Breadcrumbs items={breadcrumbs} />

      <section className="page-hero grid-bg">
        <div className="section-inner">
          <div className="section-head reveal">
            <div className="eyebrow">{pageContent.eyebrow}</div>
            <h1>{pageContent.title}</h1>
            <p className="lead">{pageContent.lead}</p>
          </div>
        </div>
      </section>

      <section className="about-details-section">
        <div className="section-inner">
          <div className="about-story-grid">
            <div className="about-story-content reveal">
              {pageContent.story.map((paragraph, index) => (
                <p key={index} className="story-p">
                  {paragraph}
                </p>
              ))}

              <div className="hero-ctas" style={{ marginTop: '32px' }}>
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-lg"
                >
                  {lang === 'mr' ? '🟢 थेट बोला WhatsApp वर' : '🟢 Chat with Us'}
                </a>
                <a href={`tel:${contact.phone}`} className="btn btn-outline btn-lg">
                  📞 {contact.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="about-stats-card reveal">
              <div className="stat-item">
                <div className="stat-number">१००%</div>
                <div className="stat-label">
                  {lang === 'mr' ? 'अचूक भूमापन पद्धत' : 'Survey Precision'}
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-number">५००+</div>
                <div className="stat-label">
                  {lang === 'mr' ? 'समाधानी शेतकरी व ग्राहक' : 'Satisfied Clients'}
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-number">२D/३D</div>
                <div className="stat-label">
                  {lang === 'mr' ? 'वास्तुसम्मत नकाशे' : 'Vastu-Compliant Blueprints'}
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-number">२४×७</div>
                <div className="stat-label">
                  {lang === 'mr' ? 'WhatsApp मार्गदर्शन' : 'WhatsApp Support'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="band-alt">
        <div className="section-inner">
          <div className="section-head reveal">
            <div className="eyebrow">{lang === 'mr' ? 'आमची मूल्ये' : 'Our Values'}</div>
            <h2>{pageContent.pillarsTitle}</h2>
          </div>
          <div className="pillars">
            {pageContent.pillars.map((pillar, index) => (
              <div key={index} className="pillar reveal">
                <div className="pillar-word">{pillar.word}</div>
                <p>{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
