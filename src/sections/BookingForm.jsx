import { useState } from 'react';
import { OCCASIONS, FLEET } from '../data/home';
import { waUrl } from '../data/business';
import { WhatsAppIcon } from '../components/Icons.jsx';
import './BookingForm.css';

const SERVICES = ['Chauffeur', 'Rental (self-drive)', 'Rental with driver'];

// Collects the booking details and opens WhatsApp with them pre-typed.
export default function BookingForm() {
  const [service, setService] = useState(SERVICES[0]);
  const [f, setF] = useState({ occasion: OCCASIONS[0].label, vehicle: FLEET[0], date: '', time: '', pickup: '', dropoff: '', name: '' });
  const [error, setError] = useState('');
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!f.date || !f.pickup.trim()) {
      setError('Add a date and pickup location so we can confirm availability.');
      return;
    }
    setError('');
    const msg = [
      `Hello Sete Leah, I'd like to book: ${service}.`,
      `Occasion: ${f.occasion}`,
      `Vehicle: ${f.vehicle}`,
      `Date: ${f.date}${f.time ? ` at ${f.time}` : ''}`,
      `Pickup: ${f.pickup.trim()}`,
      f.dropoff.trim() ? `Destination: ${f.dropoff.trim()}` : '',
      f.name.trim() ? `Name: ${f.name.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    window.open(waUrl(msg), '_blank');
  };

  return (
    <form className="booking" id="book" onSubmit={submit} noValidate data-reveal>
      <div className="bk-head">
        <h3>
          Book a <em>ride.</em>
        </h3>
        <div className="chips bk-service">
          {SERVICES.map((s) => (
            <button type="button" key={s} className={s === service ? 'on' : ''} onClick={() => setService(s)}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="bk-grid">
        <label className="field">
          <span>Occasion</span>
          <select value={f.occasion} onChange={set('occasion')}>
            {OCCASIONS.map((o) => (
              <option key={o.key}>{o.label}</option>
            ))}
            <option>Other</option>
          </select>
        </label>
        <label className="field">
          <span>Vehicle</span>
          <select value={f.vehicle} onChange={set('vehicle')}>
            {FLEET.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Date</span>
          <input type="date" value={f.date} onChange={set('date')} />
        </label>
        <label className="field">
          <span>Time</span>
          <input type="time" value={f.time} onChange={set('time')} />
        </label>
        <label className="field">
          <span>Pickup</span>
          <input value={f.pickup} onChange={set('pickup')} placeholder="e.g. Lekki Phase 1" />
        </label>
        <label className="field">
          <span>Destination</span>
          <input value={f.dropoff} onChange={set('dropoff')} placeholder="e.g. MMIA Terminal 2" />
        </label>
        <label className="field">
          <span>Your name</span>
          <input value={f.name} onChange={set('name')} placeholder="Optional" autoComplete="name" />
        </label>
        <button className="btn bk-submit" type="submit">
          <WhatsAppIcon /> Request booking
        </button>
      </div>
      <p className={`bk-note ${error ? 'err' : ''}`}>{error || 'We reply on WhatsApp with availability and a quote.'}</p>
    </form>
  );
}
