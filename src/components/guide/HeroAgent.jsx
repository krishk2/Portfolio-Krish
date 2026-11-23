// src/components/guide/HeroAgent.jsx
// Hero intro, after the boot screen:
//   robot  : a teleport beam drops in a pixel robot that waves "Hi! I'm Krish's Assistant"
//   push   : pixel-art Krish pops up and bumps the robot; sparks fly and the robot is knocked
//            into a glass guide sphere that floats to the corner
//   ready  : Krish glances at the sphere, the agent orbit spins up, the sphere offers the tour
// Click the stage during the intro to skip it. Reduced-motion users go straight to `ready`.
import { useEffect, useRef, useState } from 'react';
import Avatar from './Avatar';
import AgentBot from './AgentBot';
import SpeechBubble from './SpeechBubble';
import { usePointerTilt } from './usePointerTilt';
import { GREETING, INTRO } from './guideScript';
import styles from './Guide.module.css';

const LOOK_AT_ORB = { x: -1, y: -1 };
const LOOK_AT_KRISH = { x: 0, y: 1 }; // robot looks down as Krish rises underneath

const NODES = [
  { label: 'RAG', color: '#00e5ff' },
  { label: 'VOICE', color: '#a78bfa' },
  { label: 'VISION', color: '#fbbf24' },
  { label: 'TOOLS', color: '#f472b6' },
];

// impact sparks: direction (in % of the spark layer) and colour
const SPARKS = [
  [-70, -40, '#00e5ff'], [-55, -75, '#fbbf24'], [-20, -90, '#a78bfa'], [-85, 5, '#f472b6'],
  [-40, 45, '#00e5ff'], [10, -70, '#fbbf24'], [-95, -60, '#a78bfa'], [-10, 60, '#00e5ff'],
  [25, -35, '#f472b6'], [-65, 70, '#fbbf24'],
];

export default function HeroAgent({ isReady = true }) {
  const stageRef = useRef(null);
  const timers = useRef([]);
  const [phase, setPhase] = useState('hidden'); // hidden | robot | push | ready
  const [impact, setImpact] = useState(false);
  const [greet, setGreet] = useState(false);
  const [lookAtOrb, setLookAtOrb] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  usePointerTilt(stageRef, { range: 600 });

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));
  const clearAll = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const settle = (fromSkip = false) => {
    clearAll();
    setGreet(false);
    setImpact(true);
    setPhase('ready');
    setLookAtOrb(true);
    later(() => setLookAtOrb(false), 1500);
    later(() => setShowBubble(true), fromSkip ? 200 : 450);
  };

  useEffect(() => {
    clearAll();
    // reset (also runs when "Replay intro" hides the hero behind the boot screen)
    setPhase('hidden');
    setImpact(false);
    setGreet(false);
    setShowBubble(false);
    if (!isReady) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      settle(true);
      return clearAll;
    }

    later(() => setPhase('robot'), 250);
    later(() => setGreet(true), 950);
    later(() => {
      setGreet(false);
      setPhase('push');
    }, 3300);
    later(() => setImpact(true), 3300 + 230); // Krish's hair reaches the robot
    later(() => settle(), 3300 + 1150);
    return clearAll;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isReady]);

  const skip = () => {
    if (phase === 'robot' || phase === 'push') settle(true);
  };

  const startTour = () => {
    setShowBubble(false);
    window.dispatchEvent(new CustomEvent('guide:tour'));
  };

  const krishClass =
    phase === 'push' ? styles.krishPop : phase === 'ready' ? styles.krishIn : styles.krishHidden;
  const botPos = impact ? styles.botOrb : styles.botCenter;

  return (
    <div
      className={`${styles.heroAgent} ${phase !== 'hidden' ? styles.ready : ''} ${styles[`p_${phase}`] || ''}`}
      ref={stageRef}
      onClick={skip}
      title={phase === 'robot' || phase === 'push' ? 'Click to skip' : undefined}
    >
      <div className={styles.scene}>
        <div className={styles.world}>
          <div className={`${styles.orbit} ${phase === 'ready' ? '' : styles.orbitOff}`} aria-hidden="true">
            <div className={styles.orbitSpin}>
              <span className={styles.orbitRing} />
              {NODES.map((n, i) => (
                <span key={n.label} className={styles.nodeSlot} style={{ '--a': `${(360 / NODES.length) * i}deg` }}>
                  <span className={styles.node} style={{ '--c': n.color }}>
                    <span className={styles.nodeDot} />
                    {n.label}
                  </span>
                </span>
              ))}
            </div>
          </div>

          <div className={`${styles.heroAvatar} ${krishClass}`}>
            <Avatar mood={phase === 'push' ? 'wave' : 'idle'} gaze={lookAtOrb ? LOOK_AT_ORB : null} />
          </div>
        </div>
      </div>

      {/* teleport beam the robot arrives in */}
      <span className={`${styles.beam} ${phase === 'robot' ? styles.beamOn : ''}`} aria-hidden="true" />

      {/* the assistant: robot first, then sealed in the guide sphere */}
      <div className={`${styles.botSlot} ${botPos}`} data-hero-orb>
        <div className={`${styles.botInner} ${impact && phase === 'push' ? styles.hit : ''}`}>
          <AgentBot inOrb={impact} waving={phase === 'robot'} gaze={phase === 'push' && !impact ? LOOK_AT_KRISH : null} />
        </div>
      </div>

      {impact && phase === 'push' && (
        <span className={styles.sparks} aria-hidden="true">
          {SPARKS.map(([dx, dy, c], i) => (
            <span key={i} style={{ '--dx': `${dx}px`, '--dy': `${dy}px`, '--c': c, animationDelay: `${i * 12}ms` }} />
          ))}
        </span>
      )}

      {greet && <SpeechBubble className={styles.greetBubble} line={GREETING} />}

      {showBubble && (
        <SpeechBubble
          className={styles.heroBubble}
          line={INTRO}
          onClose={() => setShowBubble(false)}
          buttons={[
            { label: 'Take the tour →', primary: true, onClick: startTour },
            { label: 'Skip', onClick: () => setShowBubble(false) },
          ]}
        />
      )}
    </div>
  );
}
