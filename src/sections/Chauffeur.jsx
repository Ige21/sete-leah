import { useState } from 'react';
import { OCCASIONS } from '../data/home';
import BookingForm from './BookingForm.jsx';
import './Chauffeur.css';

// Rentals & chauffeur: tabs for each occasion with a big photo, booking form underneath.
export default function Chauffeur() {
  const [active, setActive] = useState(0);
  const occ = OCCASIONS[active];

  return (
    <section className="chauffeur" id="chauffeur">
      <div className="container">
        <div className="sec-head" data-reveal>
          <div>
            <span className="label">Rentals &amp; chauffeur</span>
            <h2 className="h-lg">
              Sit back. <span className="gold-text">We drive.</span>
            </h2>
          </div>
          <p className="lede">Self-drive rentals, cars with a driver, or a full chauffeur service: for one trip, one day or the whole week.</p>
        </div>

        <div className="ch-tabs" role="tablist" data-reveal>
          {OCCASIONS.map((o, i) => (
            <button key={o.key} role="tab" aria-selected={i === active} className={i === active ? 'on' : ''} onClick={() => setActive(i)}>
              <span>0{i + 1}</span>
              {o.label}
            </button>
          ))}
        </div>

        <div className="ch-panel" data-reveal>
          {OCCASIONS.map((o, i) => (
            <img key={o.key} src={o.photo} alt={o.label} className={i === active ? 'on' : ''} loading="lazy" />
          ))}
          <div className="ch-info" key={occ.key}>
            <h3>{occ.label}</h3>
            <p>{occ.text}</p>
          </div>
        </div>

        <BookingForm />
      </div>
    </section>
  );
}
