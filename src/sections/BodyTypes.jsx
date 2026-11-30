import { Link } from 'react-router-dom';
import { BODIES, INVENTORY } from '../data/inventory';
import { BODY_PHOTOS } from '../data/home';
import { ArrowIcon } from '../components/Icons.jsx';
import './BodyTypes.css';

export default function BodyTypes() {
  return (
    <section className="bodies container">
      <div className="sec-head" data-reveal>
        <div>
          <span className="label">Browse</span>
          <h2 className="h-lg">
            Shop by <span className="gold-text">body type</span>
          </h2>
        </div>
        <Link to="/inventory" className="link-arrow">
          All cars <ArrowIcon />
        </Link>
      </div>
      <div className="body-grid">
        {BODIES.map((b) => {
          const n = INVENTORY.filter((c) => c.body === b).length;
          return (
            <Link to={`/inventory?body=${b}`} className="body-card" key={b} data-reveal data-cursor="Shop">
              <img src={BODY_PHOTOS[b]} alt="" loading="lazy" />
              <div className="body-info">
                <h3>{b}</h3>
                <span>
                  {n} in stock <ArrowIcon />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
