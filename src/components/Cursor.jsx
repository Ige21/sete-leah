import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import './Cursor.css';

// Soft dot that grows into a labelled disc over anything with data-cursor="Label".
export default function Cursor() {
  const el = useRef(null);
  const [label, setLabel] = useState('');

  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    const xTo = gsap.quickTo(el.current, 'x', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(el.current, 'y', { duration: 0.45, ease: 'power3.out' });
    const move = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };
    const over = (e) => {
      const t = e.target.closest('[data-cursor]');
      setLabel(t ? t.dataset.cursor : '');
      el.current.classList.toggle('link', !t && !!e.target.closest('a, button'));
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerover', over);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
    };
  }, []);

  return (
    <div className={`cursor ${label ? 'labelled' : ''}`} ref={el} aria-hidden="true">
      <span>{label}</span>
    </div>
  );
}
