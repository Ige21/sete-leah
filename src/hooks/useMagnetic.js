import { useEffect } from 'react';
import gsap from 'gsap';

// Buttons with the `magnetic` class gently follow the cursor (desktop only).
export function useMagnetic(ref) {
  useEffect(() => {
    if (!ref.current || !window.matchMedia('(hover: hover)').matches) return;
    const els = [...ref.current.querySelectorAll('.magnetic')];
    const offs = els.map((el) => {
      const move = (e) => {
        const r = el.getBoundingClientRect();
        gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4 });
      };
      const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      return () => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
      };
    });
    return () => offs.forEach((f) => f());
  });
}
