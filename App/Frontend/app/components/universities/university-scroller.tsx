import { getScrollerUniversities } from "../../lib/content/universities";
import { UniversityLogo } from "./university-logo";
import styles from "./universities.module.css";

/**
 * Two slow rows of logos drifting in opposite directions. Hover pauses them; reduced
 * motion shows a still wrap. Each row is drawn twice for a seamless loop (copy hidden from screen readers).
 */
export function UniversityScroller() {
  const list = getScrollerUniversities(15);
  const half = Math.ceil(list.length / 2);
  const rows = [list.slice(0, half), list.slice(half)];
  return (
    <div className={styles.scroller}>
      <ul className={styles.srList} aria-label="Universities our students have been admitted to">
        {list.map((u) => <li key={u.slug}>{u.name}</li>)}
      </ul>
      {rows.map((row, index) => (
        <div key={index} className={styles.row} data-direction={index ? "right" : "left"} aria-hidden="true">
          <div className={styles.track} style={{ ["--count" as string]: row.length }}>
            {[...row, ...row].map((u, i) => <UniversityLogo key={`${u.slug}-${i}`} university={u} decorative />)}
          </div>
        </div>
      ))}
    </div>
  );
}
