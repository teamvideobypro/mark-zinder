import React, { useEffect, useRef } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CruiseShipPage from './pages/CruiseShipPage';

gsap.registerPlugin(ScrollTrigger);

function ScrollHandler({ lenisRef }) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el && lenisRef.current) {
          lenisRef.current.scrollTo(el, { offset: -20 });
        } else if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 80);
    } else if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname, hash, lenisRef]);

  return null;
}

export default function App() {
  const lenisRef = useRef(null);

  useEffect(() => {
    document.documentElement.classList.add('js', 'anim', 'lenis', 'lenis-smooth');

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
      document.documentElement.classList.remove('lenis', 'lenis-smooth');
    };
  }, []);

  return (
    <BrowserRouter>
      <ScrollHandler lenisRef={lenisRef} />
      <Navbar lenisRef={lenisRef} />

      <Routes>
        <Route path="/" element={<HomePage lenisRef={lenisRef} />} />
        <Route path="/cruise-ship-speaking" element={<CruiseShipPage />} />
        <Route path="*" element={<HomePage lenisRef={lenisRef} />} />
      </Routes>

      <Footer lenisRef={lenisRef} />
    </BrowserRouter>
  );
}
