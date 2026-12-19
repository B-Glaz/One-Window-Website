import type { Metadata } from "next";
import { GraduationCap, Phone, Plane } from "lucide-react";
import { teamMembers } from "../about/consultants/team";
import { AmbientBackdrop } from "../components/ambient-backdrop";
import { Footer } from "../components/footer";
import { MediaImage } from "../components/media-image";
import { Navigation } from "../components/navigation";
import { JsonLd, breadcrumbs } from "../lib/structured-data";
import { PathwayTabs } from "./pathway-tabs";
import styles from "./owxs360.module.css";

export const metadata: Metadata = {
  title: "One Window x Student 360 | Study Abroad and Profile Building",
  description:
    "Meet Anurag Jain, Founder & Director of One Window, and explore two ways forward: study abroad guidance and profile building for Classes 8 to 12 with Student 360.",
  alternates: { canonical: "/OWxS360" },
};

// The name, role, photo and bio come from the Our Consultants page, so there is one copy to edit.
const speaker = teamMembers.find((member) => member.name === "Anurag Jain")!;

export default function OneWindowStudent360Page() {
  return (
    <main className={`has-ambient ${styles.page}`}>
      <AmbientBackdrop />
      <JsonLd data={breadcrumbs(["One Window x Student 360", "/OWxS360"])} />
      <Navigation />

      <section className={styles.hero}>
        <div className={`shell ${styles.heroGrid}`}>
          <div className={styles.intro}>
            <div className={styles.lockup}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/Logos/OW%20web%20desktop%20logos%20(200%20x%2040%20px)/OW%20Blue%20Logo%20desktop.avif" alt="One Window" width={200} height={40} />
              <span aria-hidden="true">×</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/Logos/student360-logo.webp" alt="Student 360" width={154} height={24} />
            </div>
            <h1>Meet {speaker.name}</h1>
            <p className={styles.role}>{speaker.role}, One Window</p>
          </div>

          {/* The 360° ring: one marker for each tab below, circling the speaker. */}
          <div className={styles.portrait}>
            <div className={styles.orbit} aria-hidden="true">
              <i className={styles.plane}><Plane size={22} /></i>
              <i className={styles.cap}><GraduationCap size={22} /></i>
            </div>
            <div className={styles.photo}>
              <MediaImage src={speaker.image} alt={`${speaker.name}, ${speaker.role} of One Window`} fit="cover" position="center 30%" width={560} height={560} loading="eager" fetchPriority="high" />
            </div>
          </div>

          <div className={styles.bio}>
            {speaker.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <a className={styles.call} href="tel:+919154898944"><Phone aria-hidden="true" size={17} /> +91 91548 98944</a>
          </div>
        </div>
      </section>

      <section className={styles.pathways} aria-labelledby="pathways-title">
        <div className="shell">
          <h2 id="pathways-title">Where would you like to start?</h2>
          <PathwayTabs />
        </div>
      </section>
      <Footer />
    </main>
  );
}
