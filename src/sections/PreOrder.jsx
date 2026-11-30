import { PREORDER_STEPS } from '../data/home';
import { PRE_ORDERS } from '../data/inventory';
import { waUrl } from '../data/business';
import { WhatsAppIcon } from '../components/Icons.jsx';
import './PreOrder.css';

// US pre-order: 4-step timeline with a gold track, plus what's currently on order.
export default function PreOrder() {
  return (
    <section className="preorder container" id="preorder">
      <div className="po-top">
        <div className="po-head" data-reveal>
          <span className="label">Pre-order from the US</span>
          <h2 className="h-lg">
            Your exact car, <span className="gold-text">shipped to Lagos.</span>
          </h2>
          <p className="lede">Can&apos;t find the spec you want on the lot? We source it from the US and handle everything until it&apos;s in your driveway.</p>
        </div>
        <div className="po-current" data-reveal>
          <span>Currently on pre-order</span>
          {PRE_ORDERS.map((p) => (
            <figure key={p.name}>
              {p.photo ? <img src={p.photo} alt="" loading="lazy" /> : <i>US</i>}
              <figcaption>{p.name}</figcaption>
            </figure>
          ))}
          <a className="btn" href={waUrl("Hello Sete Leah, I'd like to pre-order a car from the US.")} target="_blank" rel="noreferrer">
            <WhatsAppIcon /> Start a pre-order
          </a>
        </div>
      </div>

      <ol className="po-track">
        {PREORDER_STEPS.map((s, i) => (
          <li key={s.title} data-reveal>
            <span className="po-num">0{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
