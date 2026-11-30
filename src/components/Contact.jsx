import React from 'react';

export default function Contact({ content }) {
  const { contact } = content;
  const pageContent = content.pages.contact;
  const { brand } = content;

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent(
    contact.directWhatsappUrl
  )}&color=24392E&bgcolor=F4EEDF`;

  return (
    <section id="contact" className="grid-bg">
      <div className="section-inner">
        <div className="section-head reveal">
          <div className="eyebrow">{pageContent.eyebrow}</div>
          <h2>{pageContent.title}</h2>
        </div>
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
                width="120"
                height="120"
                alt="WhatsApp QR Code"
              />
              <div className="qr-cap">{pageContent.whatsappCard.qrCaption}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
