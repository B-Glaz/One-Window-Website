import Link from "@/app/lib/page-link";
import { ArrowRight, CalendarDays, Clock3, MapPin } from "lucide-react";
import { Footer } from "../../components/footer";
import { Navigation } from "../../components/navigation";
import directoryStyles from "../events-directory.module.css";
import styles from "./in-person.module.css";

/** In-person events: each upcoming event is a tab-style card that opens its page. */
export default function InPersonEventsPage() {
  return (
    <main className={directoryStyles.page}>
      <Navigation />
      <section className={`shell ${directoryStyles.inPersonContent}`}>
        <div className={directoryStyles.directoryHeading}>
          <p className={directoryStyles.eyebrow}>In-person events</p>
          <h1>Meet universities face to face.</h1>
          <p className={styles.lead}>Meet universities and our counsellors face to face. Choose an event to see the details and reserve your seat.</p>
        </div>

        <div className={styles.list}>
          <Link href="/events/in-person/ntu02" className={styles.event}>
            <span className={styles.tab}>Upcoming</span>
            <span className={styles.body}>
              <span className={styles.arch} aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/events/ntu/campus.webp" alt="" />
              </span>
              <span className={styles.copy}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={styles.logo} src="/university-logos/trimmed/nanyang-technological-university-singapore.avif" alt="Nanyang Technological University, Singapore" />
                <strong>Coffee Chat <em>with</em> NTU</strong>
                <span className={styles.tagline}>Your future deserves a better conversation.</span>
                <span className={styles.meta}>
                  <span><CalendarDays size={15} /> 11th December 2026</span>
                  <span><Clock3 size={15} /> 5:00 pm – 7:00 pm</span>
                  <span><MapPin size={15} /> Hyderabad</span>
                </span>
                <span className={styles.cta}>View &amp; reserve <ArrowRight size={16} /></span>
              </span>
            </span>
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export const metadata = {
  title: "In-Person Events | One Window",
  description: "Upcoming in-person study abroad events by One Window, including Coffee Chat with NTU in Hyderabad.",
};
