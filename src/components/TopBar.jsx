import React from 'react';

export default function TopBar({ content }) {
  return (
    <div className="topbar">
      <span>
        {content.topbarText} &nbsp;•&nbsp; {content.contact.phoneLabel}:{' '}
        <strong>{content.contact.phoneDisplay}</strong>
      </span>
    </div>
  );
}
