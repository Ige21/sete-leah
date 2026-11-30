import { FEATURES } from '../data/home';
import { CardIcon, ShieldIcon, SteeringIcon, SwapIcon } from '../components/Icons.jsx';
import './FeatureStrip.css';

const ICONS = { shield: ShieldIcon, swap: SwapIcon, card: CardIcon, steering: SteeringIcon };

export default function FeatureStrip() {
  return (
    <section className="features container">
      {FEATURES.map((f) => {
        const Icon = ICONS[f.icon];
        return (
          <div className="feature" key={f.title} data-reveal>
            <span className="feature-icon">
              <Icon />
            </span>
            <div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          </div>
        );
      })}
    </section>
  );
}
