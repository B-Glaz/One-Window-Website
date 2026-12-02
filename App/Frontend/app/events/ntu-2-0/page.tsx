import type { Metadata } from "next";
import { CalendarDays, MapPin, Phone } from "lucide-react";
import { Footer } from "../../components/footer";
import { Navigation } from "../../components/navigation";
import { ZohoContactForm } from "../../components/zoho-contact-form";
import { ntuEvent } from "./content";
import styles from "./ntu-event.module.css";

export const metadata: Metadata = {
  title: "Coffee Chat with NTU | Hyderabad, 11 & 12 December | One Window",
  description: "Meet official NTU delegates in Hyderabad on 11 or 12 December. Ask questions about programmes, applications, student life and global education pathways.",
};

const NTU_FORM = "https://forms.zohopublic.in/onewindow/form/NTUCoffeeChatHyderabadDecember2026/formperma/P-Bvgdlmb_ylzAH9x6wTPCwNhumAPeR3EQJWDmoFA-k";

export default function NtuEventPage() {
  return (
    <main className={styles.page}>
      <Navigation counsellingHref="#register" />

      {/* Top: the invitation on the left, the registration form on the right. */}
      <section className={styles.hero}>
        <div className={`shell ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <div className={styles.partners} aria-label="One Window with Nanyang Technological University, Singapore">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/Logos/OW%20web%20desktop%20logos%20(200%20x%2040%20px)/OW%20Blue%20Logo%20desktop.png" alt="One Window" />
              <span aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/university-logos/trimmed/nanyang-technological-university-singapore.png" alt="Nanyang Technological University, Singapore" />
            </div>

            <h1>
              Coffee Chat <em>with</em> NTU
            </h1>
            <p className={styles.tagline}>Your future deserves a better conversation.</p>

            <p className={styles.when}>
              <span><CalendarDays size={16} /> 11 &amp; 12 December</span>
              <i aria-hidden="true" />
              <span><MapPin size={16} /> Hyderabad · In person</span>
            </p>

            <div className={styles.feature}>
              <figure className={styles.arch}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/events/ntu/campus.webp" alt="Garden-covered towers on the Nanyang Technological University campus in Singapore" />
              </figure>
              <div className={styles.featureCopy}>
                <dl className={styles.stats}>
                  {ntuEvent.stats.map((stat) => (
                    <div key={stat.label}>
                      <dd>{stat.value}</dd>
                      <dt>{stat.label}</dt>
                    </div>
                  ))}
                </dl>
                <p>Meet official NTU delegates for a personal conversation about programmes, applications, student life and careers. Free, with limited seats.</p>
                <a className={styles.phone} href="tel:+919154898944"><Phone size={15} /> +91 91548 98944</a>
              </div>
            </div>
          </div>

          <div className={styles.formCard} id="register">
            <p className={styles.formTitle}>Reserve your seat</p>
            <ZohoContactForm formUrl={NTU_FORM} title="NTU Coffee Chat | Hyderabad" loading="eager" />
          </div>
        </div>
      </section>

      {/* What to ask */}
      <section className={styles.topics}>
        <div className="shell">
          <h2>Bring the questions a brochure cannot answer.</h2>
          <div className={styles.topicGrid}>
            {ntuEvent.topics.map((topic) => (
              <article key={topic.title}>
                <h3>{topic.title}</h3>
                <p>{topic.copy}</p>
              </article>
            ))}
          </div>
          <p className={styles.sessionsNote}>
            Two sessions: {ntuEvent.sessions.map((s) => s.label).join(" and ")}, in Hyderabad. Choose yours in the form; the One Window team will confirm your place and share venue details.
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
