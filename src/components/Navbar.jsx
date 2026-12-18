import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { HEADER_NAV, SITE_META } from '../data/siteContent';

export default function Navbar({ lenisRef }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const scrollToTarget = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);

    if (location.pathname !== '/') {
      navigate('/' + href);
      return;
    }

    const el = document.querySelector(href);
    if (!el) return;

    if (lenisRef?.current) {
      lenisRef.current.scrollTo(el, { offset: -20 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header
        className={`site-header ${scrolled ? 'scrolled' : ''}`}
        id="top-bar"
      >
        <div className="bar">
          <a
            className="brand"
            href="#top"
            onClick={(e) => scrollToTarget(e, '#top')}
            aria-label="Mark Zinder Home"
          >
            <span className="brand-mark">{SITE_META.initials}</span>
            <span className="brand-name">{SITE_META.speakerName}</span>
          </a>

          <nav className="nav" aria-label="Primary">
            {HEADER_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => scrollToTarget(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            className="btn btn-small btn-brass nav-cta"
            href="#book"
            onClick={(e) => scrollToTarget(e, '#book')}
          >
            Contact Mark
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className="menu" id="menu" hidden={!menuOpen}>
        <nav aria-label="Mobile">
          {HEADER_NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => scrollToTarget(e, item.href)}
            >
              <small>{item.num}</small>
              {item.label}
            </a>
          ))}
          <a href="#book" onClick={(e) => scrollToTarget(e, '#book')}>
            <small>03</small>Contact Mark
          </a>
        </nav>
        <p className="menu-foot">{SITE_META.tagline}</p>
      </div>
    </>
  );
}
