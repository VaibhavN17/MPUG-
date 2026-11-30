import React, { useState, useEffect } from 'react';

export default function FloatingWhatsApp({ content }) {
  const { contact, floatingWhatsapp } = content;
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show WA tooltip briefly on load to draw attention once
    const timer1 = setTimeout(() => {
      setShowTooltip(true);
      const timer2 = setTimeout(() => {
        setShowTooltip(false);
      }, 2600);
      return () => clearTimeout(timer2);
    }, 1200);

    return () => clearTimeout(timer1);
  }, []);

  return (
    <>
      <a
        href={contact.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="wa-float"
        aria-label={floatingWhatsapp.ariaLabel}
      >
        <svg viewBox="0 0 32 32">
          <path d="M16.001 2.667c-7.363 0-13.334 5.97-13.334 13.333 0 2.353.615 4.66 1.784 6.688L2.667 29.333l6.79-1.78a13.27 13.27 0 0 0 6.544 1.714h.006c7.362 0 13.333-5.97 13.333-13.333 0-3.562-1.388-6.912-3.907-9.431a13.25 13.25 0 0 0-9.432-3.836zm0 24.4h-.005a11.05 11.05 0 0 1-5.634-1.543l-.404-.24-4.03 1.057 1.076-3.928-.263-.403a11.06 11.06 0 0 1-1.7-5.91c0-6.113 4.975-11.087 11.09-11.087a11.03 11.03 0 0 1 7.842 3.25 11.03 11.03 0 0 1 3.246 7.845c-.002 6.114-4.976 11.09-11.088 11.09l-.13-.031zm6.08-8.302c-.333-.167-1.97-.972-2.276-1.083-.306-.111-.529-.167-.75.167-.222.333-.86 1.083-1.056 1.306-.194.222-.389.25-.722.083-.333-.167-1.406-.518-2.678-1.652-.99-.883-1.658-1.973-1.853-2.306-.194-.333-.02-.514.147-.68.15-.15.334-.389.5-.583.167-.194.222-.333.333-.556.111-.222.055-.417-.028-.583-.083-.167-.75-1.806-1.028-2.472-.27-.65-.545-.562-.75-.572l-.639-.012c-.222 0-.583.083-.889.417-.305.333-1.166 1.14-1.166 2.778s1.194 3.222 1.361 3.444c.167.222 2.35 3.59 5.694 5.034.796.344 1.417.55 1.9.703.798.254 1.524.218 2.099.132.64-.096 1.97-.805 2.248-1.583.278-.778.278-1.444.194-1.583-.083-.14-.305-.222-.639-.389z" />
        </svg>
      </a>
      <div className={`wa-tooltip ${showTooltip ? 'show' : ''}`}>
        {floatingWhatsapp.tooltip}
      </div>
    </>
  );
}
