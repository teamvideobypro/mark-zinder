import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SeaCanvas from '../components/SeaCanvas';
import ScrollPlayVideo from '../components/ScrollPlayVideo';
import {
  BOOK_DATA,
  CRED_DATA,
  HERO_DATA,
  LETTER_DATA,
  QUOTES_DATA,
  REEL_DATA,
  TALKS_DATA,
} from '../data/siteContent';

gsap.registerPlugin(ScrollTrigger);

function SplitWords({ text, italicPart }) {
  const renderWords = (str, isItalic = false) =>
    str.split(' ').filter(Boolean).map((word, idx) => (
      <React.Fragment key={`${isItalic ? 'i' : 'n'}-${idx}-${word}`}>
        <span className="w">
          <span className="w-in">{isItalic ? <em>{word}</em> : word}</span>
        </span>{' '}
      </React.Fragment>
    ));

  return (
    <>
      {renderWords(text, false)}
      {italicPart && renderWords(italicPart, true)}
    </>
  );
}

function TalkIllustration({ theme, num }) {
  if (theme === 'compass') {
    return (
      <svg viewBox="0 0 400 300" fill="none" aria-hidden="true" className="talk-svg">
        <rect width="400" height="300" fill="#0B1A2B" />
        <circle cx="200" cy="150" r="96" stroke="#C9A86A" strokeWidth="1.2" strokeOpacity="0.4" />
        <circle cx="200" cy="150" r="68" stroke="#C9A86A" strokeWidth="1" strokeDasharray="4 5" strokeOpacity="0.65" />
        <circle cx="200" cy="150" r="22" stroke="#F4EFE6" strokeWidth="1.5" />
        <path d="M200 34V266M84 150H316" stroke="#C9A86A" strokeWidth="0.9" strokeOpacity="0.35" />
        <path d="M200 72L214 150L200 228L186 150Z" stroke="#C9A86A" strokeWidth="1.6" fill="rgba(201,168,106,0.16)" />
        <text x="26" y="42" fill="#C9A86A" fontFamily="serif" fontSize="20">{num}</text>
      </svg>
    );
  }
  if (theme === 'solar') {
    return (
      <svg viewBox="0 0 400 300" fill="none" aria-hidden="true" className="talk-svg">
        <rect width="400" height="300" fill="#102338" />
        <path d="M30 220Q140 160 220 130T370 60" stroke="#C9A86A" strokeWidth="1.8" />
        <path d="M30 245Q150 200 240 170T370 110" stroke="#F4EFE6" strokeWidth="1" strokeOpacity="0.35" />
        <circle cx="285" cy="95" r="44" stroke="#C9A86A" strokeWidth="1.5" fill="rgba(201,168,106,0.12)" />
        <circle cx="145" cy="175" r="8" fill="#C9A86A" />
        <circle cx="220" cy="130" r="6" fill="#F4EFE6" />
        <circle cx="285" cy="95" r="10" fill="#C9A86A" />
        <text x="26" y="42" fill="#C9A86A" fontFamily="serif" fontSize="20">{num}</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 400 300" fill="none" aria-hidden="true" className="talk-svg">
      <rect width="400" height="300" fill="#081320" />
      <rect x="115" y="70" width="110" height="154" rx="14" transform="rotate(-8 115 70)" stroke="#C9A86A" strokeWidth="1.4" fill="rgba(244,239,230,0.04)" />
      <rect x="175" y="76" width="110" height="154" rx="14" transform="rotate(7 175 76)" stroke="#F4EFE6" strokeWidth="1.4" strokeOpacity="0.55" fill="rgba(201,168,106,0.08)" />
      <path d="M225 128L235 152L225 176L215 152Z" fill="#C9A86A" />
      <text x="26" y="42" fill="#C9A86A" fontFamily="serif" fontSize="20">{num}</text>
    </svg>
  );
}

export default function HomePage({ lenisRef }) {
  const rootRef = useRef(null);
  const [expandedTalks, setExpandedTalks] = useState({});
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    ship: '',
    role: '',
    dates: '',
    message: '',
  });
  const [formStatus, setFormStatus] = useState('');

  const scrollToSection = (e, selector) => {
    if (e) e.preventDefault();
    const el = document.querySelector(selector);
    if (!el) return;
    if (lenisRef?.current) {
      lenisRef.current.scrollTo(el, { offset: -20 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleTalk = (id) => {
    setExpandedTalks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus(
      `Thank you${formState.name ? `, ${formState.name}` : ''}. Enquiry noted. Mark’s desk replies within 24 hours.`
    );
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.to('.hero-title .line-in', {
        y: 0,
        duration: 1.05,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.1,
      });

      gsap.to('.hero-ship', {
        x: 18,
        y: -4,
        rotation: -1.5,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.utils.toArray('.split').forEach((heading) => {
        const words = heading.querySelectorAll('.w-in');
        if (!words.length) return;
        gsap.to(words, {
          y: 0,
          duration: 0.85,
          stagger: 0.035,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      gsap.utils.toArray('.reveal-card').forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      const letterWords = gsap.utils.toArray('#letter-q .qw');
      if (letterWords.length) {
        gsap.to(letterWords, {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: '#letter',
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: 0.5,
          },
        });
      }

      gsap.fromTo(
        '.letter-media',
        { clipPath: 'inset(12% round 28px)' },
        {
          clipPath: 'inset(0% round 28px)',
          ease: 'none',
          scrollTrigger: {
            trigger: '.letter-media',
            start: 'top 85%',
            end: 'top 35%',
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        '.reel-frame',
        { clipPath: 'inset(7% 9% round 28px)' },
        {
          clipPath: 'inset(0% round 28px)',
          ease: 'none',
          scrollTrigger: {
            trigger: '#reel',
            start: 'top 82%',
            end: 'top 25%',
            scrub: 0.6,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const letterWords = LETTER_DATA.quote.split(' ');

  return (
    <main id="main" ref={rootRef}>
      {/* 1. HERO SECTION */}
      <section className="hero" id="top" aria-labelledby="hero-title">
        <SeaCanvas />

        <div className="hero-ship" aria-hidden="true">
          <svg width="96" height="32" viewBox="0 0 96 32" fill="none">
            <path
              d="M6 22H84L92 14H14L6 22Z"
              stroke="rgba(201,168,106,0.75)"
              strokeWidth="1.2"
            />
            <path
              d="M24 14V8H58V14M34 8V4H46V8"
              stroke="rgba(244,239,230,0.65)"
              strokeWidth="1.2"
            />
          </svg>
        </div>

        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-dark">{HERO_DATA.eyebrow}</p>

            <h1 className="hero-title" id="hero-title">
              <span className="line">
                <span className="line-in">{HERO_DATA.line1}</span>
              </span>
              <span className="line">
                <span className="line-in">
                  {HERO_DATA.line2Prefix}
                  <em>{HERO_DATA.line2Italic}</em>
                </span>
              </span>
            </h1>

            <p className="hero-sub reveal">{HERO_DATA.sub}</p>

            <div className="hero-ctas reveal">
              <a
                className="btn btn-ivory"
                href="#book"
                onClick={(e) => scrollToSection(e, '#book')}
              >
                {HERO_DATA.primaryCta}
              </a>
              <a
                className="btn btn-ghost"
                href="#talks"
                onClick={(e) => scrollToSection(e, '#talks')}
              >
                {HERO_DATA.secondaryCta}
              </a>
            </div>
          </div>

          <figure className="hero-card reveal-card">
            <div className="hero-photo">
              <img
                src="/images/mark-zinder-official.jpg"
                alt="Mark Zinder, keynote speaker, historian, and futurist"
              />
            </div>
            <figcaption>
              <a
                className="hero-chip"
                href="#reel"
                onClick={(e) => scrollToSection(e, '#reel')}
              >
                <div>
                  <span className="chip-k">{HERO_DATA.card.label}</span>
                  <strong className="chip-v">{HERO_DATA.card.value}</strong>
                </div>
                <span className="chip-tag">{HERO_DATA.card.tag}</span>
              </a>
            </figcaption>
          </figure>
        </div>

        <div className="wrap hero-foot">
          <div className="hero-roles">
            {HERO_DATA.roles.map((r, i) => (
              <React.Fragment key={r}>
                <span>{r}</span>
                {i < HERO_DATA.roles.length - 1 && <i aria-hidden="true">•</i>}
              </React.Fragment>
            ))}
          </div>
          <a
            className="scroll-cue"
            href="#talks"
            onClick={(e) => scrollToSection(e, '#talks')}
            aria-label="Scroll to talks"
          >
            <span className="scroll-cue-dot" />
          </a>
        </div>
      </section>

      {/* 2. CREDIBILITY MARQUEE */}
      <section className="cred" aria-label="Where Mark has spoken">
        <div className="wrap cred-row">
          <p className="cred-label">{CRED_DATA.label}</p>
          <div className="cred-names">
            <span>{CRED_DATA.orgs[0]}</span>
            <i aria-hidden="true">•</i>
            <span>{CRED_DATA.orgs[1]}</span>
          </div>
        </div>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div className="marquee-group" key={dup}>
                {CRED_DATA.marqueeItems.map((item, idx) => (
                  <React.Fragment key={`${dup}-${idx}`}>
                    <span>
                      {item.italic ? <em>{item.text}</em> : item.text}
                    </span>
                    <i>✦</i>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SIX CRUISE SHIP TALKS SECTION */}
      <section className="talks section" id="talks" aria-labelledby="talks-title">
        <div className="wrap">
          <div className="sec-head">
            {TALKS_DATA.eyebrow && <p className="eyebrow">{TALKS_DATA.eyebrow}</p>}
            <h2 className="h2 split" id="talks-title">
              <SplitWords text={TALKS_DATA.titleStart} italicPart={TALKS_DATA.titleItalic} />
            </h2>
            <p className="sec-sub reveal">{TALKS_DATA.sub}</p>
          </div>

          <div className="talk-grid">
            {TALKS_DATA.talks.map((talk, idx) => {
              const isOpen = Boolean(expandedTalks[talk.id]);
              return (
                <article className="talk reveal" id={talk.id} key={talk.id}>
                  <div className="talk-img">
                    <TalkIllustration theme={talk.theme} num={`0${idx + 1}`} />
                  </div>
                  <div className="talk-body">
                    <p className="talk-meta">{talk.meta}</p>
                    <h3 className="talk-title">{talk.title}</h3>
                    <p className="talk-dek">{talk.dek}</p>

                    {isOpen && (
                      <div className="talk-full">
                        {talk.fullParagraphs.map((p, pIdx) => (
                          <p key={pIdx}>{p}</p>
                        ))}
                      </div>
                    )}

                    <button
                      type="button"
                      className="talk-more"
                      aria-expanded={isOpen}
                      onClick={() => toggleTalk(talk.id)}
                    >
                      <span className={`plus ${isOpen ? 'open' : ''}`} aria-hidden="true">
                        <i />
                        <i />
                      </span>
                      <span>{isOpen ? 'Close details' : 'Read speech details'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. LETTER / CUNARD QUOTE SECTION */}
      <section className="letter" id="letter" aria-labelledby="letter-q">
        <div className="wrap letter-grid">
          <div className="letter-copy">
            <p className="eyebrow eyebrow-dark letter-k">{LETTER_DATA.eyebrow}</p>
            <blockquote className="letter-q is-long" id="letter-q">
              <p className="words">
                “
                {letterWords.map((word, idx) => (
                  <span className="qw" key={`${idx}-${word}`}>
                    {word}{' '}
                  </span>
                ))}
                ”
              </p>
            </blockquote>
            <p className="letter-cap">{LETTER_DATA.attribution}</p>
          </div>

          <figure className="letter-media">
            <svg viewBox="0 0 400 500" fill="none" aria-label="A full moon rising over a calm, dark sea">
              <rect width="400" height="500" fill="#0B1A2B" />
              <circle cx="200" cy="180" r="68" fill="#F4EFE6" fillOpacity="0.92" />
              <circle cx="200" cy="180" r="96" stroke="#C9A86A" strokeOpacity="0.28" strokeWidth="1" />
              <path d="M0 320 Q100 302 200 320 T400 320" stroke="#C9A86A" strokeOpacity="0.55" strokeWidth="1.4" />
              <path d="M0 356 Q100 338 200 356 T400 356" stroke="#F4EFE6" strokeOpacity="0.22" strokeWidth="1" />
              <path d="M0 392 Q100 374 200 392 T400 392" stroke="#C9A86A" strokeOpacity="0.3" strokeWidth="1" />
              <path d="M0 428 Q100 412 200 428 T400 428" stroke="#F4EFE6" strokeOpacity="0.14" strokeWidth="1" />
            </svg>
          </figure>
        </div>
      </section>

      {/* 5. REEL SECTION WITH FULL-COVER SCROLL AUTOPLAY VIDEO */}
      <section className="reel section" id="reel" aria-labelledby="reel-title">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">{REEL_DATA.eyebrow}</p>
            <h2 className="h2 split" id="reel-title">
              <SplitWords text={REEL_DATA.titleStart} italicPart={REEL_DATA.titleItalic} />
            </h2>
          </div>

          <div className="reel-frame">
            <ScrollPlayVideo src={REEL_DATA.videoSrc} />
          </div>
        </div>
      </section>

      {/* 6. QUOTES / TESTIMONIALS */}
      <section className="quotes section-tight" aria-labelledby="quotes-title">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">{QUOTES_DATA.eyebrow}</p>
            <h2 className="h3" id="quotes-title">
              {QUOTES_DATA.title}
            </h2>
          </div>

          <div className="quote-grid">
            {QUOTES_DATA.items.map((item) => (
              <figure className="q-card reveal" key={item.name}>
                <span className="q-mark" aria-hidden="true">
                  “
                </span>
                <blockquote>
                  <p className="q-text">{item.quote}</p>
                </blockquote>
                <figcaption>
                  <b>{item.name}</b>
                  <span>{item.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT MARK SECTION */}
      <section className="book" id="book" aria-labelledby="book-title">
        <div className="wrap book-grid">
          <div className="book-copy">
            <p className="eyebrow eyebrow-dark">{BOOK_DATA.eyebrow}</p>
            <h2 className="h2 split" id="book-title">
              <SplitWords text={BOOK_DATA.titleStart} italicPart={BOOK_DATA.titleItalic} />
            </h2>
            <p className="book-sub reveal">{BOOK_DATA.sub}</p>
          </div>

          <form className="form paper" noValidate onSubmit={handleSubmit}>
            <div className="f-row">
              <label>
                <span>Name</span>
                <input
                  type="text"
                  name="name"
                  placeholder="Claire Donovan"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                />
              </label>
              <label>
                <span>Email</span>
                <input
                  type="email"
                  name="email"
                  placeholder="claire@cruiseline.com"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                />
              </label>
            </div>

            <div className="f-row">
              <label>
                <span>Cruise line</span>
                <input
                  type="text"
                  name="ship"
                  placeholder="e.g. Cunard / Regent"
                  value={formState.ship}
                  onChange={(e) => setFormState({ ...formState, ship: e.target.value })}
                />
              </label>
              <label>
                <span>Role</span>
                <input
                  type="text"
                  name="role"
                  placeholder="Cruise Director / Agent"
                  value={formState.role}
                  onChange={(e) => setFormState({ ...formState, role: e.target.value })}
                />
              </label>
            </div>

            <label>
              <span>Ship and sailing dates</span>
              <input
                type="text"
                name="dates"
                placeholder="e.g. Queen Victoria · Oct 2026 Mediterranean"
                value={formState.dates}
                onChange={(e) => setFormState({ ...formState, dates: e.target.value })}
              />
            </label>

            <label>
              <span>Questions?</span>
              <textarea
                name="message"
                rows={3}
                placeholder="Ask about availability, itinerary fit, or theatre details..."
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              />
            </label>

            <div className="f-foot">
              <button type="submit" className="btn btn-brass">
                Send enquiry
              </button>
              {formStatus && (
                <p className="f-status" role="status" aria-live="polite">
                  {formStatus}
                </p>
              )}
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
