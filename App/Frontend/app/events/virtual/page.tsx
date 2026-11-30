import { Footer } from "../../components/footer";
import { Navigation } from "../../components/navigation";
import { CookingScreen } from "../cooking-screen";
import styles from "../events-directory.module.css";

export default function VirtualEventsPage() {
  return (
    <main className={styles.page}>
      <Navigation />
      <div className="shell">
        <CookingScreen eyebrow="Virtual events" illustration="session" />
      </div>
      <Footer />
    </main>
  );
}

export const metadata = {
  title: "Virtual Events | One Window",
  description: "Upcoming online study abroad sessions by One Window.",
};
