import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header({ content, lang }) {
  const { brand, contact, nav } = content;
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const getNavUrl = (path) => {
    return path ? `/${lang}/${path}/` : `/${lang}/`;
  };

  const isCurrentActive = (path) => {
    const target = getNavUrl(path);
    if (path === '') {
      return location.pathname === `/${lang}` || location.pathname === `/${lang}/`;
    }
    return location.pathname.startsWith(target) || location.pathname === `/${lang}/${path}`;
  };

  return (
    <header>
      <div className="nav-wrap">
        <Link to={`/${lang}/`} className="brandmark">
          <div className="logo-box">
            <span>{brand.shortName}</span>
          </div>
          <div className="brand-text">
            <div className="full-name">{brand.namePrimary}</div>
            <div className="sub-name">{brand.nameSecondary}</div>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          {nav.map((item) => (
            <Link
              key={item.path}
              to={getNavUrl(item.path)}
              className={`nav-link ${isCurrentActive(item.path) ? 'active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <LanguageSwitcher currentLang={lang} />
          <a href={`tel:${contact.phone}`} className="btn btn-outline nav-call">
            {contact.callCta}
          </a>
          <a
            href={contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
          >
            {contact.whatsappBtnText}
          </a>
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {menuOpen && (
        <div className="mobile-nav">
          {nav.map((item) => (
            <Link
              key={item.path}
              to={getNavUrl(item.path)}
              className={`mobile-nav-link ${isCurrentActive(item.path) ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
