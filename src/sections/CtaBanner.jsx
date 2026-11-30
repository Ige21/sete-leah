import { BIZ, waUrl } from '../data/business';
import { PhoneIcon, WhatsAppIcon } from '../components/Icons.jsx';
import './CtaBanner.css';

export default function CtaBanner() {
  return (
    <section className="cta-band">
      <img src="/images/challenger-drive.jpg" alt="" loading="lazy" />
      <div className="cta-inner container">
        <div>
          <span className="cta-small">Sell · Swap · Finance · Rent</span>
          <h2>
            Got a car in mind? <br />
            <span>We&apos;ll make it happen.</span>
          </h2>
        </div>
        <div className="cta-actions">
          <a className="btn dark" href={`tel:${BIZ.phone}`}>
            <PhoneIcon /> {BIZ.phoneDisplay}
          </a>
          <a className="btn dark" href={waUrl()} target="_blank" rel="noreferrer">
            <WhatsAppIcon /> WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}
