import { useEffect, useRef, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import Loader from './components/Loader.jsx';
import Nav from './components/Nav.jsx';
import Cursor from './components/Cursor.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Inventory from './pages/Inventory.jsx';
import './App.css';

gsap.registerPlugin(ScrollTrigger);
if (import.meta.env.DEV) window.ScrollTrigger = ScrollTrigger;

export default function App() {
  const [ready, setReady] = useState(false);
  const { pathname } = useLocation();
  const curtain = useRef(null);
  const first = useRef(true);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09 });
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('locked', !ready);
    if (ready) window.__lenis?.start();
    else window.__lenis?.stop();
  }, [ready]);

  // page change: back to top + the curtain lifts away
  useEffect(() => {
    window.__lenis?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
    if (first.current) first.current = false;
    else gsap.fromTo(curtain.current, { yPercent: 0 }, { yPercent: -100, duration: 1, ease: 'expo.inOut' });
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return (
    <>
      {!ready && <Loader onDone={() => setReady(true)} />}
      <div className="curtain" ref={curtain} aria-hidden="true" />
      <Cursor />
      <Nav />
      <Routes>
        <Route path="/" element={<Home ready={ready} />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="*" element={<Home ready={ready} />} />
      </Routes>
      <Footer />
    </>
  );
}
