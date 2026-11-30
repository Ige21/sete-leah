import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { BIZ, waUrl } from '../data/business';
import { useMagnetic } from '../hooks/useMagnetic';
import { InstagramIcon, Logo, PhoneIcon, WhatsAppIcon } from './Icons.jsx';
import './Footer.css';

const YEAR = new Date().getFullYear();

export default function Footer() {
  const root = useRef(null);
  useMagnetic(root);

  return (
    <footer className="footer container" ref={root}>
      <div className="ft-cta">
        <h2 className="display">
          Ready to
          <br />
          <em>drive?</em>
        </h2>
        <div className="ft-actions">
          <a className="btn magnetic" href={waUrl()} target="_blank" rel="noreferrer">
            <WhatsAppIcon /> Chat on WhatsApp
          </a>
          <a className="btn light magnetic" href={`tel:${BIZ.phone}`}>
            <PhoneIcon /> {BIZ.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="ft-grid">
        <div>
          <Logo className="ft-logo" />
          <p>Vehicle sales, rentals &amp; chauffeur service. Reliable transport for commutes &amp; events.</p>
        </div>
        <div>
          <h5>Visit</h5>
          <p>{BIZ.location}</p>
          <p className="ft-muted">Viewing by appointment. DM to book.</p>
        </div>
        <div>
          <h5>Explore</h5>
          <Link to="/inventory">Buy a car</Link>
          <Link to="/#chauffeur">Rentals &amp; chauffeur</Link>
          <Link to="/#finance">Finance &amp; swap</Link>
          <Link to="/#preorder">Pre-order from the US</Link>
        </div>
        <div>
          <h5>Follow</h5>
          <a href={BIZ.instagram} target="_blank" rel="noreferrer" className="ft-ig">
            <InstagramIcon /> {BIZ.handle}
          </a>
        </div>
      </div>

      <div className="ft-bottom">
        <span>© {YEAR} Sete Leah — Sales &amp; Rental Service</span>
        <span>Lagos, Nigeria</span>
      </div>
    </footer>
  );
}
