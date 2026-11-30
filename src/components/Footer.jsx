import React from 'react';

export default function Footer({ content }) {
  const { brand, contact, footer } = content;

  return (
    <footer>
      <div className="footer-inner">
        <div>
          <strong>{brand.namePrimary}</strong>
          {footer.text}
        </div>
        <div className="mono">📞 {contact.phoneDisplay}</div>
      </div>
    </footer>
  );
}
