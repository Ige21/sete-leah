import { carName } from '../data/inventory';
import { naira, waUrl } from '../data/business';
import { ArrowIcon, EngineIcon, FuelIcon, GearIcon, WhatsAppIcon } from './Icons.jsx';
import './CarCard.css';

// Dealer-style listing card: photo, condition badge, gold price tag, spec icons.
export default function CarCard({ car: c, onOpen }) {
  return (
    <article className="car-card" onClick={onOpen} data-cursor="View">
      <div className="cc-media">
        <img src={c.photos[0]} alt={carName(c)} loading="lazy" />
        {c.photos[1] && <img className="cc-alt" src={c.photos[1]} alt="" loading="lazy" />}
        <span className="cc-tag">{c.condition}</span>
        <span className="cc-price">{naira(c.price)}</span>
      </div>
      <div className="cc-body">
        <span className="cc-year">
          {c.year} · {c.make}
        </span>
        <h3>
          {c.model} {c.trim && <em>{c.trim}</em>}
        </h3>
        <ul className="cc-specs">
          <li>
            <EngineIcon /> {c.engine.split(' (')[0].replace(' or ', '/')}
          </li>
          <li>
            <GearIcon /> {c.transmission.replace(' automatic', ' auto')}
          </li>
          <li>
            <FuelIcon /> {c.fuel}
          </li>
        </ul>
        <div className="cc-actions">
          <button
            className="btn cc-view"
            onClick={(e) => {
              e.stopPropagation();
              onOpen();
            }}
          >
            View details <ArrowIcon />
          </button>
          <a
            className="cc-wa"
            href={waUrl(`Hello Sete Leah, is the ${carName(c)} (${naira(c.price)}) still available?`)}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label="Ask on WhatsApp"
          >
            <WhatsAppIcon />
          </a>
        </div>
      </div>
    </article>
  );
}
