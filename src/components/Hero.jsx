import React from 'react';

export default function Hero({ content }) {
  const { contact, plotSurvey } = content;
  const hero = content.pages?.home || content.hero;

  return (
    <section className="hero grid-bg">
      <div className="hero-inner">
        <div>
          <div className="eyebrow">{hero.eyebrow}</div>
          <h1>
            {hero.titleBeforeEm}
            <em>{hero.titleEm}</em>
            {hero.titleAfterEm}
          </h1>
          <p className="lead">{hero.lead}</p>
          <div className="hero-ctas">
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
            >
              {hero.whatsappCta}
            </a>
            <a href={`tel:${contact.phone}`} className="btn btn-primary btn-lg">
              📞 {contact.phoneDisplay}
            </a>
          </div>
          <div className="trust-row">
            {hero.trustPillars.map((p, index) => (
              <span key={index}>
                <strong>{p.label}</strong> — {p.desc}
              </span>
            ))}
          </div>
        </div>

        <div className="survey-plot reveal in">
          <div className="plot-label">
            <span>{plotSurvey.gutNo}</span>
            <span>{plotSurvey.area}</span>
          </div>
          <svg viewBox="0 0 400 380" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="400" height="380" fill="none" />
            <polygon
              points="60,40 340,70 320,300 90,330"
              fill="none"
              stroke="#24392E"
              strokeWidth="2"
              strokeDasharray="6 5"
            />
            <line
              x1="60"
              y1="40"
              x2="320"
              y2="300"
              stroke="#A8632E"
              strokeWidth="1"
              strokeDasharray="3 4"
              opacity="0.6"
            />
            <circle cx="60" cy="40" r="6" fill="#C8A227" />
            <circle cx="340" cy="70" r="6" fill="#C8A227" />
            <circle cx="320" cy="300" r="6" fill="#C8A227" />
            <circle cx="90" cy="330" r="6" fill="#C8A227" />
            <text x="30" y="30" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#24392E">
              A
            </text>
            <text x="348" y="65" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#24392E">
              B
            </text>
            <text x="326" y="318" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#24392E">
              C
            </text>
            <text x="62" y="348" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#24392E">
              D
            </text>
            <text
              x="140"
              y="185"
              fontFamily="Tiro Devanagari Marathi, serif"
              fontSize="18"
              fill="#33513F"
              opacity="0.55"
            >
              {plotSurvey.label}
            </text>
            <g stroke="#24392E" strokeWidth="1" opacity="0.35">
              <line x1="20" y1="360" x2="380" y2="360" />
              <line x1="20" y1="356" x2="20" y2="364" />
              <line x1="380" y1="356" x2="380" y2="364" />
            </g>
            <text
              x="160"
              y="376"
              fontFamily="JetBrains Mono, monospace"
              fontSize="10"
              fill="#24392E"
              opacity="0.6"
            >
              {plotSurvey.direction}
            </text>
            <g transform="translate(345,20)" opacity="0.7">
              <circle cx="0" cy="0" r="14" fill="none" stroke="#A8632E" strokeWidth="1.4" />
              <line x1="0" y1="-14" x2="0" y2="14" stroke="#A8632E" strokeWidth="1" />
              <line x1="-14" y1="0" x2="14" y2="0" stroke="#A8632E" strokeWidth="1" />
              <text x="-3" y="-18" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#A8632E">
                N
              </text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
