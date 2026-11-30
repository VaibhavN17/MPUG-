import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function LanguageSwitcher({ currentLang }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleSwitch = (lang) => {
    if (lang === currentLang) return;
    // Replace the language segment in the current path
    const pathParts = location.pathname.split('/').filter(Boolean);
    if (pathParts.length > 0 && (pathParts[0] === 'mr' || pathParts[0] === 'en')) {
      pathParts[0] = lang;
    } else {
      pathParts.unshift(lang);
    }
    navigate('/' + pathParts.join('/') + '/');
  };

  return (
    <div className="lang-switcher" role="group" aria-label="Language Selector">
      <button
        type="button"
        className={`lang-btn ${currentLang === 'mr' ? 'active' : ''}`}
        onClick={() => handleSwitch('mr')}
        aria-pressed={currentLang === 'mr'}
      >
        मराठी
      </button>
      <span className="lang-divider">|</span>
      <button
        type="button"
        className={`lang-btn ${currentLang === 'en' ? 'active' : ''}`}
        onClick={() => handleSwitch('en')}
        aria-pressed={currentLang === 'en'}
      >
        English
      </button>
    </div>
  );
}
