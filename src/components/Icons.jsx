import { useState } from 'react';

const base = { viewBox: '0 0 24 24', 'aria-hidden': true };
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };

export const KeyIcon = (p) => (
  <svg {...base} {...stroke} {...p}>
    <circle cx="7.5" cy="15.5" r="4.5" />
    <path d="M10.7 12.3 20 3M16 7l3 3M14 9l2 2" />
  </svg>
);
export const ArrowIcon = (p) => (
  <svg {...base} {...stroke} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const ChevronIcon = (p) => (
  <svg {...base} {...stroke} {...p}>
    <path d="m9 6 6 6-6 6" />
  </svg>
);
export const PhoneIcon = (p) => (
  <svg {...base} {...stroke} {...p}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
  </svg>
);
export const InstagramIcon = (p) => (
  <svg {...base} {...stroke} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);
export const WhatsAppIcon = (p) => (
  <svg {...base} fill="currentColor" {...p}>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.2-.3-.2-.5-.3Z" />
  </svg>
);
export const EngineIcon = (p) => (
  <svg {...base} {...stroke} {...p}>
    <path d="M4 10v6M4 13h2M6 9h3l1-2h4v2h3l2 3v5h-3l-1 2H9l-2-2H6z" />
  </svg>
);
export const GearIcon = (p) => (
  <svg {...base} {...stroke} {...p}>
    <circle cx="5" cy="5" r="2" />
    <circle cx="12" cy="5" r="2" />
    <circle cx="19" cy="5" r="2" />
    <circle cx="5" cy="19" r="2" />
    <circle cx="12" cy="19" r="2" />
    <path d="M5 7v10M12 7v10M19 7v5H5" />
  </svg>
);
export const FuelIcon = (p) => (
  <svg {...base} {...stroke} {...p}>
    <path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M4 10h10M14 8l3 2v7a1.5 1.5 0 0 0 3 0V9l-3-3" />
  </svg>
);
export const CalendarIcon = (p) => (
  <svg {...base} {...stroke} {...p}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M16 3v4M8 3v4M3 11h18" />
  </svg>
);
export const ShieldIcon = (p) => (
  <svg {...base} {...stroke} {...p}>
    <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);
export const SwapIcon = (p) => (
  <svg {...base} {...stroke} {...p}>
    <path d="M4 8h14l-4-4M20 16H6l4 4" />
  </svg>
);
export const CardIcon = (p) => (
  <svg {...base} {...stroke} {...p}>
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <path d="M2 10h20M6 15h4" />
  </svg>
);
export const SteeringIcon = (p) => (
  <svg {...base} {...stroke} {...p}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="2.5" />
    <path d="M3.5 10.5 9.6 11.5M20.5 10.5l-6.1 1M12 14.5V21" />
  </svg>
);
export const SearchIcon = (p) => (
  <svg {...base} {...stroke} {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

// Uses /logo.png (their real logo) when it exists, otherwise a gold wordmark.
export function Logo({ className = '' }) {
  const [hasImage, setHasImage] = useState(true);
  return (
    <span className={`logo ${className}`}>
      {hasImage ? (
        <img src="/logo.png" alt="Sete Leah" className="logo-img" onError={() => setHasImage(false)} />
      ) : (
        <>
          <span className="logo-badge">
            <KeyIcon />
          </span>
          <span className="logo-word">
            <b className="gold-text">Sete Leah</b>
            <small>Sales &amp; Rental Service</small>
          </span>
        </>
      )}
    </span>
  );
}
