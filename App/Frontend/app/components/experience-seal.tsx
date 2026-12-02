import styles from "./experience-seal.module.css";

/** "18+ years of experience" as a seal beside the accreditation marks. */
export function ExperienceSeal() {
  return (
    <div className={styles.seal} role="img" aria-label="More than 18 years of experience">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <path id="seal-ring" d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0" />
          <linearGradient id="seal-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f6d37a" />
            <stop offset=".5" stopColor="#d9a637" />
            <stop offset="1" stopColor="#f3c95c" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r="96" className={styles.outer} />
        <circle cx="100" cy="100" r="88" className={styles.goldRing} stroke="url(#seal-gold)" />
        <g className={styles.ringText}>
          <text>
            <textPath href="#seal-ring" startOffset="0" textLength="458" lengthAdjust="spacing">YEARS OF EXPERIENCE • ONE WINDOW •</textPath>
          </text>
        </g>
        <circle cx="100" cy="100" r="58" className={styles.inner} />
      </svg>
      <div className={styles.center}>
        <strong>18<span>+</span></strong>
        <small>years</small>
      </div>
    </div>
  );
}
