import React, { useEffect } from 'react';
import { useParams, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { CONTENT } from '../data/content';
import TopBar from '../components/TopBar';
import Header from '../components/Header';
import Footer from '../components/Footer';
import FloatingWhatsApp from '../components/FloatingWhatsApp';

import HomePage from './HomePage';
import ServicesPage from './ServicesPage';
import AboutPage from './AboutPage';
import ProcessPage from './ProcessPage';
import ContactPage from './ContactPage';

export default function LanguageLayout() {
  const { lang } = useParams();
  const location = useLocation();

  // Validate supported language
  if (lang !== 'mr' && lang !== 'en') {
    return <Navigate to="/mr/" replace />;
  }

  const content = CONTENT[lang];

  // Observer for scroll animation triggers on route change
  useEffect(() => {
    // Immediate reveal fallback in case IntersectionObserver is delayed
    const revealEls = document.querySelectorAll('.reveal');
    revealEls.forEach((el) => {
      // Add in class to make sure elements are never permanently hidden
      el.classList.add('in');
    });

    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [lang, location.pathname]);

  return (
    <>
      <TopBar content={content} />
      <Header content={content} lang={lang} />
      <main>
        <Routes>
          <Route path="/" element={<HomePage content={content} lang={lang} />} />
          <Route path="services" element={<ServicesPage content={content} lang={lang} />} />
          <Route path="about" element={<AboutPage content={content} lang={lang} />} />
          <Route path="process" element={<ProcessPage content={content} lang={lang} />} />
          <Route path="contact" element={<ContactPage content={content} lang={lang} />} />
          <Route path="*" element={<Navigate to={`/${lang}/`} replace />} />
        </Routes>
      </main>
      <Footer content={content} />
      <FloatingWhatsApp content={content} />
    </>
  );
}
