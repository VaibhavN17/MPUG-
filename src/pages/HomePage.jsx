import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Commitment from '../components/Commitment';
import Process from '../components/Process';
import Contact from '../components/Contact';

export default function HomePage({ content, lang }) {
  const pageContent = content.pages.home;

  const schema = {
    '@type': 'WebSite',
    name: content.brand.namePrimary,
    url: `https://mpug.vercel.app/${lang}/`,
    description: pageContent.seo.description
  };

  return (
    <>
      <SEO seo={pageContent.seo} lang={lang} pagePath="" structuredData={schema} />
      <Hero content={content} />
      <Services content={content} isPreview={true} lang={lang} />
      <Commitment content={content} isPreview={true} lang={lang} />
      <Process content={content} isPreview={true} lang={lang} />
      <Contact content={content} />
    </>
  );
}
