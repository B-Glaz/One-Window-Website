import Link from "@/app/lib/page-link";
import { ArrowRight, Compass, Heart, Users } from "lucide-react";
import { Footer } from "../../components/footer";
import { Navigation } from "../../components/navigation";
import { MediaImage } from "../../components/media-image";
import { TeamCards } from "./team-cards";
import { CountryCounselling } from "../../countries/country-counselling";
import styles from "./consultants.module.css";

export default function ConsultantsPage() {
  return (
    <main className={styles.page}>
      <Navigation counsellingHref="#consultation" />
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <h1>Expert guidance.<br /><em>A global</em> future.</h1>
          <p>Meet the people who make your study abroad plans easier to understand, with thoughtful guidance at every step of your journey.</p>
          <div className={styles.proofRow}>
            <span><Users size={20} />18+ years<br />of experience</span>
            <span><Compass size={20} />Global network<br />of universities</span>
            <span><Heart size={20} />Student-first<br />approach</span>
          </div>
        </div>
        <div className={styles.heroPlaceholder}><MediaImage loading="eager" fetchPriority="high" src="/editorial/supplied/student-conversation.avif" alt="A diverse team in conversation" fit="cover" position="center 40%" /></div>
      </section>

      <section className={styles.peopleSection}>
        <div className={styles.peopleHeading}>
          <h2>A team for every next step.</h2>
          <p>Select View profile to read each biography. Name and role stay visible.</p>
        </div>
        <TeamCards />
      </section>

      <section className={styles.quoteSection}>
        <div className={styles.quotePlaceholder}><MediaImage src="/students/riya-portrait.avif" alt="Riya Sancheti" fit="cover" position="center 18%" /></div>
        <div className={styles.quoteCard}><span className={styles.quoteMark}>“</span><p>Riya balanced university applications with academics, internships and extracurriculars. One Window helped manage her shortlist, profile and deadlines, leading to five offers from eight applications, including two Ivy League admits.</p><strong>Riya Sancheti</strong><small>Columbia University</small></div>
      </section>

      <section className={styles.finalCta}><h2>Your global journey<br /><em>starts here.</em></h2><p>Get expert advice and take the first step towards your international education.</p><Link className="button button-primary" href="#consultation">Book free counselling <ArrowRight size={17} /></Link></section>
      <CountryCounselling country="Study abroad" id="consultation" />
      <Footer />
    </main>
  );
}

export const metadata = {
  title: "Meet Our Study Abroad Consultants | One Window",
  description: "The advisors who guide One Window students through courses, applications and visas.",
};
