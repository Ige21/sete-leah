import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MAKES, BODIES, INVENTORY } from '../data/inventory';
import { SearchIcon } from '../components/Icons.jsx';
import './SearchBar.css';

const PRICES = [
  { label: 'Any price', value: '' },
  { label: 'Up to ₦20M', value: '20' },
  { label: 'Up to ₦25M', value: '25' },
  { label: 'Up to ₦35M', value: '35' },
  { label: 'Up to ₦45M', value: '45' },
];

// Dealer-style quick search → opens the inventory with filters applied.
export default function SearchBar() {
  const navigate = useNavigate();
  const [make, setMake] = useState('');
  const [body, setBody] = useState('');
  const [max, setMax] = useState('');

  const count = INVENTORY.filter((c) => (!make || c.make === make) && (!body || c.body === body) && (!max || c.price <= Number(max))).length;

  const submit = (e) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (make) p.set('make', make);
    if (body) p.set('body', body);
    if (max) p.set('max', max);
    navigate(`/inventory${p.toString() ? `?${p}` : ''}`);
  };

  return (
    <form className="searchbar" onSubmit={submit}>
      <div className="sb-title">
        <span>Find your</span>
        <strong>next car</strong>
      </div>
      <label className="field">
        <span>Make</span>
        <select value={make} onChange={(e) => setMake(e.target.value)}>
          <option value="">All makes</option>
          {MAKES.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Body type</span>
        <select value={body} onChange={(e) => setBody(e.target.value)}>
          <option value="">All types</option>
          {BODIES.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Max price</span>
        <select value={max} onChange={(e) => setMax(e.target.value)}>
          {PRICES.map((p) => (
            <option key={p.label} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>
      </label>
      <button className="btn sb-go" type="submit">
        <SearchIcon /> Search {count} car{count === 1 ? '' : 's'}
      </button>
    </form>
  );
}
