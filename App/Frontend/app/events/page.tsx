import type { Metadata } from "next";
import Link from "@/app/lib/page-link";
import { ArrowRight, CalendarDays, Clock3, MapPin, Users } from "lucide-react";
import { Footer } from "../components/footer";
import { Navigation } from "../components/navigation";
import styles from "./events-directory.module.css";

export const metadata: Metadata = {
  title: "Events | One Window",
  description: "Explore One Window events, including NTU 2.0 in Hyderabad on 11 and 12 December 2026.",
};

export default function EventsPage() {
  return (
    <main className={styles.page}>
      <Navigation />
      <div className={`shell ${styles.inPersonContent}`}>
        <header className={styles.directoryHeading}>
          <p className={styles.eyebrow}>One Window events</p>
          <h1>Conversations that make the next step clearer.</h1>
        </header>
        <div className={styles.grid}>
          <Link className={styles.card} href="/events/ntu-2-0">
            <div className={`${styles.visual} ${styles.ntu}`}>
              <strong>NTU 2.0</strong>
              <span>Coffee Chat with NTU</span>
            </div>
            <div className={styles.body}>
              <span className={styles.tag}>Featured in-person event</span>
              <h2>Ask NTU directly. Leave with a clearer next step.</h2>
              <div className={styles.cardMeta}>
                <span><CalendarDays size={16} /> 11 December 2026</span>
                <span><Clock3 size={16} /> 5:00 pm – 7:00 pm</span>
                <span><MapPin size={16} /> Hyderabad</span>
                <span><Users size={16} /> Limited seats</span>
              </div>
              <span className={styles.action}>View event and register <ArrowRight size={17} /></span>
            </div>
          </Link>
        </div>
      </div>
      <Footer />
    </main>
  );
}
