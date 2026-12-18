import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import ScrollPlayVideo from '../components/ScrollPlayVideo';
import { CRUISE_SERIES_DAYS, REEL_DATA } from '../data/siteContent';

export default function CruiseShipPage() {
  const [activeDayIdx, setActiveDayIdx] = useState(0);
  const currentDay = CRUISE_SERIES_DAYS[activeDayIdx];
  const rootRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.hero-title .line-in', {
        y: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <main id="main" ref={rootRef}>
      <section className="cruise-v11-hero">
        <div className="wrap">
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              color: 'var(--brass)',
              fontSize: 14,
              marginBottom: 24,
            }}
          >
            ← Back to Mark Zinder
          </Link>

          <p className="eyebrow eyebrow-dark">Special interest enrichment at sea</p>
          <h1 className="hero-title" style={{ marginBottom: 20 }}>
            <span className="line">
              <span className="line-in">Captivating audiences</span>
            </span>
            <span className="line">
              <span className="line-in">
                across the <em>Seven Seas.</em>
              </span>
            </span>
          </h1>
          <p className="hero-sub" style={{ maxWidth: '58ch', marginBottom: 28 }}>
            Stand-up comedy meets intellectual discovery. Guests retain 7× more information because
            they laugh while learning, packing 1,000-seat cruise ship theatres on sea days.
          </p>
          <div className="hero-ctas">
            <Link className="btn btn-brass" to="/#book">
              Contact Mark for your sailing
            </Link>
            <a className="btn btn-ghost" href="#cruise-reel">
              Watch the cruise reel
            </a>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--ivory)' }}>
        <div className="wrap">
          <div className="cruise-v11-grid" style={{ marginBottom: 56 }}>
            <div className="cruise-v11-card">
              <span className="t-key">7×</span>
              <h2 className="h3" style={{ fontSize: 28, margin: '8px 0' }}>
                Higher retention
              </h2>
              <p className="t-text">
                Laughing while learning turns AI and historical patterns into dinner-table
                conversation.
              </p>
            </div>
            <div className="cruise-v11-card">
              <span className="t-key">1,000+</span>
              <h2 className="h3" style={{ fontSize: 28, margin: '8px 0' }}>
                Seats packed
              </h2>
              <p className="t-text">
                Turns midday sea-day slots into standing-room-only main theatre highlights.
              </p>
            </div>
            <div className="cruise-v11-card">
              <span className="t-key">0</span>
              <h2 className="h3" style={{ fontSize: 28, margin: '8px 0' }}>
                Sales pitches
              </h2>
              <p className="t-text">
                Pure enrichment built for educated, well-travelled 60+ cruise guests.
              </p>
            </div>
          </div>

          <div className="sec-head" style={{ marginBottom: 24 }}>
            <p className="eyebrow">Sea-day arc</p>
            <h2 className="h2">
              Three talks. <em>One unforgettable crossing.</em>
            </h2>
          </div>

          <div className="chip-row" style={{ marginBottom: 24 }}>
            {CRUISE_SERIES_DAYS.map((item, idx) => (
              <button
                key={item.day}
                type="button"
                className="btn btn-small"
                onClick={() => setActiveDayIdx(idx)}
                style={{
                  background: idx === activeDayIdx ? 'var(--navy)' : 'var(--paper)',
                  color: idx === activeDayIdx ? 'var(--ivory)' : 'var(--ink)',
                  borderColor: 'var(--line)',
                }}
              >
                {item.day}: {item.tag}
              </button>
            ))}
          </div>

          <article className="talk" style={{ padding: 36, background: 'var(--paper)' }}>
            <p className="talk-meta">
              {currentDay.day} · {currentDay.duration}
            </p>
            <h3 className="talk-title">{currentDay.title}</h3>
            <p className="talk-dek">{currentDay.summary}</p>
            <ul className="book-list" style={{ borderTop: '1px solid var(--line)', paddingTop: 18 }}>
              {currentDay.highlights.map((hl) => (
                <li key={hl} style={{ color: 'var(--ink)' }}>
                  {hl}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="reel section" id="cruise-reel">
        <div className="wrap">
          <div className="sec-head sec-head-row">
            <div>
              <p className="eyebrow">Cruise reel</p>
              <h2 className="h2">
                See Mark <em>at sea.</em>
              </h2>
            </div>
            <p className="sec-sub">{REEL_DATA.sub}</p>
          </div>
          <div className="reel-frame">
            <ScrollPlayVideo src={REEL_DATA.videoSrc} />
          </div>
        </div>
      </section>
    </main>
  );
}
