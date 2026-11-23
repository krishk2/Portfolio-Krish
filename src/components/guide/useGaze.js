// src/components/guide/useGaze.js
// Makes the avatar's eyes look at the pointer, in whole "pixel" steps so it stays true to pixel art.
// Writes --ex (-1..1, steps of 0.5) and --ey (-1, 0, 1) onto the element.
// - mouse: follows the cursor
// - touch: follows the finger (taps and scroll drags)
// - idle (or touch-only devices): glances around on its own every few seconds
// - `gaze` prop overrides everything, e.g. look at the speech bubble
import { useEffect } from 'react';

const step = (v, s) => Math.round(v / s) * s;
const clamp = (v) => Math.max(-1, Math.min(1, v));

export function useGaze(ref, gaze) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const set = (ex, ey) => {
      el.style.setProperty('--ex', String(step(clamp(ex), 0.5)));
      el.style.setProperty('--ey', String(step(clamp(ey), 1)));
    };

    if (gaze) {
      set(gaze.x, gaze.y);
      return;
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let px = 0;
    let py = 0;
    let lastInput = 0;
    let glanceTimer;

    const look = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      // eyes sit ~49% across, ~30% down the sprite
      const cx = r.left + r.width * 0.49;
      const cy = r.top + r.height * 0.3;
      // how far the pointer must be for a full look; smaller on phones so taps read clearly
      const reach = Math.max(110, Math.min(r.width * 1.2, window.innerWidth * 0.33));
      set((px - cx) / reach, (py - cy) / (reach * 0.8));
    };
    const onPoint = (x, y) => {
      px = x;
      py = y;
      lastInput = performance.now();
      if (!raf) raf = requestAnimationFrame(look);
    };
    const onPointer = (e) => onPoint(e.clientX, e.clientY);
    const onTouch = (e) => {
      const t = e.touches[0];
      if (t) onPoint(t.clientX, t.clientY);
    };

    // when nobody has moved for a while, glance around: side, centre, up, centre…
    const glance = () => {
      if (performance.now() - lastInput > 2500) {
        const options = [
          [-1, 0], [1, 0], [0, 0], [0, 0], [-0.5, -1], [0.5, -1], [1, 1], [-1, 1],
        ];
        const [x, y] = options[(Math.random() * options.length) | 0];
        set(x, y);
      }
      glanceTimer = setTimeout(glance, 1800 + Math.random() * 2600);
    };

    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('pointerdown', onPointer, { passive: true });
    window.addEventListener('touchstart', onTouch, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });
    if (!reduced) glanceTimer = setTimeout(glance, 2000);

    return () => {
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('pointerdown', onPointer);
      window.removeEventListener('touchstart', onTouch);
      window.removeEventListener('touchmove', onTouch);
      clearTimeout(glanceTimer);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref, gaze?.x, gaze?.y, gaze]);
}
