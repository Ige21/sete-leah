import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { carName } from '../data/inventory';
import { naira, waUrl } from '../data/business';
import { financePlan, formatNaira, FINANCE_DEFAULTS } from '../lib/finance';
import { WhatsAppIcon } from './Icons.jsx';
import './CarDrawer.css';

// Slide-in panel from the right with the full spec sheet for one car.
export default function CarDrawer({ car: c, onClose }) {
  const root = useRef(null);
  const [photo, setPhoto] = useState(0);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  function close() {
    gsap
      .timeline({ onComplete: () => onCloseRef.current() })
      .to('.cd-panel', { xPercent: 100, duration: 0.5, ease: 'expo.in' })
      .to('.cd-backdrop', { opacity: 0, duration: 0.3 }, '-=0.2');
  }

  useEffect(() => {
    window.__lenis?.stop();
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => {
      window.__lenis?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cd-backdrop', { opacity: 0, duration: 0.4 });
      gsap.from('.cd-panel', { xPercent: 100, duration: 0.8, ease: 'expo.out' });
      gsap.from('.cd-specs > div', { opacity: 0, y: 10, stagger: 0.03, duration: 0.5, delay: 0.3 });
    }, root);
    return () => ctx.revert();
  }, []);

  const plan = financePlan({ price: c.price, ...FINANCE_DEFAULTS });
  const name = carName(c);
  const specs = [
    ['Year', c.year],
    ['Body', c.body],
    ['Engine', c.engine],
    ['Transmission', c.transmission],
    ['Drive', c.drive],
    ['Fuel', c.fuel],
    ['Seats', c.seats],
    ['Condition', c.condition],
    ['Mileage', 'On request'],
  ];

  return (
    <div className="cd" ref={root} role="dialog" aria-modal="true" aria-label={name} data-lenis-prevent>
      <div className="cd-backdrop" onClick={close} />
      <aside className="cd-panel">
        <button className="cd-close" onClick={close} aria-label="Close">
          ✕
        </button>

        <div className="cd-gallery">
          {c.photos.map((p, i) => (
            <img key={p} src={p} alt={name} className={i === photo ? 'on' : ''} />
          ))}
        </div>
        {c.photos.length > 1 && (
          <div className="cd-thumbs">
            {c.photos.map((p, i) => (
              <button key={p} className={i === photo ? 'on' : ''} onClick={() => setPhoto(i)} aria-label={`Photo ${i + 1}`}>
                <img src={p} alt="" />
              </button>
            ))}
          </div>
        )}

        <div className="cd-body">
          <span className="cd-note">{c.note}</span>
          <h2>
            {c.year} {c.make} {c.model} {c.trim && <em>{c.trim}</em>}
          </h2>
          <div className="cd-price">{naira(c.price)}</div>

          <div className="cd-finance">
            From <strong>{formatNaira(plan.monthly)}/month</strong> with {FINANCE_DEFAULTS.depositPct}% down over {FINANCE_DEFAULTS.months} months*
            <Link to={`/?car=${c.id}#finance`}>Adjust</Link>
          </div>

          <div className="cd-specs">
            {specs.map(([k, v]) => (
              <div key={k}>
                <span>{k}</span>
                <b>{v}</b>
              </div>
            ))}
          </div>

          <div className="cd-actions">
            <a className="btn" href={waUrl(`Hello Sete Leah, I'd like to book an inspection for the ${name} (${naira(c.price)}).`)} target="_blank" rel="noreferrer">
              <WhatsAppIcon /> Book an inspection
            </a>
            <a className="btn outline" href={waUrl(`Hello Sete Leah, I'd like to swap my car for the ${name}.`)} target="_blank" rel="noreferrer">
              Swap my car for this
            </a>
          </div>
          <p className="cd-small">*Indicative finance estimate. Photos are illustrative. Ask for real photos &amp; video of this car.</p>
        </div>
      </aside>
    </div>
  );
}
