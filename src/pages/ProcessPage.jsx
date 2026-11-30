import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';

export default function ProcessPage({ content, lang }) {
  const pageContent = content.pages.process;
  const { contact } = content;

  const breadcrumbs = [
    { label: lang === 'mr' ? 'मुख्यपृष्ठ' : 'Home', url: `/${lang}/` },
    { label: lang === 'mr' ? 'कार्यपद्धती' : 'Process' }
  ];

  const processSchema = {
    '@type': 'HowTo',
    name: pageContent.title,
    description: pageContent.subtitle,
    step: pageContent.steps.map((st, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: st.title,
      text: st.desc
    }))
  };

  return (
    <>
      <SEO
        seo={pageContent.seo}
        lang={lang}
        pagePath="process"
        structuredData={processSchema}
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

      <section className="process-full-section">
        <div className="section-inner">
          <div className="process-timeline">
            {pageContent.steps.map((step) => (
              <div key={step.n} className="timeline-step reveal">
                <div className="timeline-badge">{step.n}</div>
                <div className="timeline-body">
                  <h2>{step.title}</h2>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="process-cta-banner reveal">
            <div>
              <h3>
                {lang === 'mr'
                  ? 'तुमची मोजणी किंवा घराचा प्लॅन आजच सुरू करा'
                  : 'Initiate Your Land Demarcation or House Plan Today'}
              </h3>
              <p>
                {lang === 'mr'
                  ? 'थेट संपर्क साधा, आम्ही कामाच्या प्रत्येक टप्प्यावर तुमच्यासोबत असू.'
                  : 'Speak with our surveyors today. We stand by you at every single milestone.'}
              </p>
            </div>
            <div className="banner-buttons">
              <a
                href={contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg"
              >
                {lang === 'mr' ? '🟢 WhatsApp वर संपर्क करा' : '🟢 Contact via WhatsApp'}
              </a>
              <a href={`tel:${contact.phone}`} className="btn btn-outline btn-lg">
                📞 {contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
