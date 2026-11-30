import React from 'react';
import { Link } from 'react-router-dom';

export default function Process({ content, isPreview = false, lang = 'mr' }) {
  const { process } = content.pages;

  return (
    <section id="about">
      <div className="section-inner about-grid">
        <div className="reveal">
          <div className="eyebrow">{process.eyebrow}</div>
          <h2>{process.title}</h2>
          <p>{process.subtitle}</p>
          {isPreview && (
            <div style={{ marginTop: '24px' }}>
              <Link to={`/${lang}/process/`} className="btn btn-outline">
                {lang === 'mr' ? 'संपूर्ण कार्यपद्धती पहा →' : 'View Full Workflow →'}
              </Link>
            </div>
          )}
        </div>
        <ul className="steps">
          {process.steps.map((step) => (
            <li key={step.n} className="reveal">
              <div className="step-n">{step.n}</div>
              <div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
