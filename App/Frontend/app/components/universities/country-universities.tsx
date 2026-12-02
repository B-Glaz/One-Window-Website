import { getUniversitiesIn } from "../../lib/content/universities";
import { UniversityLogo } from "./university-logo";
import styles from "./universities.module.css";

/** The universities in one country that our students have been admitted to. Hidden when there are none yet. */
export function CountryUniversities({ country, countryName }: { country: string; countryName: string }) {
  const list = getUniversitiesIn(country);
  if (!list.length) return null;
  return (
    <div className={styles.countryList}>
      <p className={styles.countryLead}>Universities in {countryName} our students have been admitted to</p>
      <ul className={styles.grid}>
        {list.map((u) => (
          <li key={u.slug} className={styles.tile}>
            <UniversityLogo university={u} decorative />
            <span>{u.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
