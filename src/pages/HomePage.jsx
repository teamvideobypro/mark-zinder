import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SeaCanvas from '../components/SeaCanvas';
import {
  BOOK_DATA,
  CRED_DATA,
  HERO_DATA,
  LETTER_DATA,
  QUOTES_DATA,
  REEL_DATA,
  SAILING_DATA,
  STORY_DATA,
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

function TalkIllustration({ theme }) {
  if (theme === 'compass') {
    return (
      <svg viewBox="0 0 400 300" fill="none" aria-hidden="true" className="talk-svg">
        <rect width="400" height="300" fill="#0B1A2B" />
        <circle cx="200" cy="150" r="96" stroke="#C9A86A" strokeWidth="1.2" strokeOpacity="0.4" />
        <circle cx="200" cy="150" r="68" stroke="#C9A86A" strokeWidth="1" strokeDasharray="4 5" strokeOpacity="0.65" />
        <circle cx="200" cy="150" r="22" stroke="#F4EFE6" strokeWidth="1.5" />
        <path d="M200 34V266M84 150H316" stroke="#C9A86A" strokeWidth="0.9" strokeOpacity="0.35" />
        <path d="M200 72L214 150L200 228L186 150Z" stroke="#C9A86A" strokeWidth="1.6" fill="rgba(201,168,106,0.16)" />
        <circle cx="200" cy="150" r="5" fill="#C9A86A" />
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
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 400 300" fill="none" aria-hidden="true" className="talk-svg">
      <rect width="400" height="300" fill="#081320" />
      <rect x="115" y="70" width="110" height="154" rx="14" transform="rotate(-8 115 70)" stroke="#C9A86A" strokeWidth="1.4" fill="rgba(244,239,230,0.04)" />
      <rect x="175" y="76" width="110" height="154" rx="14" transform="rotate(7 175 76)" stroke="#F4EFE6" strokeWidth="1.4" strokeOpacity="0.55" fill="rgba(201,168,106,0.08)" />
      <path d="M225 128L235 152L225 176L215 152Z" fill="#C9A86A" />
    </svg>
  );
}

export default function HomePage({ lenisRef }) {
  const rootRef = useRef(null);
  const [expandedTalks, setExpandedTalks] = useState({});
  const [selectedChips, setSelectedChips] = useState({
    'chip-how': false,
    'chip-ai': false,
    'chip-odds': false,
    'chip-double': false,
  });
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    ship: '',
    role: '',
    dates: '',
    message: '',
  });
  const [formStatus, setFormStatus] = useState('');

  const scrollToSection = (e, selector, selectDouble = false) => {
    if (e) e.preventDefault();
    if (selectDouble) {
      setSelectedChips((prev) => ({ ...prev, 'chip-double': true }));
    }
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

  const toggleChip = (id) => {
    setSelectedChips((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const chosen = BOOK_DATA.talkChips
      .filter((c) => selectedChips[c.id])
      .map((c) => c.label)
      .join(', ');
    setFormStatus(
      `Thank you${formState.name ? `, ${formState.name}` : ''}. Enquiry noted${
        chosen ? ` for ${chosen}` : ''
      }. Mark’s desk replies within 24 hours.`
    );
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      // 1. Hero Entrance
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

      // 2. Split Headings on Scroll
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

      // 3. Standard Reveals & Card Reveals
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

      // 4. Voyage Route SVG Scrub
      const routePath = document.querySelector('.route-done');
      const routeShip = document.querySelector('.route-ship');
      const portEnd = document.querySelector('.route-port-end');
      if (routePath) {
        const length = routePath.getTotalLength();
        gsap.set(routePath, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });

        ScrollTrigger.create({
          trigger: '.voyage',
          start: 'top 75%',
          end: 'bottom 55%',
          scrub: 0.6,
          onUpdate: (self) => {
            const p = self.progress;
            routePath.style.strokeDashoffset = `${length * (1 - p)}`;
            if (routeShip) {
              const pt = routePath.getPointAtLength(length * p);
              const nextPt = routePath.getPointAtLength(Math.min(length, length * p + 2));
              const angle =
                (Math.atan2(nextPt.y - pt.y, nextPt.x - pt.x) * 180) / Math.PI;
              routeShip.style.transform = `translate(${pt.x - 22}px, ${pt.y - 12}px) rotate(${angle * 0.35}deg)`;
            }
            if (portEnd) {
              if (p > 0.92) portEnd.classList.add('on');
              else portEnd.classList.remove('on');
            }
          },
        });
      }

      // 5. Letter Word-by-Word Scrub & Media Reveal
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

      // 6. Reel Frame Clip-Path Scrub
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
            <figcaption className="hero-chip">
              <div>
                <span className="chip-k">{HERO_DATA.card.label}</span>
                <strong className="chip-v">{HERO_DATA.card.value}</strong>
              </div>
              <span className="chip-tag">{HERO_DATA.card.tag}</span>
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
            href="#story"
            onClick={(e) => scrollToSection(e, '#story')}
            aria-label="Scroll to story"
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

      {/* 3. STORY SECTION */}
      <section className="story section" id="story" aria-labelledby="story-title">
        <div className="wrap story-grid">
          <div className="story-side">
            <p className="eyebrow">{STORY_DATA.eyebrow}</p>
          </div>

          <div className="story-main">
            <h2 className="h2 split" id="story-title">
              <SplitWords text={STORY_DATA.titleStart} italicPart={STORY_DATA.titleItalic} />
            </h2>

            <div className="story-cols">
              <p className="lead reveal">{STORY_DATA.lead}</p>

              <ol className="timeline">
                {STORY_DATA.timeline.map((row) => (
                  <li className="reveal" key={row.year}>
                    <span className="t-key">{row.year}</span>
                    <div>
                      <strong className="t-title">{row.title}</strong>
                      <p className="t-text">{row.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TALKS SECTION */}
      <section className="talks section" id="talks" aria-labelledby="talks-title">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">{TALKS_DATA.eyebrow}</p>
            <h2 className="h2 split" id="talks-title">
              <SplitWords text={TALKS_DATA.titleStart} italicPart={TALKS_DATA.titleItalic} />
            </h2>
            <p className="sec-sub reveal">{TALKS_DATA.sub}</p>
          </div>

          <div className="voyage">
            <div className="route" aria-hidden="true">
              <div className="route-port route-port-start on">
                <span className="route-dot" />
                <span className="route-label">Before lunch</span>
              </div>

              <svg className="route-svg" viewBox="0 0 778 96" fill="none" preserveAspectRatio="none">
                <path
                  className="route-base"
                  d="M24 58 C 210 14, 340 86, 540 36 C 640 12, 710 42, 754 48"
                  strokeWidth="1.5"
                  strokeDasharray="4 6"
                />
                <path
                  className="route-done"
                  d="M24 58 C 210 14, 340 86, 540 36 C 640 12, 710 42, 754 48"
                  strokeWidth="2"
                />
              </svg>

              <div className="route-ship">
                <svg width="44" height="20" viewBox="0 0 44 20" fill="none">
                  <path d="M2 14H38L42 9H6L2 14Z" fill="#0B1A2B" />
                  <path d="M12 9V5H28V9" stroke="#C9A86A" strokeWidth="1.4" />
                </svg>
              </div>

              <div className="route-port route-port-end">
                <span className="route-dot" />
                <span className="route-label">After lunch</span>
              </div>
            </div>

            <div className="talk-grid">
              {TALKS_DATA.talks.map((talk) => {
                const isOpen = Boolean(expandedTalks[talk.id]);
                return (
                  <article className="talk reveal" id={talk.id} key={talk.id}>
                    <div className="talk-img">
                      <TalkIllustration theme={talk.theme} />
                    </div>
                    <div className="talk-body">
                      <p className="talk-meta">{talk.meta}</p>
                      <h3 className="talk-title">{talk.title}</h3>
                      <p className="talk-dek">{talk.dek}</p>
                      <blockquote className="talk-ex">{talk.excerpt}</blockquote>

                      {isOpen && (
                        <div className="talk-full">
                          {talk.fullParagraphs.map((p, idx) => (
                            <p key={idx}>{p}</p>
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
                        <span>{isOpen ? 'Close the full talk' : 'Read the full talk'}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="double reveal">
            <div>
              <p className="double-k">{TALKS_DATA.doubleBanner.kicker}</p>
              <p className="double-t">
                {TALKS_DATA.doubleBanner.titleStart}
                <em>{TALKS_DATA.doubleBanner.titleItalic}</em>
              </p>
            </div>
            <a
              className="btn btn-ivory"
              href="#book"
              data-talk="double"
              onClick={(e) => scrollToSection(e, '#book', true)}
            >
              {TALKS_DATA.doubleBanner.cta}
            </a>
          </div>
        </div>
      </section>

      {/* 5. LETTER / CUNARD QUOTE SECTION */}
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

      {/* 6. REEL SECTION WITH EMBEDDED VIMEO CRUISE VIDEO */}
      <section className="reel section" id="reel" aria-labelledby="reel-title">
        <div className="wrap">
          <div className="sec-head sec-head-row">
            <div>
              <p className="eyebrow">{REEL_DATA.eyebrow}</p>
              <h2 className="h2 split" id="reel-title">
                <SplitWords text={REEL_DATA.titleStart} italicPart={REEL_DATA.titleItalic} />
              </h2>
            </div>
            <p className="sec-sub reveal">{REEL_DATA.sub}</p>
          </div>

          <div className="reel-frame">
            <iframe
              className="reel-vimeo"
              src={REEL_DATA.vimeoEmbedUrl}
              title="Mark Zinder Cruise Ship Keynote Reel"
              allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* 7. QUOTES / TESTIMONIALS */}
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

      {/* 8. UPCOMING SAILING BOARDING PASS */}
      <section className="sailing section" id="sailing" aria-labelledby="sailing-title">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">{SAILING_DATA.eyebrow}</p>
            <h2 className="h2 split" id="sailing-title">
              <SplitWords text={SAILING_DATA.title} />
            </h2>
          </div>

          <article className="pass reveal-card">
            <div className="pass-img">
              <svg viewBox="0 0 400 380" fill="none" aria-hidden="true">
                <rect width="400" height="380" fill="#0B1A2B" />
                <path
                  d="M274 72 A38 38 0 1 0 322 118 A30 30 0 1 1 274 72 Z"
                  fill="#C9A86A"
                />
                <g className="pass-ship">
                  <path d="M128 228 H258 L272 210 H142 L128 228 Z" fill="#F4EFE6" />
                  <path d="M164 210 V192 H234 V210" stroke="#C9A86A" strokeWidth="2" />
                </g>
                <line x1="0" y1="242" x2="400" y2="242" stroke="#C9A86A" strokeOpacity="0.6" />
                <polyline
                  points="0,276 60,268 120,278 180,268 240,278 300,268 360,278 400,270"
                  stroke="rgba(244,239,230,0.3)"
                  strokeWidth="1.4"
                  fill="none"
                />
                <polyline
                  points="0,308 70,300 140,310 210,300 280,310 350,300 400,308"
                  stroke="rgba(201,168,106,0.35)"
                  strokeWidth="1.4"
                  fill="none"
                />
              </svg>
            </div>

            <div className="pass-main">
              <p className="pass-k">{SAILING_DATA.passKicker}</p>
              <h3 className="pass-ship-name">{SAILING_DATA.shipName}</h3>

              <dl className="pass-dl">
                {SAILING_DATA.details.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>

              <span className="stamp">{SAILING_DATA.stamp}</span>
            </div>

            <div className="pass-stub">
              <p className="stub-k">{SAILING_DATA.stubKicker}</p>
              <p className="stub-t">
                {SAILING_DATA.stubTitleStart}
                <em>{SAILING_DATA.stubTitleItalic}</em>
              </p>
              <a
                className="btn btn-navy"
                href="#book"
                onClick={(e) => scrollToSection(e, '#book')}
              >
                {SAILING_DATA.stubCta}
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* 9. BOOK MARK SECTION */}
      <section className="book" id="book" aria-labelledby="book-title">
        <div className="wrap book-grid">
          <div className="book-copy">
            <p className="eyebrow eyebrow-dark">{BOOK_DATA.eyebrow}</p>
            <h2 className="h2 split" id="book-title">
              <SplitWords text={BOOK_DATA.titleStart} italicPart={BOOK_DATA.titleItalic} />
            </h2>
            <p className="book-sub reveal">{BOOK_DATA.sub}</p>
            <ul className="book-list reveal">
              {BOOK_DATA.slots.map((slot) => (
                <li key={slot}>{slot}</li>
              ))}
            </ul>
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
                <span>Cruise line or ship</span>
                <input
                  type="text"
                  name="ship"
                  placeholder="e.g. Queen Victoria"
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
              <span>Target sailing dates</span>
              <input
                type="text"
                name="dates"
                placeholder="e.g. Oct 2026 Mediterranean"
                value={formState.dates}
                onChange={(e) => setFormState({ ...formState, dates: e.target.value })}
              />
            </label>

            <fieldset className="chips">
              <legend>Talks of interest</legend>
              <div className="chip-row">
                {BOOK_DATA.talkChips.map((chip) => (
                  <label className="chip" key={chip.id} htmlFor={chip.id}>
                    <input
                      id={chip.id}
                      type="checkbox"
                      checked={Boolean(selectedChips[chip.id])}
                      onChange={() => toggleChip(chip.id)}
                    />
                    <span>{chip.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <label>
              <span>Notes</span>
              <textarea
                name="message"
                rows={3}
                placeholder="Sea-day count, theatre capacity, or guest profile..."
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
