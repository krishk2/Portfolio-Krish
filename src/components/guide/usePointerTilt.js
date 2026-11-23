// src/components/guide/usePointerTilt.js
// Writes --mx / --my (-1..1, pointer position relative to the element's centre) onto the element.
// Mouse moves and touches (taps / scroll drags) both drive it; reduced-motion users get a still pose.
import { useEffect } from 'react';

export function usePointerTilt(ref, { range = 500, enabled = true } = {}) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    let px = 0;
    let py = 0;
    const apply = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const mx = Math.max(-1, Math.min(1, (px - cx) / range));
      const my = Math.max(-1, Math.min(1, (py - cy) / range));
      el.style.setProperty('--mx', mx.toFixed(3));
      el.style.setProperty('--my', my.toFixed(3));
    };
    const onMove = (e) => {
      px = e.clientX;
      py = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onTouch = (e) => {
      const t = e.touches[0];
      if (t) onMove(t);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('touchstart', onTouch, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('touchstart', onTouch);
      window.removeEventListener('touchmove', onTouch);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref, range, enabled]);
}
