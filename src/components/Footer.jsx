import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { HEADER_NAV, SITE_META } from '../data/siteContent';

export default function Footer({ lenisRef }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNav = (e, href) => {
    e.preventDefault();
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
    <footer className="footer">
      <div className="wrap">
        <p className="foot-word">
          Mark <em>Zinder</em>
        </p>

        <div className="foot-row">
          <p className="foot-tag">{SITE_META.tagline}</p>

          <nav className="foot-nav" aria-label="Footer">
            {HEADER_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNav(e, item.href)}
              >
                {item.label}
              </a>
            ))}
            <a href="#book" onClick={(e) => handleNav(e, '#book')}>
              Contact Mark
            </a>
            <Link to="/cruise-ship-speaking">Cruise Page</Link>
          </nav>

          <p className="foot-loc">{SITE_META.location}</p>

          <div className="socials">
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="https://www.youtube.com" target="_blank" rel="noreferrer">
              YouTube
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer">
              X
            </a>
          </div>
        </div>

        <p className="foot-small">
          &copy; {new Date().getFullYear()} {SITE_META.speakerName} &amp; Associates. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
