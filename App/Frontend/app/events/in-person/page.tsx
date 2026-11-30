import { Footer } from "../../components/footer";
import { Navigation } from "../../components/navigation";
import { CookingScreen } from "../cooking-screen";
import styles from "../events-directory.module.css";

export default function InPersonEventsPage() {
  return (
    <main className={styles.page}>
      <Navigation />
      <div className="shell">
        <CookingScreen eyebrow="In-person events" illustration="table" />
      </div>
      <Footer />
    </main>
  );
}

export const metadata = {
  title: "In-Person Events | One Window",
  description: "Upcoming in-person study abroad events by One Window.",
};
