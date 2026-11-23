// src/components/guide/AgentBot.jsx
// The assistant: a pixel robot that can be sealed inside a glass "guide sphere".
// inOrb=false -> free-standing robot; inOrb=true -> shrinks into a glowing sphere with a spinning ring.
import Robot from './Robot';
import styles from './AgentBot.module.css';

export default function AgentBot({ inOrb = false, waving = false, gaze = null, className = '', ...rest }) {
  return (
    <div className={`${styles.bot} ${inOrb ? styles.inOrb : ''} ${className}`} {...rest}>
      <div className={styles.float}>
        <span className={styles.shell} aria-hidden="true" />
        <span className={styles.ring} aria-hidden="true" />
        <div className={styles.robotWrap}>
          <Robot waving={waving} gaze={gaze} />
        </div>
        <span className={styles.glare} aria-hidden="true" />
      </div>
    </div>
  );
}
