import type { Metadata } from "next";
import { CalendarDays, Clock3, MapPin, Phone } from "lucide-react";
import { Footer } from "../../components/footer";
import { Navigation } from "../../components/navigation";
import { ZohoContactForm } from "../../components/zoho-contact-form";
import { ntuEvent } from "./content";
import styles from "./ntu-event.module.css";
import { JsonLd, breadcrumbs } from "../../lib/structured-data";
import { siteUrl } from "../../lib/site";

export const metadata: Metadata = {
  title: "Coffee Chat with NTU | Hyderabad, 11 December | One Window",
  description: "Meet official NTU delegates in Hyderabad on 11 or 12 December. Ask questions about programmes, applications, student life and global education pathways.",
};

const NTU_FORM = "https://forms.zohopublic.in/onewindow/form/NTUCoffeeChatHyderabadDecember2026/formperma/P-Bvgdlmb_ylzAH9x6wTPCwNhumAPeR3EQJWDmoFA-k";

export default function NtuEventPage() {
  return (
    <main className={styles.page}>
      <JsonLd
        data={[
          breadcrumbs(["Events", "/events"], [ntuEvent.subtitle, "/events/ntu-2-0"]),
          // One entry per session on the page; times are India time (5–7 pm). Venue is shared on confirmation.
          ...ntuEvent.sessions.map((session) => ({
            "@type": "Event",
            name: `${ntuEvent.subtitle} · ${session.label}`,
            description: ntuEvent.about,
            startDate: `${session.value}T17:00:00+05:30`,
            endDate: `${session.value}T19:00:00+05:30`,
            eventStatus: "https://schema.org/EventScheduled",
            eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
            location: { "@type": "Place", name: "Hyderabad", address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressRegion: "Telangana", addressCountry: "IN" } },
            organizer: { "@type": "Organization", name: "One Window", url: siteUrl },
            url: `${siteUrl}/events/ntu-2-0`,
          })),
        ]}
      />
      <Navigation counsellingHref="#register" />

      {/* Top: the invitation on the left, the registration form on the right. */}
      <section className={styles.hero}>
        <div className={`shell ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <div className={styles.partners} aria-label="One Window with Nanyang Technological University, Singapore">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/Logos/OW%20web%20desktop%20logos%20(200%20x%2040%20px)/OW%20Blue%20Logo%20desktop.avif" alt="One Window" />
              <span aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/university-logos/trimmed/nanyang-technological-university-singapore.avif" alt="Nanyang Technological University, Singapore" />
            </div>

            <h1>
              <span>Coffee Chat</span> <em>with</em> <span>NTU</span>
            </h1>
            <p className={styles.tagline}>Your future deserves a better conversation.</p>

            <p className={styles.when}>
              <span><CalendarDays size={16} />Friday, 11 December 2026</span>
              <i aria-hidden="true" />
              <span><Clock3 size={16} /> {ntuEvent.time}</span>
              <i aria-hidden="true" />
              <span><MapPin size={16} /> Hyderabad · In person</span>
            </p>

            <div className={styles.feature}>
              <figure className={styles.arch}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/events/ntu/campus.webp" alt="Garden-covered towers on the Nanyang Technological University campus in Singapore" />
              </figure>
              <div className={styles.featureCopy}>
                <p className={styles.hook}>{ntuEvent.hook.join(" ")}</p>
                <p>{ntuEvent.about}</p>
                <p className={styles.takeawayTitle}>You will leave knowing</p>
                <ul className={styles.takeaways}>
                  {ntuEvent.takeaways.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <p className={styles.free}>Free to attend · Limited seats</p>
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

      {/* NTU in plain English */}
      <section className={styles.facts}>
        <div className="shell">
          <p className={styles.factsKicker}>New to NTU?</p>
          <h2>What is NTU, and why does it matter?</h2>
          <div className={styles.factGrid}>
            {ntuEvent.facts.map((fact) => (
              <article key={fact.title}>
                <strong>{fact.value}</strong>
                <h3>{fact.title}</h3>
                <p>{fact.copy}</p>
              </article>
            ))}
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
        </div>
      </section>
      <Footer />
    </main>
  );
}
