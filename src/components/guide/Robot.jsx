// src/components/guide/Robot.jsx
// Pixel-art assistant robot, drawn from character maps as crisp SVG squares.
// - LED eyes follow the pointer (useGaze) or a forced `gaze`
// - `waving` raises the right arm and waves it
import { useRef } from 'react';
import { useGaze } from './useGaze';
import styles from './Robot.module.css';

const COLORS = {
  k: '#0b1020', // outline
  w: '#e3ebf5', // body
  g: '#9fb0c4', // shade
  d: '#0f1a2b', // visor
  a: '#fbbf24', // antenna bulb
  p: '#7c5cff', // chest panel
  c: '#00e5ff', // lights
  m: '#56677d', // grille
};

// 16 wide; eyes are drawn separately so they can move
const BODY = [
  '.......aa.......',
  '.......kk.......',
  '...kkkkkkkkkk...',
  '..kwwwwwwwwwwk..',
  '..kwddddddddwk..',
  '.gkwddddddddwkg.',
  '.gkwddddddddwkg.',
  '..kwddddddddwk..',
  '..kwwwmmmmwwwk..',
  '..kgwwwwwwwwgk..',
  '...kkkkkkkkkk...',
  '......kggk......',
  '..kkkkkkkkkkkk..',
  '.kwwwwwwwwwwwwk.',
  '.kwwwppppppwwwk.',
  '.kwwwpcppcpwwwk.',
  '.kwwwppppppwwwk.',
  '.kgwwwwwwwwwwgk.',
  '.kggggggggggggk.',
  '..kkkkkkkkkkkk..',
];

// arm, drawn hanging down from the shoulder pivot at its top centre
const ARM = ['kk', 'kw', 'kw', 'kw', 'kg', 'cc'];

function Pixels({ map, x0 = 0, y0 = 0 }) {
  const rects = [];
  map.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (ch !== '.') rects.push(<rect key={`${x}-${y}`} x={x0 + x} y={y0 + y} width="1.02" height="1.02" fill={COLORS[ch]} />);
    });
  });
  return rects;
}

export default function Robot({ waving = false, gaze = null, className = '' }) {
  const ref = useRef(null);
  useGaze(ref, gaze);

  return (
    <div ref={ref} className={`${styles.robot} ${waving ? styles.waving : ''} ${className}`}>
      <svg viewBox="-3 -1 22 22" shapeRendering="crispEdges" className={styles.svg} role="img" aria-label="Krish's assistant robot">
        {/* left arm, resting */}
        <g className={styles.armL}>
          <Pixels map={ARM} x0={-1} y0={13} />
        </g>
        <Pixels map={BODY} />
        <rect x="7" y="0" width="2" height="1" className={styles.bulb} fill={COLORS.a} />
        {/* LED eyes */}
        <g className={styles.eyes}>
          <rect x="5" y="5" width="2" height="2" fill={COLORS.c} />
          <rect x="9" y="5" width="2" height="2" fill={COLORS.c} />
        </g>
        {/* right arm: pivots at the shoulder, swings up to wave */}
        <g className={styles.armR}>
          <Pixels map={ARM} x0={15} y0={13} />
        </g>
      </svg>
    </div>
  );
}
