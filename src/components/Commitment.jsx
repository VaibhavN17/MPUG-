import React from 'react';
import { Link } from 'react-router-dom';

export default function Commitment({ content, isPreview = false, lang = 'mr' }) {
  const { about } = content.pages;

  return (
    <section className="band-alt">
      <div className="section-inner">
        <div className="section-head reveal">
          <div className="eyebrow">{about.eyebrow}</div>
          <h2>{about.pillarsTitle}</h2>
        </div>
        <div className="pillars">
          {about.pillars.map((pillar, index) => (
            <div key={index} className="pillar reveal">
              <div className="pillar-word">{pillar.word}</div>
              <p>{pillar.desc}</p>
            </div>
          ))}
        </div>
        {isPreview && (
          <div style={{ marginTop: '40px', textAlign: 'center' }} className="reveal">
            <Link to={`/${lang}/about/`} className="btn btn-outline" style={{ borderColor: 'var(--brass)', color: 'var(--paper)' }}>
              {lang === 'mr' ? 'आमच्याबद्दल अधिक जाणून घ्या →' : 'Learn More About Us →'}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
