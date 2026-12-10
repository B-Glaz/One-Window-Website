import { MediaImage } from "../components/media-image";
import styles from "./cooking.module.css";

const art = {
  gathering: "/events/cooking-events.avif",
  session: "/events/cooking-virtual.avif",
  table: "/events/cooking-inperson.avif",
} as const;

type CookingScreenProps = {
  eyebrow: string;
  illustration: keyof typeof art;
};

export function CookingScreen({ illustration }: CookingScreenProps) {
  return (
    <section className={styles.screen}>
      <div className={styles.art}>
        <MediaImage src={art[illustration]} alt="" fit="cover" position="center" />
      </div>
      <h1>Something exciting is cooking.</h1>
      <p>We are preparing the next session. The details will be here as soon as they are ready.</p>
    </section>
  );
}
