'use client';

import Script from 'next/script';

export default function CalScript() {
  return (
    <Script
      id="cal-embed-script"
      src="https://app.cal.com/embed/embed.js"
      strategy="afterInteractive"
      onLoad={() => {
        if (typeof window === 'undefined' || !window.Cal) return;

        window.Cal('init', 'mvp-building', { origin: 'https://app.cal.com' });
        window.Cal.config = window.Cal.config || {};
        window.Cal.config.forwardQueryParams = true;

        window.Cal.ns['mvp-building']('ui', {
          hideEventTypeDetails: false,
          layout: 'month_view',
        });
      }}
    />
  );
}
