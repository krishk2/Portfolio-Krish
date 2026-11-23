// src/components/guide/Avatar.jsx
// Pixel-art Krish (src/assets/krish-pixel.png, background removed).
// The eyes are rebuilt in code on top of the sprite: an eye-white "socket" covers the
// drawn pupil, and a pixel pupil inside it moves in whole-pixel steps (see useGaze).
// Blink lids and a talking mouth are pixel overlays too.
// mood: 'idle' | 'talk' | 'wave'    gaze: optional {x, y} in -1..1 to force where it looks
import { useRef } from 'react';
import sprite from '../../assets/krish-pixel.png';
import { useGaze } from './useGaze';
import styles from './Avatar.module.css';

export default function Avatar({ mood = 'idle', className = '', glow = true, gaze = null }) {
  const ref = useRef(null);
  useGaze(ref, gaze);

  return (
    <div ref={ref} className={`${styles.avatar} ${styles[mood] || ''} ${className}`}>
      {glow && <span className={styles.glow} aria-hidden="true" />}
      <div className={styles.figure}>
        <img src={sprite} alt="Pixel-art portrait of Krishna Koushik" className={styles.sprite} draggable="false" />
        <span className={`${styles.socket} ${styles.socketL}`} aria-hidden="true">
          <span className={styles.pupil} />
        </span>
        <span className={`${styles.socket} ${styles.socketR}`} aria-hidden="true">
          <span className={styles.pupil} />
        </span>
        <span className={`${styles.lid} ${styles.lidL}`} aria-hidden="true" />
        <span className={`${styles.lid} ${styles.lidR}`} aria-hidden="true" />
        <span className={styles.mouth} aria-hidden="true" />
      </div>
    </div>
  );
}
