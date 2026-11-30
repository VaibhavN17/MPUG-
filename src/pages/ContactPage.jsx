import React from 'react';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';

export default function ContactPage({ content, lang }) {
  const pageContent = content.pages.contact;
  const { brand, contact } = content;

  const breadcrumbs = [
    { label: lang === 'mr' ? 'मुख्यपृष्ठ' : 'Home', url: `/${lang}/` },
    { label: lang === 'mr' ? 'संपर्क' : 'Contact' }
  ];

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(
    contact.directWhatsappUrl
  )}&color=24392E&bgcolor=F4EEDF`;

  const contactSchema = {
    '@type': 'ContactPage',
    name: pageContent.title,
    description: pageContent.desc,
    mainEntity: {
      '@type': 'LocalBusiness',
      name: brand.namePrimary,
      telephone: `+91${contact.phone}`,
      url: `https://mpug.vercel.app/${lang}/contact/`
    }
  };

  return (
    <>
      <SEO
        seo={pageContent.seo}
        lang={lang}
        pagePath="contact"
        structuredData={contactSchema}
      />
      <Breadcrumbs items={breadcrumbs} />

      <section className="page-hero grid-bg">
        <div className="section-inner">
          <div className="section-head reveal">
            <div className="eyebrow">{pageContent.eyebrow}</div>
            <h1>{pageContent.title}</h1>
            <p className="lead">{pageContent.desc}</p>
          </div>
        </div>
      </section>

      <section className="contact-full-section">
        <div className="section-inner">
          <div className="contact-grid reveal">
            <div className="contact-info">
              <h2>{brand.namePrimary}</h2>
              <p>{pageContent.desc}</p>

              <div className="contact-line">
                <svg
                  className="ci-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <div>
                  <span className="ci-label">{contact.phoneLabel}</span>
                  <a className="ci-value" href={`tel:${contact.phone}`}>
                    {contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="contact-line">
                <svg
                  className="ci-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M17.5 3.5A9 9 0 1 0 21 12" />
                  <path d="M12 7v5l3 3" />
                </svg>
                <div>
                  <span className="ci-label">{contact.timingsLabel}</span>
                  <span className="ci-value">{contact.timings}</span>
                </div>
              </div>

              <div className="contact-line">
                <svg
                  className="ci-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <div>
                  <span className="ci-label">{contact.addressLabel}</span>
                  <span className="ci-value">{contact.address}</span>
                </div>
              </div>

              <div className="contact-features-box" style={{ marginTop: '24px' }}>
                <p>
                  <strong>{lang === 'mr' ? 'विशेष टीप:' : 'Special Note:'}</strong>{' '}
                  {lang === 'mr'
                    ? 'प्रत्यक्ष भेटीसाठी येण्यापूर्वी फोन किंवा WhatsApp वर पूर्वकल्पना दिल्यास मोजणी अधिकारी जागेवर उपलब्ध राहतील.'
                    : 'Prior intimation via Phone or WhatsApp is recommended so our field officers are available for consultation.'}
                </p>
              </div>
            </div>

            <div className="contact-cta">
              <h3>{pageContent.whatsappCard.title}</h3>
              <p>{pageContent.whatsappCard.desc}</p>
              <a
                href={contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg"
                style={{ width: 'fit-content' }}
              >
                {pageContent.whatsappCard.ctaText}
              </a>
              <div className="qr-box">
                <img
                  src={qrUrl}
                  width="140"
                  height="140"
                  alt="WhatsApp QR Code"
                />
                <div className="qr-cap">{pageContent.whatsappCard.qrCaption}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
