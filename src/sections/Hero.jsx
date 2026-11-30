import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { HERO_SLIDES } from '../data/home';
import { findCar } from '../data/inventory';
import { naira, waUrl } from '../data/business';
import { ArrowIcon, ChevronIcon, EngineIcon, FuelIcon, GearIcon, WhatsAppIcon } from '../components/Icons.jsx';
import SearchBar from './SearchBar.jsx';
import './Hero.css';

const SLIDES = HERO_SLIDES.map((s) => ({ ...s, car: findCar(s.id) }));
const DURATION = 6.5;

// Full-screen car slider: diagonal wipe between cars, Ken Burns zoom, price + specs, progress bars.
export default function Hero({ ready }) {
  const root = useRef(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const busy = useRef(false);

  const go = useCallback(
    (next) => {
      if (busy.current || next === index) return;
      busy.current = true;
      const slides = root.current.querySelectorAll('.hs-slide');
      const incoming = slides[next];
      gsap.set(incoming, { zIndex: 3, clipPath: 'polygon(100% 0, 140% 0, 120% 100%, 100% 100%)' });
      gsap
        .timeline({
          onComplete: () => {
            gsap.set(slides, { zIndex: 1 });
            gsap.set(incoming, { zIndex: 2 });
            busy.current = false;
          },
        })
        .to(incoming, { clipPath: 'polygon(-20% 0, 100% 0, 100% 100%, -40% 100%)', duration: 1.1, ease: 'expo.inOut' })
        .fromTo(incoming.querySelector('img'), { xPercent: 6 }, { xPercent: 0, duration: 1.6, ease: 'expo.out' }, 0);
      gsap.set(incoming.querySelector('img'), { scale: 1.24 }); // Ken Burns then eases it back
      setIndex(next);
    },
    [index],
  );

  // auto-advance
  useEffect(() => {
    if (!ready || paused) return;
    const t = setTimeout(() => go((index + 1) % SLIDES.length), DURATION * 1000);
    return () => clearTimeout(t);
  }, [index, ready, paused, go]);

  // text for the active slide slides in
  useEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hs-copy.on .hs-in',
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.07, ease: 'expo.out', delay: 0.35 },
      );
      gsap.fromTo('.hs-copy.on .hs-year', { xPercent: 20, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 1.4, ease: 'expo.out', delay: 0.2 });
    }, root);
    return () => ctx.revert();
  }, [index, ready]);

  // slow Ken Burns on the active photo
  useEffect(() => {
    const img = root.current.querySelectorAll('.hs-slide img')[index];
    const tw = gsap.to(img, { scale: 1.16, duration: DURATION + 2, ease: 'none' });
    return () => tw.kill();
  }, [index]);

  return (
    <section className="hero" ref={root} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="hs-stage">
        {SLIDES.map((s, i) => (
          <div className="hs-slide" key={s.id} style={{ zIndex: i === 0 ? 2 : 1 }}>
            <img src={s.photo} alt={`${s.car.year} ${s.car.make} ${s.car.model}`} style={{ objectPosition: s.pos }} />
          </div>
        ))}
        <div className="hs-shade" />
        <div className="hs-stripes" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      </div>

      {SLIDES.map((s, i) => {
        const c = s.car;
        return (
          <div className={`hs-copy container ${i === index ? 'on' : ''}`} key={s.id} aria-hidden={i !== index}>
            <span className="hs-year" aria-hidden="true">
              {c.year}
            </span>
            <div className="hs-mask">
              <span className="hs-in label">
                In stock · {c.condition}
              </span>
            </div>
            <div className="hs-mask">
              <span className="hs-in hs-make">
                {c.year} {c.make}
              </span>
            </div>
            <div className="hs-mask">
              <h1 className="hs-in hs-model">
                {c.model} {c.trim && <em className="gold-text">{c.trim}</em>}
              </h1>
            </div>
            <div className="hs-mask">
              <div className="hs-in hs-specs">
                <span>
                  <EngineIcon /> {c.engine.split(' (')[0]}
                </span>
                <span>
                  <GearIcon /> {c.transmission}
                </span>
                <span>
                  <FuelIcon /> {c.fuel}
                </span>
              </div>
            </div>
            <div className="hs-mask">
              <div className="hs-in hs-buy">
                <div className="hs-price">
                  <small>Price</small>
                  <strong className="gold-text">{naira(c.price)}</strong>
                </div>
                <Link to={`/inventory?car=${c.id}`} className="btn" tabIndex={i === index ? 0 : -1}>
                  View details <ArrowIcon />
                </Link>
                <a
                  className="btn outline"
                  href={waUrl(`Hello Sete Leah, I'd like to book an inspection for the ${c.year} ${c.make} ${c.model} (${naira(c.price)}).`)}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={i === index ? 0 : -1}
                >
                  <WhatsAppIcon /> Book inspection
                </a>
              </div>
            </div>
          </div>
        );
      })}

      <div className="hs-controls container">
        <div className="hs-bars">
          {SLIDES.map((s, i) => (
            <button key={s.id} className={i === index ? 'on' : ''} onClick={() => go(i)} aria-label={`Show ${s.car.model}`}>
              <span>0{i + 1}</span>
              <b>{s.car.model}</b>
              <i>
                <em style={i === index && ready && !paused ? { animationDuration: `${DURATION}s` } : undefined} />
              </i>
            </button>
          ))}
        </div>
        <div className="hs-arrows">
          <button onClick={() => go((index - 1 + SLIDES.length) % SLIDES.length)} aria-label="Previous car">
            <ChevronIcon style={{ transform: 'scaleX(-1)' }} />
          </button>
          <button onClick={() => go((index + 1) % SLIDES.length)} aria-label="Next car">
            <ChevronIcon />
          </button>
        </div>
      </div>

      <div className="hero-search container">
        <SearchBar />
      </div>
    </section>
  );
}
