// src/components/guide/DockGuide.jsx
// Once the hero scrolls away, the assistant's sphere docks bottom-right.
// - shows the info for whichever section is on screen, updating as the reader scrolls (either way)
// - runs the guided tour when the hero's "Take the tour" is pressed
// - tap the avatar to reopen; "Hide guide" remembers the choice
import { useCallback, useEffect, useRef, useState } from 'react';
import AgentBot from './AgentBot';
import SpeechBubble from './SpeechBubble';
import { SECTIONS, TOUR, TOUR_END, IDLE } from './guideScript';
import styles from './Guide.module.css';

const STORE_KEY = 'krish-guide-hidden';
// bubble is to the left on desktop, above on phones
const GAZE_LEFT = { x: -1, y: 0 };
const GAZE_UP = { x: -0.5, y: -1 };
const AUTO_CLOSE_MS = 9000;

const readHidden = () => {
  try {
    return localStorage.getItem(STORE_KEY) === '1';
  } catch {
    return false;
  }
};
const writeHidden = (v) => {
  try {
    if (v) localStorage.setItem(STORE_KEY, '1');
    else localStorage.removeItem(STORE_KEY);
  } catch {
    /* storage unavailable: just don't remember */
  }
};

const scrollToId = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

export default function DockGuide() {
  const [docked, setDocked] = useState(false); // hero out of view
  const [hidden, setHidden] = useState(readHidden);
  const [line, setLine] = useState(null);
  const [tourStep, setTourStep] = useState(null); // null | index into TOUR | TOUR.length (end)
  const [mood, setMood] = useState('idle');
  const [narrow] = useState(() => window.matchMedia('(max-width: 600px)').matches);
  const dockBtnRef = useRef(null);
  const tourRef = useRef(null);
  const hiddenRef = useRef(hidden);
  const activeRef = useRef(null); // section currently on screen
  const skipScroll = useRef(false); // tour step came from the reader scrolling, don't scroll again
  const tourScrolling = useRef(false); // tour is smooth-scrolling; ignore sections passed on the way
  const tourScrollTimer = useRef(null);
  const closeTimer = useRef(null);
  useEffect(() => {
    tourRef.current = tourStep;
  }, [tourStep]);
  useEffect(() => {
    hiddenRef.current = hidden;
  }, [hidden]);

  const say = useCallback((l) => {
    clearTimeout(closeTimer.current);
    setLine(l);
    if (l?.mood === 'wave') {
      setMood('wave');
      setTimeout(() => setMood((m) => (m === 'wave' ? 'idle' : m)), 1800);
    }
  }, []);

  const close = useCallback(() => {
    clearTimeout(closeTimer.current);
    setLine(null);
    setTourStep(null);
  }, []);

  // hero visibility -> dock / undock
  useEffect(() => {
    const hero = document.querySelector('main > section');
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setDocked(!e.isIntersecting), { threshold: 0.15 });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  // when it docks, the sphere flies from its spot in the hero down to the corner
  useEffect(() => {
    if (!docked || hidden) return;
    const to = dockBtnRef.current;
    const from = document.querySelector('[data-hero-orb]');
    if (!to || !from || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const f = from.getBoundingClientRect();
    const t = to.getBoundingClientRect();
    if (!f.width || !t.width) return;
    const dx = f.left + f.width / 2 - (t.left + t.width / 2);
    const dy = f.top + f.height / 2 - (t.top + t.height / 2);
    to.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(${f.width / t.width})`, offset: 0 },
        { transform: `translate(${dx * 0.35}px, ${dy * 0.25}px) scale(1.15) rotate(-20deg)`, offset: 0.55 },
        { transform: 'none', offset: 1 },
      ],
      { duration: 850, easing: 'cubic-bezier(0.2, 0.9, 0.3, 1)' }
    );
  }, [docked, hidden]);

  // follow whichever section the reader is in: every time it changes (scrolling down OR back up),
  // the bubble switches to that section's info. Debounced so a fast fling doesn't flash every line.
  useEffect(() => {
    const ids = Object.keys(SECTIONS);
    let raf = 0;
    let settle;

    const current = () => {
      const probe = window.innerHeight * 0.4;
      let id = null;
      for (const sid of ids) {
        const el = document.getElementById(sid);
        if (el && el.getBoundingClientRect().top <= probe) id = sid;
      }
      // the last section can be too short to reach the probe line: count "scrolled to the bottom"
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom && id) id = ids[ids.length - 1];
      return id;
    };

    const onSectionChange = (id) => {
      if (hiddenRef.current) return;
      if (!id) {
        // back up in the hero: the hero has its own bubble
        if (tourRef.current === null) setLine(null);
        return;
      }
      if (tourRef.current !== null && tourRef.current >= TOUR.length) {
        // tour already finished: scrolling on means free roam again
        tourRef.current = null;
        setTourStep(null);
      }
      if (tourRef.current !== null) {
        // ignore the sections we pass through while the tour is scrolling for us
        if (tourScrolling.current) return;
        const idx = TOUR.indexOf(id);
        if (idx !== -1 && idx !== tourRef.current) {
          skipScroll.current = true; // reader is already there
          setTourStep(idx);
        }
        return;
      }
      say({ ...SECTIONS[id], id });
    };

    const check = () => {
      raf = 0;
      const id = current();
      if (id === activeRef.current) return;
      activeRef.current = id;
      clearTimeout(settle);
      settle = setTimeout(() => onSectionChange(id), 350);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    check(); // page may load already scrolled (refresh / anchor link)
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
      clearTimeout(settle);
    };
  }, [say]);

  // tour start (from the hero bubble)
  useEffect(() => {
    const onTour = () => {
      if (hidden) {
        setHidden(false);
        writeHidden(false);
      }
      setTourStep(0);
    };
    window.addEventListener('guide:tour', onTour);
    return () => window.removeEventListener('guide:tour', onTour);
  }, [hidden]);

  // each tour step: scroll there and speak
  useEffect(() => {
    if (tourStep === null) return;
    if (tourStep >= TOUR.length) {
      say(TOUR_END);
      return;
    }
    const id = TOUR[tourStep];
    activeRef.current = id;
    if (skipScroll.current) {
      skipScroll.current = false;
    } else {
      tourScrolling.current = true;
      scrollToId(id);
      clearTimeout(tourScrollTimer.current);
      tourScrollTimer.current = setTimeout(() => (tourScrolling.current = false), 1200);
    }
    say({ ...SECTIONS[id], id });
  }, [tourStep, say]);

  // free-roam lines close themselves after a while; tour lines wait for "Next"
  const onTyping = (t) => {
    setMood((m) => (m === 'wave' && t ? m : t ? 'talk' : 'idle'));
    if (!t && tourRef.current === null) {
      clearTimeout(closeTimer.current);
      closeTimer.current = setTimeout(() => setLine(null), AUTO_CLOSE_MS);
    }
  };

  useEffect(
    () => () => {
      clearTimeout(closeTimer.current);
      clearTimeout(tourScrollTimer.current);
    },
    []
  );

  const hide = () => {
    close();
    setHidden(true);
    writeHidden(true);
  };

  const onAvatarClick = () => {
    if (hidden) {
      setHidden(false);
      writeHidden(false);
      say(IDLE);
      return;
    }
    if (line) close();
    else say(IDLE);
  };

  if (!line && !docked) return null;

  // buttons depend on context
  const buttons = [];
  if (line) {
    if (line.action?.project) {
      buttons.push({
        label: line.action.label,
        primary: tourStep === null,
        onClick: () => window.dispatchEvent(new CustomEvent('open-project', { detail: line.action.project })),
      });
    } else if (line.action?.href) {
      buttons.push({ label: line.action.label, href: line.action.href, primary: tourStep === null || tourStep >= TOUR.length });
    }
    if (tourStep !== null && tourStep < TOUR.length) {
      buttons.push({ label: tourStep === TOUR.length - 1 ? 'Finish →' : 'Next →', primary: true, onClick: () => setTourStep((s) => s + 1) });
      buttons.push({ label: 'End tour', onClick: close });
    } else if (line === IDLE) {
      buttons.push({ label: 'Take the tour →', primary: true, onClick: () => setTourStep(0) });
      buttons.push({ label: 'Hide guide', onClick: hide });
    } else if (tourStep === null) {
      buttons.push({ label: 'Hide guide', onClick: hide });
    }
  }

  return (
    <div className={`${styles.dock} ${docked || line ? styles.dockIn : ''} ${hidden ? styles.dockHidden : ''}`}>
      {line && !hidden && (
        <SpeechBubble
          key={line.tool + (tourStep ?? '')}
          className={styles.dockBubble}
          line={line}
          buttons={buttons}
          onTyping={onTyping}
          onClose={close}
        />
      )}
      <button
        type="button"
        ref={dockBtnRef}
        className={`${styles.dockAvatar} ${hidden ? '' : styles.dockOrb}`}
        onClick={onAvatarClick}
        aria-label={hidden ? "Show Krish's guide" : line ? 'Close guide message' : "Talk to Krish's guide"}
        title={hidden ? 'Show guide' : 'Guide'}
      >
        {hidden ? <span className={styles.dockPill}>agent</span> : <AgentBot inOrb gaze={line ? (narrow ? GAZE_UP : GAZE_LEFT) : null} />}
        {!hidden && <span className={styles.statusDot} aria-hidden="true" />}
      </button>
    </div>
  );
}
