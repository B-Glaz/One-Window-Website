import type { Metadata } from "next";
import { CalendarDays, CheckCircle2, MapPin, MessageCircleQuestion, Users } from "lucide-react";
import { Footer } from "../../components/footer";
import { Navigation } from "../../components/navigation";
import { ntuEvent } from "./content";
import { EventRegistrationForm } from "./registration-form";
import styles from "./ntu-event.module.css";

export const metadata: Metadata = {
  title: "NTU 2.0: Coffee Chat with NTU | Hyderabad | One Window",
  description: "Meet official NTU delegates in Hyderabad on 11 or 12 December. Ask questions about programmes, applications, student life and global education pathways.",
};

export default function NtuEventPage() {
  return (
    <main className={styles.page}>
      <Navigation />
      <section className={styles.hero}>
        <div className={`shell ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Hyderabad · 11–12 December 2026</p>
            <p className={styles.edition}>A second conversation, built to go deeper.</p>
            <h1>{ntuEvent.title}<span>{ntuEvent.subtitle}</span></h1>
            <p className={styles.promise}>{ntuEvent.promise}</p>
            <p className={styles.intro}>Meet official NTU delegates in person for a focused conversation about programmes, applications, student life, careers and the questions that matter to your future.</p>
            <div className={styles.meta}>
              <span><MapPin size={17} /> Hyderabad</span>
              <span><CalendarDays size={17} /> Choose one session</span>
              <span><Users size={17} /> Limited seats</span>
            </div>
          </div>
          <div className={styles.heroForm} id="register">
            <div className={styles.formAccent} aria-hidden="true"><span>NTU 2.0</span><span>11–12 DEC</span></div>
            <EventRegistrationForm />
            <div className={styles.formAssurance}>
              <span><CheckCircle2 size={16} /> Free registration</span>
              <span><CheckCircle2 size={16} /> Confirmation by One Window</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.whySection}>
        <div className="shell">
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>Bring the questions a brochure cannot answer</p>
            <h2>Real access. Useful context. No generic presentation.</h2>
          </div>
          <div className={styles.topicGrid}>
            {ntuEvent.topics.map((topic, index) => (
              <article key={topic.title} className={styles.topicCard}>
                <span>0{index + 1}</span><h3>{topic.title}</h3><p>{topic.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.proofSection}>
        <div className={`shell ${styles.proofPanel}`}>
          <div className={styles.proofIcon}><MessageCircleQuestion size={28} /></div>
          <div>
            <p className={styles.eyebrow}>Why NTU 2.0</p>
            <h2>The conversation returns with more room for student questions.</h2>
            <p>The first edition showed the value of direct conversation. This edition keeps the format personal and gives students and parents a clearer way to prepare, ask and follow up.</p>
          </div>
          <ul>
            <li><CheckCircle2 size={19} /> Official NTU delegates</li>
            <li><CheckCircle2 size={19} /> Student and parent questions</li>
            <li><CheckCircle2 size={19} /> Two date options</li>
            <li><CheckCircle2 size={19} /> Free, limited registration</li>
          </ul>
        </div>
      </section>

      <section className={styles.registerSection}>
        <div className="shell">
          <div className={styles.sessionPanel}>
            <div className={styles.registerCopy}>
            <p className={styles.eyebrow}>Choose your conversation</p>
            <h2>One event. Two sessions. Pick the date that works for you.</h2>
            <p>Limited seats are allocated in registration order. Choose your preferred session in the registration form; the One Window team will contact you with confirmation and venue details.</p>
            </div>
            <div className={styles.dateStack}>
              {ntuEvent.sessions.map((session, index) => (
                <div key={session.value}><span>Session {index + 1}</span><strong>{session.label}</strong><small>Hyderabad · In person</small></div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
