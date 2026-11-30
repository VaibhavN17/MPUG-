import React, { useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { CONTENT } from '../data/content';
import TopBar from '../components/TopBar';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Commitment from '../components/Commitment';
import Process from '../components/Process';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import FloatingWhatsApp from '../components/FloatingWhatsApp';

export default function LanguagePage() {
  const { lang } = useParams();

  // Validate supported language
  if (lang !== 'mr' && lang !== 'en') {
    return <Navigate to="/mr/" replace />;
  }

  const content = CONTENT[lang];

  // Dynamic SEO meta update per language
  useEffect(() => {
    document.documentElement.lang = content.seo.lang;
    document.title = content.seo.title;

    let descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', content.seo.description);
    }

    let kwMeta = document.querySelector('meta[name="keywords"]');
    if (!kwMeta) {
      kwMeta = document.createElement('meta');
      kwMeta.name = 'keywords';
      document.head.appendChild(kwMeta);
    }
    kwMeta.setAttribute('content', content.seo.keywords);

    // Dynamic hreflang canonical links
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    const currentOrigin = window.location.origin;
    canonical.href = `${currentOrigin}/${lang}/`;

    // Ensure hreflang alternate links exist
    const ensureHreflang = (targetLang) => {
      let link = document.querySelector(`link[rel="alternate"][hreflang="${targetLang}"]`);
      if (!link) {
        link = document.createElement('link');
        link.rel = 'alternate';
        link.hreflang = targetLang;
        document.head.appendChild(link);
      }
      link.href = `${currentOrigin}/${targetLang}/`;
    };

    ensureHreflang('mr');
    ensureHreflang('en');
    ensureHreflang('x-default');
  }, [lang, content]);

  // Scroll reveal observer
  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
    };
  }, [lang]);

  return (
    <>
      <TopBar content={content} />
      <Header content={content} lang={lang} />
      <main>
        <Hero content={content} />
        <Services content={content} />
        <Commitment content={content} />
        <Process content={content} />
        <Contact content={content} />
      </main>
      <Footer content={content} />
      <FloatingWhatsApp content={content} />
    </>
  );
}
