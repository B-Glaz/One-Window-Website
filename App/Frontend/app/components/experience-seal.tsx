import styles from "./experience-seal.module.css";

/**
 * "18+ years of experience" as a glass medallion beside the accreditation marks:
 * a deep navy glass disc with a thick bevelled rim, a polished gold band,
 * lettering that turns very slowly and a light that sweeps across now and then.
 */
export function ExperienceSeal() {
  return (
    <div className={styles.seal} role="img" aria-label="More than 18 years of experience">
      <span className={styles.disc} aria-hidden="true" />
      <span className={styles.gold} aria-hidden="true" />
      <svg viewBox="0 0 200 200" aria-hidden="true" className={styles.lettering}>
        <defs>
          <path id="seal-ring" d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0" />
          <linearGradient id="seal-letter-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fbe7ae" />
            <stop offset=".45" stopColor="#e2b34f" />
            <stop offset="1" stopColor="#f7d98a" />
          </linearGradient>
        </defs>
        <g className={styles.ringText}>
          <text fill="url(#seal-letter-gold)">
            <textPath href="#seal-ring" startOffset="0" textLength="458" lengthAdjust="spacing">YEARS OF EXPERIENCE • ONE WINDOW •</textPath>
          </text>
        </g>
      </svg>
      <span className={styles.lens} aria-hidden="true" />
      <div className={styles.center}>
        <strong>18<span>+</span></strong>
        <small>years</small>
      </div>
      <span className={styles.sheen} aria-hidden="true" />
    </div>
  );
}
