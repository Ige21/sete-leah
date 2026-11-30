import { Link } from 'react-router-dom';
import { SERVICES } from '../data/home';
import { scrollToId } from '../lib/scroll';
import { ArrowIcon } from '../components/Icons.jsx';
import './Services.css';

export default function Services() {
  return (
    <section className="services container" id="services">
      <div className="sec-head" data-reveal>
        <div>
          <span className="label">What we do</span>
          <h2 className="h-lg">
            Buy. Rent. <span className="gold-text">Ride.</span>
          </h2>
        </div>
      </div>
      <div className="sv-grid">
        {SERVICES.map((s, i) => (
          <article className="sv-card" key={s.key} data-reveal>
            <img src={s.photo} alt="" loading="lazy" />
            <span className="sv-num">0{i + 1}</span>
            <div className="sv-body">
              <span className="sv-kicker">{s.kicker}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              {s.cta.to ? (
                <Link to={s.cta.to} className="link-arrow">
                  {s.cta.label} <ArrowIcon />
                </Link>
              ) : (
                <button className="link-arrow" onClick={() => scrollToId(s.cta.hash)}>
                  {s.cta.label} <ArrowIcon />
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
