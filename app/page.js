'use client';

import { useState, useEffect } from 'react';
import { useToast } from '../components/Toast';

// Fun live milliseconds on earth counter (since Aug 14, 2007 PKT)
function EarthMillisecondsCounter() {
  const [msAlive, setMsAlive] = useState(null);

  useEffect(() => {
    // Aug 14, 2007 00:00:00 PKT (UTC+5)
    const START_DATE = new Date('2007-08-14T00:00:00+05:00').getTime();
    const update = () => {
      setMsAlive(Date.now() - START_DATE);
    };
    update();
    const timer = setInterval(update, 40);
    return () => clearInterval(timer);
  }, []);

  if (msAlive === null) return null;

  return (
    <div className="hero-seconds-pill" title="Live milliseconds on earth (since August 14, 2007)">
      <span className="seconds-live-icon" aria-hidden="true">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="2" y1="12" x2="22" y2="12"></line>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
        </svg>
      </span>
      <span className="seconds-counter-text">
        <span className="seconds-val">{msAlive.toLocaleString()}</span> millisec here on earth
      </span>
    </div>
  );
}

export default function Home() {
  const { showToast } = useToast();
  const [copyText, setCopyText] = useState('copy email');
  const [hoverImage, setHoverImage] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  // Live time and status
  const [localTime, setLocalTime] = useState('');
  const [statusText, setStatusText] = useState('building software');

  // Modal states
  const [rateCardOpen, setRateCardOpen] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: 'Asia/Karachi',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      };
      const timeStr = new Intl.DateTimeFormat('en-US', options).format(now).toLowerCase();
      
      const hour24 = parseInt(
        new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Karachi', hour: 'numeric', hour12: false }).format(now),
        10
      );

      let status = 'shipping & testing tools';
      if (hour24 >= 0 && hour24 <= 4) {
        status = '2am vibe-coding';
      } else if (hour24 > 4 && hour24 < 10) {
        status = 'offline / resting';
      } else if (hour24 >= 10 && hour24 < 18) {
        status = 'building software';
      } else {
        status = 'filming & building';
      }

      setLocalTime(timeStr);
      setStatusText(status);
    };

    updateTime();
    const timer = setInterval(updateTime, 15000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    const email = 'alisufiancodes@gmail.com';
    let copied = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(email);
        copied = true;
      } catch (err) {
        console.warn('Clipboard writeText failed, using fallback:', err);
      }
    }

    if (!copied) {
      const textArea = document.createElement('textarea');
      textArea.value = email;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand('copy');
        copied = true;
      } catch (err) {
        console.error('Fallback execCommand copy failed:', err);
      }
      document.body.removeChild(textArea);
    }

    if (copied) {
      setCopyText('copied!');
      showToast('email copied: alisufiancodes@gmail.com');
      setTimeout(() => {
        setCopyText('copy email');
      }, 2500);
    }
  };

  const handleMouseMove = (e) => {
    setMousePos({ x: e.clientX, y: e.clientY });

    // Update cursor spotlight position on all spotlight-card elements
    const cards = document.querySelectorAll('.spotlight-card');
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  };

  return (
    <main onMouseMove={handleMouseMove}>
      {/* 1. Hero / Intro Section */}
      <section className="hero">
        <div className="hero-profile">
          <div className="profile-avatar-square">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/profile.png" alt="Ali Sufian" />
          </div>
          <div className="hero-info">
            <h2 className="hero-name">ali sufian</h2>
            <p className="hero-tag">i build software and make content about ai tools</p>
            <div className="hero-badges-row">
              {localTime && (
                <div className="hero-live-status">
                  <span className="live-status-dot"></span>
                  <span>islamabad • {localTime} ({statusText})</span>
                </div>
              )}
              <EarthMillisecondsCounter />
            </div>
          </div>
        </div>

        <h1 className="hero-headline">
          i'm ali. i build software and make videos about the tools i use.
        </h1>

        <p className="hero-bio">
          i try ai tools by building something with them. if one’s worth talking about, i’ll show what i made and how the tool held up.
        </p>

        <div className="hero-cta-group">
          <a href="#work" className="btn-primary">
            work with me
          </a>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setRateCardOpen(true)}
          >
            see the rate card
          </button>
        </div>
      </section>

      {/* 2. Key Stats Bar */}
      <div className="stats-container">
        <div className="stats-grid">
          <div className="stat-cell spotlight-card">
            <div className="stat-number">80k</div>
            <div className="stat-label">across x, instagram & linkedin</div>
          </div>
          <div className="stat-cell spotlight-card">
            <div className="stat-number">100+</div>
            <div className="stat-label">paid brand collabs</div>
          </div>
        </div>
      </div>

      {/* 3. Brands Worked With */}
      <section className="brands-section">
        <h3 className="brands-title">BRANDS I'VE WORKED WITH</h3>
        <div className="brands-grid">
          {[
            'lovable',
            'luma ai',
            'magnific',
            'pixverse',
            'airtable',
            'heygen',
            'kling',
            'gamma',
            'minimax',
            'sintra',
            'higgsfield',
          ].map((brand) => (
            <span key={brand} className="brand-chip">
              {brand}
            </span>
          ))}
          <span className="brand-chip brand-chip-more">+ 90 more</span>
        </div>
      </section>

      <div className="divider"></div>

      {/* 4. Ways We Can Work Together */}
      <section id="work">
        <h2 className="section-title">have a project in mind?</h2>
        <p className="section-subtitle">here are two ways we could work together.</p>

        <div id="rates" className="work-grid">
          {/* Card 1: For AI Brands */}
          <div className="work-card spotlight-card">
            <div>
              <span className="work-card-tag tag-brands">FOR AI BRANDS</span>
              <h3 className="work-card-title">let’s make something people want to watch</h3>
              <p className="work-card-desc">
                i’ll try your product on something i’m building, then share the process with my audience.
              </p>
              <ul className="work-card-list">
                <li><span className="check-icon">&#10003;</span> a post on x</li>
                <li><span className="check-icon">&#10003;</span> an instagram reel</li>
                <li><span className="check-icon">&#10003;</span> a feature in my newsletter</li>
              </ul>
            </div>
            <div>
              <a
                className="btn-primary"
                style={{ width: '100%' }}
                href="mailto:alisufiancodes@gmail.com?subject=Media%20kit%20request"
              >
                ask for the media kit
              </a>
            </div>
          </div>

          {/* Card 2: For Founders */}
          <div className="work-card spotlight-card">
            <div>
              <span className="work-card-tag tag-founders">FOR FOUNDERS</span>
              <h3 className="work-card-title">need your vibe-coded app fixed?</h3>
              <p className="work-card-desc">
                if your app is mostly built but you’re stuck on a bug or the last few pieces, i can help get it ready to ship. we can start with a free call.
              </p>
              <ul className="work-card-list">
                <li><span className="check-icon">&#10003;</span> find and fix code issues</li>
                <li><span className="check-icon">&#10003;</span> finish the parts holding up launch</li>
                <li><span className="check-icon">&#10003;</span> see what i do at completemysaas.com</li>
              </ul>
            </div>
            <div>
              <button
                type="button"
                className="btn-secondary"
                style={{ width: '100%' }}
                data-cal-link="alis-sufian/mvp-building"
                data-cal-namespace="mvp-building"
                data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
              >
                book a free call
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="divider"></div>


      {/* 6. Things I've Built & Shipped */}
      <section id="built">
        <h2 className="section-title">things i've built & shipped</h2>
        <p className="section-subtitle">this is what separates me from creators who only review.</p>

        <div className="projects-stack">
          {/* Project 1 */}
          <a
            href="https://screensnipper.app"
            target="_blank"
            rel="noopener noreferrer"
            className="project-row spotlight-card"
          >
            <div className="project-row-header">
              <h3 className="project-row-title">
                screensnipper.app
                <svg className="project-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </h3>
              <span className="badge-status status-live">live</span>
            </div>
            <p className="project-row-desc">
              chrome extension for screen recording. nothing touches a server &mdash; recordings stay on your machine. built it because every alternative wanted an upload.
            </p>
          </a>

          {/* Project 2 */}
          <a
            href="https://completemysaas.com"
            target="_blank"
            rel="noopener noreferrer"
            className="project-row spotlight-card"
          >
            <div className="project-row-header">
              <h3 className="project-row-title">
                completemysaas.com
                <svg className="project-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </h3>
              <span className="badge-status status-live">live</span>
            </div>
            <p className="project-row-desc">
              i fix ai-generated saas codebases that stalled at 90%. audit, repair, ship.
            </p>
          </a>

          {/* Project 3 */}
          <div className="project-row spotlight-card">
            <div className="project-row-header">
              <h3 className="project-row-title">stackup ai</h3>
              <span className="badge-status status-weekly">weekly</span>
            </div>
            <p className="project-row-desc">
              weekly newsletter on ai tools. built the whole content pipeline myself &mdash; idea shelf, script generator, carousel export.
            </p>
          </div>

          {/* Project 4 */}
          <a
            href="https://whatsapp-privacy-extension.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="project-row spotlight-card"
          >
            <div className="project-row-header">
              <h3 className="project-row-title">
                whatsapp privacy extension
                <svg className="project-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </h3>
              <span className="badge-status status-free">free</span>
            </div>
            <p className="project-row-desc">
              blurs chats, names and profile pictures in whatsapp web so nobody reads over your shoulder.
            </p>
          </a>
          {/* Project 5 */}
          <a
            href="https://chatyear.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="project-row spotlight-card"
          >
            <div className="project-row-header">
              <h3 className="project-row-title">
                chatyear
                <svg className="project-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </h3>
              <span className="badge-status status-live">live</span>
            </div>
            <p className="project-row-desc">
              turns your whatsapp export into a year in review you can share.
            </p>
          </a>

          {/* Project 6 */}
          <a
            href="https://nopeeking.fun/"
            target="_blank"
            rel="noopener noreferrer"
            className="project-row spotlight-card"
          >
            <div className="project-row-header">
              <h3 className="project-row-title">
                nopeeking.fun
                <svg className="project-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </h3>
              <span className="badge-status status-live">live</span>
            </div>
            <p className="project-row-desc">
              write a letter, choose when it opens, and send someone the sealed link.
            </p>
          </a>
        </div>
      </section>

      {/* 8. Footer CTA Banner */}
      <div className="footer-cta-banner spotlight-card">
        <h2 className="footer-cta-title">got a tool you want in front of 80k people?</h2>
        <p className="footer-cta-desc">reply time is usually under a day. rate card sent on request.</p>
        <div className="footer-cta-actions">
          <button
            type="button"
            className="btn-banner-white"
            onClick={handleCopyEmail}
          >
            {copyText}
          </button>
          <a
            href="https://x.com/aliscodes"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-banner-dark"
          >
            dm on x
          </a>
        </div>
      </div>

      {/* Handwritten Digital Sign-off */}
      <div className="handwritten-signoff-section">
        <p className="handwritten-signoff-note">let's build something cool together</p>
        <span className="handwritten-signature">— ali sufian</span>
      </div>

      {/* Media Kit / Rate Card Modal */}
      {rateCardOpen && (
        <div className="modal-overlay" onClick={() => setRateCardOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setRateCardOpen(false)}>
              &times;
            </button>
            <h3 className="modal-title">rate card & media kit</h3>
            <p className="modal-subtitle">ali sufian &bull; 80k+ cross-platform audience</p>

            <div className="modal-tiers-list">
              <div className="modal-tier-card">
                <div className="modal-tier-title text-teal">X (Twitter) Post</div>
                <div className="modal-tier-desc">Dedicated thread / post showcasing your tool: <strong>From $150</strong></div>
              </div>
              <div className="modal-tier-card">
                <div className="modal-tier-title text-teal">Instagram Reel</div>
                <div className="modal-tier-desc">High-engagement short video demo with real build: <strong>From $200</strong></div>
              </div>
              <div className="modal-tier-card">
                <div className="modal-tier-title text-amber">Multi-Platform Package</div>
                <div className="modal-tier-desc">X Thread + IG Reel + Newsletter feature: <strong>From $500</strong></div>
              </div>
            </div>

            <div className="modal-actions">
              <button type="button" className="btn-primary modal-action-btn" onClick={handleCopyEmail}>
                copy email to book
              </button>
              <a href="https://x.com/aliscodes" target="_blank" rel="noopener noreferrer" className="btn-secondary modal-action-btn">
                dm on x
              </a>
            </div>
          </div>
        </div>
      )}

    </main>
  );
}
