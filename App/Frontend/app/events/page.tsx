import type { Metadata } from "next";
import { Footer } from "../components/footer";
import { Navigation } from "../components/navigation";
import { CookingScreen } from "./cooking-screen";
import styles from "./events-directory.module.css";

export const metadata: Metadata = {
  title: "Events | One Window",
  description: "One Window events are being prepared. Details will be shared here when the next session is ready.",
};

export default function EventsPage() {
  return (
    <main className={styles.page}>
      <Navigation />
      <div className="shell">
        <CookingScreen eyebrow="Events" illustration="gathering" />
      </div>
      <Footer />
    </main>
  );
}
