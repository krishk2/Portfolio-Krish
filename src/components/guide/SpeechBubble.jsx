// src/components/guide/SpeechBubble.jsx
// Shows `⚙ tool()` with a spinner, then types the answer, then reveals the action buttons.
import { useEffect, useState } from 'react';
import styles from './Guide.module.css';

const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function SpeechBubble({ line, buttons = [], onTyping, onClose, className = '' }) {
  const [stage, setStage] = useState('tool'); // tool | typing | done
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduced()) {
      setStage('done');
      setCount(line.text.length);
      return;
    }
    setStage('tool');
    setCount(0);
    let i = 0;
    let iv;
    const t = setTimeout(() => {
      setStage('typing');
      onTyping?.(true);
      iv = setInterval(() => {
        i += 2;
        setCount(Math.min(i, line.text.length));
        if (i >= line.text.length) {
          clearInterval(iv);
          setStage('done');
          onTyping?.(false);
        }
      }, 28);
    }, 650);
    return () => {
      clearTimeout(t);
      clearInterval(iv);
      onTyping?.(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [line]);

  const finish = () => {
    if (stage !== 'done') {
      setStage('done');
      setCount(line.text.length);
      onTyping?.(false);
    }
  };

  return (
    <div className={`${styles.bubble} ${className}`} role="status" aria-live="polite" onClick={finish}>
      <div className={styles.toolRow}>
        <span className={`${styles.toolIcon} ${stage === 'tool' ? styles.spin : ''}`} aria-hidden="true">
          ⚙
        </span>
        <code className={styles.toolCall}>{line.tool}</code>
        <span className={styles.toolStatus}>{stage === 'tool' ? 'running…' : '✓'}</span>
        {onClose && (
          <button
            type="button"
            className={styles.close}
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label="Close message"
          >
            ✕
          </button>
        )}
      </div>

      {stage !== 'tool' && (
        <p className={styles.text}>
          {line.text.slice(0, count)}
          {stage === 'typing' && <span className={styles.caret} aria-hidden="true" />}
        </p>
      )}

      {stage === 'done' && buttons.length > 0 && (
        <div className={styles.actions}>
          {buttons.map((b) =>
            b.href ? (
              <a
                key={b.label}
                href={b.href}
                target="_blank"
                rel="noopener noreferrer"
                className={b.primary ? styles.btnPrimary : styles.btn}
                onClick={(e) => e.stopPropagation()}
              >
                {b.label}
              </a>
            ) : (
              <button
                key={b.label}
                type="button"
                className={b.primary ? styles.btnPrimary : styles.btn}
                onClick={(e) => {
                  e.stopPropagation();
                  b.onClick();
                }}
              >
                {b.label}
              </button>
            )
          )}
        </div>
      )}
    </div>
  );
}
