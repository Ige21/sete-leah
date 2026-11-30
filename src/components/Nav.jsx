import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { BIZ } from '../data/business';
import { scrollToId } from '../lib/scroll';
import { Logo, PhoneIcon } from './Icons.jsx';
import './Nav.css';

const SECTIONS = [
  { label: 'Rentals', id: 'chauffeur' },
  { label: 'Chauffeur', id: 'book' },
  { label: 'Finance', id: 'finance' },
  { label: 'Pre-order', id: 'preorder' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id) => {
    setOpen(false);
    if (pathname !== '/') {
      navigate('/');
      setTimeout(() => scrollToId(id), 700);
    } else scrollToId(id);
  };

  return (
    <>
      <div className="topbar">
        <span>Lagos-based · Vehicle sales · Rentals · Chauffeur</span>
        <span>
<span className="tb-long">Car swap &amp; car finance available · </span>
          Call <a href={`tel:${BIZ.phone}`}>{BIZ.phoneDisplay}</a>
        </span>
      </div>
      <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <Link to="/" onClick={() => setOpen(false)} aria-label="Sete Leah home">
          <Logo />
        </Link>
        <nav className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/inventory">Buy a car</NavLink>
          {SECTIONS.map((s) => (
            <button key={s.id} onClick={() => go(s.id)}>
              {s.label}
            </button>
          ))}
        </nav>
        <div className="nav-right">
          <a className="nav-phone" href={`tel:${BIZ.phone}`}>
            <span className="nav-phone-icon">
              <PhoneIcon />
            </span>
            <span>
              <small>Call us</small>
              {BIZ.phoneDisplay}
            </span>
          </a>
          <button className="btn nav-book" onClick={() => go('book')}>
            Book now
          </button>
          <button className={`nav-burger ${open ? 'open' : ''}`} onClick={() => setOpen((o) => !o)} aria-label="Menu">
            <i />
            <i />
            <i />
          </button>
        </div>
      </header>

      <div className={`nav-sheet ${open ? 'open' : ''}`}>
        <Link to="/" onClick={() => setOpen(false)}>
          Home
        </Link>
        <Link to="/inventory" onClick={() => setOpen(false)}>
          Buy a car
        </Link>
        {SECTIONS.map((s) => (
          <button key={s.id} onClick={() => go(s.id)}>
            {s.label}
          </button>
        ))}
        <a className="btn nav-sheet-call" href={`tel:${BIZ.phone}`}>
          <PhoneIcon /> {BIZ.phoneDisplay}
        </a>
      </div>
    </>
  );
}
