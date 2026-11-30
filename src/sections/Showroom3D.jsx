import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CarRing } from '../three/CarRing';
import { RING_IDS } from '../data/home';
import { findCar } from '../data/inventory';
import { naira } from '../data/business';
import { ArrowIcon } from '../components/Icons.jsx';
import './Showroom3D.css';

const RING = RING_IDS.map(findCar);

// The whole lot on a 3D turntable — drag to spin, tap the front car to open it.
export default function Showroom3D() {
  const root = useRef(null);
  const stage = useRef(null);
  const ring = useRef(null);
  const navigate = useNavigate();
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    try {
      const r = new CarRing(stage.current, {
        photos: RING.map((c) => c.photos[0]),
        paper: [0.07, 0.063, 0.055],
        onChange: setActive,
        onSelect: (i) => navigate(`/inventory?car=${RING[i].id}`),
        onHover: (i) => {
          if (stage.current) stage.current.dataset.cursor = i >= 0 ? 'View' : 'Drag';
        },
      });
      ring.current = r;
      return () => r.dispose();
    } catch {
      setFailed(true);
    }
  }, [navigate]);

  const car = RING[active];

  return (
    <section className="showroom3d" ref={root}>
      <div className="s3-head container" data-reveal>
        <span className="label">360° showroom</span>
        <h2 className="h-lg">
          Spin <span className="gold-text">the lot</span>
        </h2>
      </div>
      <div className={`s3-stage ${failed ? 'fallback' : ''}`} ref={stage} data-cursor="Drag">
        {failed && <img src={car.photos[0]} alt="" />}
      </div>
      <div className="s3-floor" aria-hidden="true" />
      <div className="s3-caption container">
        <div className="s3-count">
          <b>{String(active + 1).padStart(2, '0')}</b>/{String(RING.length).padStart(2, '0')}
        </div>
        <div className="s3-car" key={car.id}>
          <span>
            {car.year} {car.make}
          </span>
          <strong>
            {car.model} {car.trim}
          </strong>
        </div>
        <div className="s3-price gold-text">{naira(car.price)}</div>
        <Link to={`/inventory?car=${car.id}`} className="btn">
          Details <ArrowIcon />
        </Link>
      </div>
      <p className="s3-hint">Drag to spin · tap the front car to open it</p>
    </section>
  );
}
