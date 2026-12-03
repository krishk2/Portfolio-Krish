// src/components/GitHubActivity.jsx
// Live GitHub contribution map for the profile in personal.github.
// Data comes at view time from github-contributions-api.jogruber.de, a public CORS-enabled
// mirror of the profile's contribution calendar (the same numbers GitHub shows), and is cached
// in sessionStorage for an hour. If the fetch fails, the card falls back to a plain profile link.
import { useEffect, useMemo, useRef, useState } from 'react';
import { personal } from '../data/content';
import { useAnimeOnView } from '../hooks/useAnimeOnView';
import { animate } from 'animejs';
import styles from './GitHubActivity.module.css';

const USER = personal.github.replace(/\/+$/, '').split('/').pop();
const API = `https://github-contributions-api.jogruber.de/v4/${USER}?y=last`;
const CACHE_KEY = `gh-contrib:${USER}`;
const CACHE_MS = 60 * 60 * 1000;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { at, data } = JSON.parse(raw);
    return Date.now() - at < CACHE_MS ? data : null;
  } catch {
    return null;
  }
}

function writeCache(data) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }));
  } catch {
    /* storage blocked (private mode): just refetch next time */
  }
}

// Days -> week columns with Sunday on top, like GitHub's own calendar.
function toWeeks(days) {
  if (!days.length) return [];
  const lead = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const cells = [...Array(lead).fill(null), ...days];
  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

// A month label sits over the first week that starts in that month.
// The very first label is dropped when the next one follows within 3 columns, so they never overlap.
function monthLabels(weeks) {
  const labels = [];
  let prev = null;
  weeks.forEach((week, col) => {
    const day = week.find(Boolean);
    const month = Number(day.date.slice(5, 7)) - 1;
    if (month !== prev) labels.push({ col, text: MONTHS[month] });
    prev = month;
  });
  if (labels.length > 1 && labels[1].col - labels[0].col < 3) labels.shift();
  return labels;
}

function describe(day) {
  const date = new Date(`${day.date}T00:00:00Z`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
  const n = day.count;
  return `${n === 0 ? 'No' : n} contribution${n === 1 ? '' : 's'} on ${date}`;
}

const PLACEHOLDER_WEEKS = Array.from({ length: 53 }, () => Array(7).fill(null));

export default function GitHubActivity() {
  const [data, setData] = useState(() => readCache());
  const [failed, setFailed] = useState(false);
  const scrollRef = useRef(null);

  const cardRef = useAnimeOnView(
    (el) => {
      if (prefersReducedMotion()) {
        el.style.opacity = 1;
        return;
      }
      animate(el, { opacity: [0, 1], translateY: [24, 0], duration: 650, ease: 'out(4)' });
    },
    { threshold: 0.05 }
  );

  useEffect(() => {
    if (data) return undefined;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 10000);
    fetch(API, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((json) => {
        if (!Array.isArray(json?.contributions)) throw new Error('unexpected payload');
        const slim = {
          total: json.total?.lastYear ?? json.contributions.reduce((s, d) => s + d.count, 0),
          days: json.contributions.map(({ date, count, level }) => ({ date, count, level })),
        };
        writeCache(slim);
        setData(slim);
      })
      .catch(() => setFailed(true))
      .finally(() => clearTimeout(timer));
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [data]);

  const weeks = useMemo(() => (data ? toWeeks(data.days) : PLACEHOLDER_WEEKS), [data]);
  const labels = useMemo(() => (data ? monthLabels(weeks) : []), [data, weeks]);

  // On narrow screens the calendar scrolls sideways; start at the newest weeks.
  useEffect(() => {
    const el = scrollRef.current;
    if (el && data) el.scrollLeft = el.scrollWidth;
  }, [data]);

  const profileUrl = personal.github;

  return (
    <div ref={cardRef} className={styles.card} style={{ opacity: 0 }}>
      <div className={styles.top}>
        <p className={styles.stat}>
          {data ? (
            <>
              <strong>{data.total.toLocaleString('en-IN')}</strong> contributions in the last year
            </>
          ) : failed ? (
            'Live activity is unavailable right now.'
          ) : (
            'Loading live activity…'
          )}
        </p>
        <a className={styles.profileLink} href={profileUrl} target="_blank" rel="noopener noreferrer">
          @{USER} on GitHub ↗
        </a>
      </div>

      {!failed && (
        <div className={styles.scroller} ref={scrollRef}>
          <div className={styles.calendar} style={{ '--cols': weeks.length }}>
            <div className={styles.months} aria-hidden="true">
              {labels.map((l) => (
                <span key={`${l.col}-${l.text}`} style={{ gridColumn: l.col + 1 }}>
                  {l.text}
                </span>
              ))}
            </div>
            <div className={styles.dayLabels} aria-hidden="true">
              <span />
              <span>Mon</span>
              <span />
              <span>Wed</span>
              <span />
              <span>Fri</span>
              <span />
            </div>
            <div
              className={`${styles.grid} ${data ? '' : styles.loading}`}
              role="img"
              aria-label={data ? `${data.total} GitHub contributions in the last year` : 'Loading GitHub activity'}
            >
              {weeks.map((week, col) =>
                week.map((day, row) => {
                  const pos = { gridColumn: col + 1, gridRow: row + 1 };
                  if (!data) return <span key={`${col}-${row}`} className={styles.cell} style={pos} />;
                  if (!day) return <span key={`${col}-${row}`} style={pos} />;
                  return (
                    <span
                      key={day.date}
                      className={styles.cell}
                      data-level={day.level}
                      title={describe(day)}
                      style={{ ...pos, animationDelay: `${col * 14}ms` }}
                    />
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      <div className={styles.bottom}>
        <span className={styles.note}>{failed ? 'See the full history on GitHub.' : 'Live from GitHub'}</span>
        {!failed && (
          <span className={styles.legend} aria-hidden="true">
            Less
            {[0, 1, 2, 3, 4].map((lvl) => (
              <i key={lvl} className={styles.cell} data-level={lvl} />
            ))}
            More
          </span>
        )}
      </div>
    </div>
  );
}
