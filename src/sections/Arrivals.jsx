import { Link, useNavigate } from 'react-router-dom';
import { INVENTORY } from '../data/inventory';
import CarCard from '../components/CarCard.jsx';
import { ArrowIcon } from '../components/Icons.jsx';
import './Arrivals.css';

// "Latest arrivals" grid of dealer cards.
export default function Arrivals() {
  const navigate = useNavigate();
  return (
    <section className="arrivals container" id="lot">
      <div className="sec-head" data-reveal>
        <div>
          <span className="label">In stock now</span>
          <h2 className="h-lg">
            Latest <span className="gold-text">arrivals</span>
          </h2>
        </div>
        <p className="lede">Real cars, real prices. Every car can be swapped or financed. Tap one for full specs.</p>
      </div>
      <div className="arrivals-grid">
        {INVENTORY.slice(0, 6).map((c) => (
          <div data-reveal key={c.id}>
            <CarCard car={c} onOpen={() => navigate(`/inventory?car=${c.id}`)} />
          </div>
        ))}
      </div>
      <div className="arrivals-more" data-reveal>
        <Link to="/inventory" className="btn">
          View all {INVENTORY.length} cars <ArrowIcon />
        </Link>
      </div>
    </section>
  );
}
