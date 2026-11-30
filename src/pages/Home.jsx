import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from '../sections/Hero.jsx';
import FeatureStrip from '../sections/FeatureStrip.jsx';
import BodyTypes from '../sections/BodyTypes.jsx';
import Arrivals from '../sections/Arrivals.jsx';
import Showroom3D from '../sections/Showroom3D.jsx';
import Services from '../sections/Services.jsx';
import Chauffeur from '../sections/Chauffeur.jsx';
import FinanceSwap from '../sections/FinanceSwap.jsx';
import PreOrder from '../sections/PreOrder.jsx';
import CtaBanner from '../sections/CtaBanner.jsx';
import { useReveal } from '../hooks/useReveal';
import { useMagnetic } from '../hooks/useMagnetic';
import { scrollToId } from '../lib/scroll';

export default function Home({ ready }) {
  const root = useRef(null);
  const { hash } = useLocation();
  useReveal(root);
  useMagnetic(root);

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const t = setTimeout(refresh, 500);
    window.addEventListener('load', refresh);
    return () => {
      clearTimeout(t);
      window.removeEventListener('load', refresh);
    };
  }, []);

  // links like /#finance from other pages
  useEffect(() => {
    if (hash && ready) {
      const t = setTimeout(() => scrollToId(hash.slice(1)), 700);
      return () => clearTimeout(t);
    }
  }, [hash, ready]);

  return (
    <main ref={root}>
      <Hero ready={ready} />
      <FeatureStrip />
      <BodyTypes />
      <Arrivals />
      <Showroom3D />
      <Services />
      <Chauffeur />
      <FinanceSwap />
      <PreOrder />
      <CtaBanner />
    </main>
  );
}
