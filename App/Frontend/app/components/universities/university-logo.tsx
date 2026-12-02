import type { University } from "../../lib/content/universities";
import styles from "./universities.module.css";

/** A university's logo in a fixed box, or a tidy name tile until a logo file is added. */
export function UniversityLogo({ university, decorative = false }: { university: University; decorative?: boolean }) {
  return (
    <span className={styles.logo} title={university.name}>
      {university.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={university.logo} alt={decorative ? "" : `${university.name} logo`} loading="lazy" decoding="async" />
      ) : (
        <span className={styles.wordmark} aria-hidden={decorative || undefined}>{university.name.replace(/^The /, "")}</span>
      )}
    </span>
  );
}
