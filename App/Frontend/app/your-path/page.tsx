import type { Metadata } from "next";
import { ArrowRight, Phone } from "lucide-react";
import { teamMembers } from "../about/consultants/team";
import { AmbientBackdrop } from "../components/ambient-backdrop";
import { Footer } from "../components/footer";
import { MediaImage } from "../components/media-image";
import { Navigation } from "../components/navigation";
import { JsonLd, breadcrumbs } from "../lib/structured-data";
import { FreeResourcesButton } from "./free-resources-button";
import { PathwayTabs } from "./pathway-tabs";
import styles from "./your-path.module.css";

export const metadata: Metadata = {
  title: "One Window x Student360 | Study Abroad and Profile Building",
  description:
    "Meet Anurag Jain, Founder & Director of One Window, and explore two ways forward: study abroad guidance and profile building for Classes 8 to 12 with Student360.",
  alternates: { canonical: "/your-path" },
};

// The name, role, photo and bio come from the Our Consultants page, so there is one copy to edit.
const speaker = teamMembers.find((member) => member.name === "Anurag Jain")!;
const student360SpeakerCopy = [
  "The right guidance can change the way a student sees what is possible. Anurag Jain, Founder & Director of One Window, has spent nearly two decades building the global partnerships, education pathways and strategic insight that help students move forward with purpose.",
  "Through One Window, his work brings together international universities, transnational education and AI-driven solutions to help students understand their strengths, build a more capable profile and choose opportunities that fit the future they want to create. It is thoughtful guidance for families who want a clearer direction, stronger preparation and a trusted team beside them at every important decision.",
];

export default function YourPathPage() {
  return (
    <main className={`has-ambient ${styles.page}`}>
      <AmbientBackdrop />
      <JsonLd data={breadcrumbs(["One Window x Student360", "/your-path"])} />
      <Navigation />

      <section className={styles.hero}>
        <div className={`shell ${styles.heroGrid}`}>
          <div className={styles.intro}>
            <div className={styles.lockup}>
              <img src="/Logos/OW%20web%20desktop%20logos%20(200%20x%2040%20px)/OW%20Blue%20Logo%20desktop.avif" alt="One Window" width={200} height={40} />
              <span aria-hidden="true">×</span>
              <img src="/Logos/student360-logo.webp" alt="Student360" width={154} height={24} />
            </div>
            <p className={styles.invite}>Talk to an expert today</p>
            <h1>{speaker.name}</h1>
            <p className={styles.role}>{speaker.role}, One Window</p>
          </div>

          <div className={styles.portrait}>
            <div className={styles.photo}>
              <MediaImage src={speaker.image} alt={`${speaker.name}, ${speaker.role} of One Window`} fit="cover" position="center 30%" width={560} height={560} loading="eager" fetchPriority="high" />
            </div>
          </div>

          <div className={styles.bio}>
            {student360SpeakerCopy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <div className={styles.contactRow}>
              <a className={`button button-primary ${styles.bookSlot}`} href="https://zbooking.in/KgM3C" target="_blank" rel="noopener noreferrer">Book a slot <ArrowRight aria-hidden="true" size={16} /></a>
              <a className={styles.call} href="tel:+919154898944"><Phone aria-hidden="true" size={17} /> +91 9154 89 89 44</a>
            </div>
          </div>
        </div>
      </section>

      <section id="free-resources" className={styles.pathways} aria-labelledby="pathways-title">
        <div className="shell">
          <h2 id="pathways-title">Where would you like to start?</h2>
          <PathwayTabs />
        </div>
      </section>
      <FreeResourcesButton />
      <Footer />
    </main>
  );
}
