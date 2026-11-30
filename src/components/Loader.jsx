import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PRELOAD } from '../data/home';
import './Loader.css';

// Speedometer: the needle sweeps up as the photos load, then the screen slides away.
const ARC = 293; // length of the 240° gauge arc (radius 70)

export default function Loader({ onDone }) {
  const root = useRef(null);
  const [speed, setSpeed] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const v = { p: 0 };
    const draw = () => {
      if (cancelled) return;
      setSpeed(Math.round(v.p * 220));
      gsap.set('.ld-fill', { strokeDashoffset: ARC * (1 - v.p) });
      gsap.set('.ld-needle', { rotate: -120 + v.p * 240 });
    };
    const ctx = gsap.context(() => {
      gsap.from('.ld-gauge, .ld-brand', { opacity: 0, y: 20, duration: 0.6, stagger: 0.1 });
      const crawl = gsap.to(v, { p: 0.7, duration: 2.2, ease: 'power2.out', onUpdate: draw });

      const loaded = Promise.all(
        PRELOAD.map(
          (src) =>
            new Promise((res) => {
              const im = new Image();
              im.onload = im.onerror = res;
              im.src = src;
            }),
        ),
      );
      Promise.race([loaded, new Promise((r) => setTimeout(r, 9000))]).then(() => {
        if (cancelled) return;
        crawl.kill();
        gsap
          .timeline({ onComplete: onDone })
          .to(v, { p: 1, duration: 0.7, ease: 'power3.in', onUpdate: draw })
          .to('.ld-inner', { scale: 1.06, opacity: 0, duration: 0.4 }, '+=0.15')
          .to(root.current, { xPercent: 100, skewX: -8, duration: 0.8, ease: 'expo.in' }, '-=0.15');
      });
    }, root);
    return () => {
      cancelled = true;
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="loader" ref={root}>
      <div className="ld-inner">
        <svg className="ld-gauge" viewBox="0 0 200 170" aria-hidden="true">
          <defs>
            <linearGradient id="ldGold" x1="0" x2="1">
              <stop offset="0" stopColor="#9c7019" />
              <stop offset="0.6" stopColor="#d6a63a" />
              <stop offset="1" stopColor="#f6dc8c" />
            </linearGradient>
          </defs>
          {/* ticks */}
          {Array.from({ length: 13 }, (_, i) => {
            const a = ((-210 + i * 20) * Math.PI) / 180;
            return <line key={i} x1={100 + Math.cos(a) * 70} y1={100 + Math.sin(a) * 70} x2={100 + Math.cos(a) * 62} y2={100 + Math.sin(a) * 62} className="ld-tick" />;
          })}
          <path className="ld-track" d="M 39.4 135 A 70 70 0 1 1 160.6 135" />
          <path className="ld-fill" d="M 39.4 135 A 70 70 0 1 1 160.6 135" stroke="url(#ldGold)" strokeDasharray={ARC} strokeDashoffset={ARC} />
          <g className="ld-needle" style={{ transformOrigin: '100px 100px', transform: 'rotate(-120deg)' }}>
            <line x1="100" y1="100" x2="100" y2="44" />
          </g>
          <circle cx="100" cy="100" r="6" className="ld-hub" />
        </svg>
        <div className="ld-speed">
          {speed}
          <small>km/h</small>
        </div>
        <div className="ld-brand">
          <b className="gold-text">Sete Leah</b> · Starting engine
        </div>
      </div>
    </div>
  );
}
