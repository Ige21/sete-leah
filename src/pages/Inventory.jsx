import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import gsap from 'gsap';
import { INVENTORY, MAKES, findCar, DEFAULT_FILTERS } from '../data/inventory';
import CarCard from '../components/CarCard.jsx';
import CarDrawer from '../components/CarDrawer.jsx';
import Filters from '../components/Filters.jsx';
import { ArrowIcon } from '../components/Icons.jsx';
import './Inventory.css';

const SORTS = {
  featured: { label: 'Featured', fn: () => 0 },
  priceAsc: { label: 'Price: low to high', fn: (a, b) => a.price - b.price },
  priceDesc: { label: 'Price: high to low', fn: (a, b) => b.price - a.price },
  newest: { label: 'Newest first', fn: (a, b) => b.year - a.year },
};

export default function Inventory() {
  const root = useRef(null);
  const [params, setParams] = useSearchParams();
  // the home-page search bar sends ?make=&body=&max=
  const [filters, setFilters] = useState(() => ({
    ...DEFAULT_FILTERS,
    makes: params.get('make') ? [params.get('make')] : [],
    bodies: params.get('body') ? [params.get('body')] : [],
    price: params.get('max') ? [DEFAULT_FILTERS.price[0], Math.min(Number(params.get('max')), DEFAULT_FILTERS.price[1])] : DEFAULT_FILTERS.price,
  }));
  const [sort, setSort] = useState('featured');
  const [sheet, setSheet] = useState(false);
  const active = findCar(params.get('car'));

  const results = useMemo(() => {
    const f = filters;
    return INVENTORY.filter(
      (c) =>
        (!f.makes.length || f.makes.includes(c.make)) &&
        (!f.bodies.length || f.bodies.includes(c.body)) &&
        (!f.conditions.length || f.conditions.includes(c.condition)) &&
        c.price >= f.price[0] &&
        c.price <= f.price[1] &&
        c.year >= f.minYear,
    ).sort(SORTS[sort].fn);
  }, [filters, sort]);

  const openCar = (id) => {
    const next = new URLSearchParams(params);
    if (id) next.set('car', id);
    else next.delete('car');
    setParams(next);
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.inv-title .h-line > span', { yPercent: 110, duration: 1.2, stagger: 0.1, ease: 'expo.out', delay: 0.15 });
    }, root);
    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.car-card', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.05, ease: 'power3.out' });
    }, root);
    return () => ctx.revert();
  }, [results]);

  const makeCounts = MAKES.map((m) => [m, INVENTORY.filter((c) => c.make === m).length]);

  return (
    <main className="inventory container" ref={root}>
      <header className="inv-head">
        <img className="inv-banner" src="/images/challenger-grey.jpg" alt="" />
        <span className="label">Updated weekly · Lagos</span>
        <h1 className="h-xl inv-title">
          <span className="h-line">
            <span>Cars for</span>
          </span>
          <span className="h-line">
            <span className="gold-text">sale.</span>
          </span>
        </h1>
        <div className="inv-brands">
          <button className={!filters.makes.length ? 'on' : ''} onClick={() => setFilters((f) => ({ ...f, makes: [] }))}>
            All <sup>{INVENTORY.length}</sup>
          </button>
          {makeCounts.map(([m, n]) => (
            <button key={m} className={filters.makes.length === 1 && filters.makes[0] === m ? 'on' : ''} onClick={() => setFilters((f) => ({ ...f, makes: [m] }))}>
              {m} <sup>{n}</sup>
            </button>
          ))}
        </div>
      </header>

      <div className="inv-layout">
        <aside className={`inv-filters ${sheet ? 'open' : ''}`}>
          <div className="inv-sheet-head">
            <strong>Filters</strong>
            <button onClick={() => setSheet(false)} aria-label="Close filters">
              ✕
            </button>
          </div>
          <Filters value={filters} onChange={setFilters} />
          <button className="btn inv-sheet-done" onClick={() => setSheet(false)}>
            Show {results.length} car{results.length === 1 ? '' : 's'}
          </button>
        </aside>

        <div className="inv-main">
          <div className="inv-bar">
            <span>
              <strong>{results.length}</strong> car{results.length === 1 ? '' : 's'} available
            </span>
            <div className="inv-bar-right">
              <button className="btn outline inv-filter-btn" onClick={() => setSheet(true)}>
                Filters
              </button>
              <label className="field inv-sort">
                <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort">
                  {Object.entries(SORTS).map(([k, s]) => (
                    <option key={k} value={k}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {results.length ? (
            <div className="inv-grid">
              {results.map((c) => (
                <CarCard key={c.id} car={c} onOpen={() => openCar(c.id)} />
              ))}
            </div>
          ) : (
            <div className="inv-empty">
              <h3 className="h-md">
                No match <span className="gold-text">yet.</span>
              </h3>
              <p className="lede">Try widening your filters, or let us source it for you from the US.</p>
              <button className="btn outline" onClick={() => setFilters(DEFAULT_FILTERS)}>
                Clear filters
              </button>
            </div>
          )}

          <div className="inv-cta">
            <div>
              <h3>
                Want something <em>specific?</em>
              </h3>
              <p>We pre-order from the US to your exact spec, with swap and finance options.</p>
            </div>
            <Link to="/#preorder" className="btn dark">
              Pre-order a car <ArrowIcon />
            </Link>
          </div>
          <p className="inv-note">Listing photos are illustrative. Ask us for real photos and videos of each car. Specs are typical for the model and year.</p>
        </div>
      </div>

      {active && <CarDrawer key={active.id} car={active} onClose={() => openCar(null)} />}
    </main>
  );
}
