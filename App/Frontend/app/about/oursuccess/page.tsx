import Link from "@/app/lib/page-link";
import { ArrowRight, CheckCircle2, GraduationCap, Trophy, Users } from "lucide-react";
import { Footer } from "../../components/footer";
import { MediaImage } from "../../components/media-image";
import { Navigation } from "../../components/navigation";
import { StudentTestimonials } from "../../components/student-testimonials";
import { CountryCounselling } from "../../countries/country-counselling";
import styles from "./oursuccess.module.css";

const leaders = [
  ["Anurag Jain", "Founder & Director", "/Leadership/Anurag.webp", "center 24%"],
  ["Ankit Jain", "Executive Director", "/Leadership/Ankit.webp", "center 20%"],
  ["Vanita Jain", "Student Advisor", "/Leadership/Vanita.webp", "center 22%"],
] as const;

const destinations = [
  ["Boston University", "/images/universities/boston-university.avif", "Marsh Plaza and Marsh Chapel at Boston University"],
  ["Northeastern University", "/images/universities/northeastern-university.avif", "Krentzman Quadrangle at Northeastern University"],
  ["Columbia University", "/images/universities/columbia-university.avif", "Low Memorial Library at Columbia University"],
  ["Arizona State University", "/images/universities/arizona-state-university.avif", "Old Main at Arizona State University's Tempe campus"],
  ["UMass Boston", "/images/universities/umass-boston.avif", "UMass Boston's waterfront campus from the west"],
  ["New York University", "/images/universities/new-york-university.avif", "New York University's Washington Square campus"],
] as const;
const outcomes = [
  ["Boston University", "Entrepreneurship and Innovation", "Profile evaluation, university selection and visa guidance."],
  ["Northeastern University", "MS Mechanical Engineering", "Application planning and interview preparation."],
  ["Columbia University", "Master’s programme", "A focused shortlist built around academic fit."],
  ["Arizona State University", "MS Computer Science", "Support for a future in machine learning and AI."],
  ["UMass Boston", "Graduate programme", "Programme selection with visa support."],
  ["NYU", "Transfer admission", "A clearer transfer plan and next-step timeline."],
];
export default function OurSuccessPage() {
  return (
    <main className={styles.page}>
      <Navigation counsellingHref="#consultation" />

      <section className={styles.hero}>
        <div>
          <h1>Real journeys.<br /><em>Remarkable</em> next steps.</h1>
          <p>Our students have reached world-class universities and are building successful careers across the globe.</p>
          <span className={styles.orangeRule} />
        </div>
        <div className={styles.heroPlaceholder}><MediaImage loading="eager" fetchPriority="high" src="/editorial/supplied/campus-students.avif" alt="International students collaborating on campus" fit="cover" position="center 35%" /></div>
      </section>

      <section className={styles.stats}>
        {[["18+", "Years of experience", GraduationCap], ["13K+", "Student profiles processed", Users], ["98%", "Admissions and visas approved", CheckCircle2], ["$12M", "Successful scholarships", Trophy]].map(([value, label, Icon]) => (
          <article key={label as string}><Icon size={23} /><strong>{value as string}</strong><span>{label as string}</span></article>
        ))}
      </section>

      <section className={`${styles.section} ${styles.difference}`}>
        <div><span className={styles.orangeRule} /><h2>What makes the difference</h2><p>At One Window, students receive personalised, coordinated and expert support, from choosing the right course to settling in abroad.</p><Link href="#consultation">Book free counselling <ArrowRight size={16} /></Link></div>
        <div className={styles.widePlaceholder}><MediaImage src="/editorial/supplied/student-conversation.avif" alt="A diverse advising conversation" fit="cover" position="center 40%" /></div>
      </section>

      <section className={`${styles.section} ${styles.impactSection}`}>
        <div className={styles.sectionTitle}><span className={styles.orangeRule} /><h2>Our impact in numbers</h2></div>
        <div className={styles.impact}>{[["13K+", "Students guided worldwide"], ["600+", "Top universities partnered with"], ["35+", "Countries to study in"], ["98%", "Student satisfaction"]].map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
      </section>

      <section className={`${styles.section} ${styles.leadershipSection}`}>
        <div className={styles.sectionTitle}><span className={styles.orangeRule} /><h2>Our leadership</h2><p>A team of passionate experts, dedicated to your success.</p></div>
        <div className={styles.leadership}>{leaders.map(([name, role, image, position]) => <article key={name}><div className={styles.personPlaceholder}><MediaImage src={image} alt="" fit="cover" position={position} /></div><div><h3>{name}</h3><p>{role}</p></div></article>)}</div>
      </section>

      <section className={styles.expertBand}><Users size={64} /><div><h2>Our expert consultants</h2><p>Get guidance from experienced study-abroad consultants who understand your goals and know what it takes to get you there.</p></div></section>

      <section className={`${styles.section} ${styles.servicesSection}`}>
        <div className={styles.sectionTitle}><span className={styles.orangeRule} /><h2>Our services</h2></div>
        <div className={styles.services}>{["Profile and pathway strategy", "University shortlisting", "Application management", "Essays and personal statements", "Interview preparation", "Offers, finance and visas"].map((service, index) => <article key={service}><b>{index + 1}</b><span>{service}</span></article>)}</div>
      </section>

      <section className={`${styles.section} ${styles.destinationsSection}`}>
        <div className={styles.sectionTitle}><span className={styles.orangeRule} /><h2>Where our students are headed</h2><p>Students choose different destinations, courses and futures. The common thread is a clearer plan for what comes next.</p></div>
        <div className={styles.destinationGrid}>{destinations.map(([destination, image, alt]) => <article key={destination}><div className={styles.destinationPlaceholder}><MediaImage src={image} alt={alt} fit="cover" position="center 45%" /></div><strong>{destination}</strong></article>)}</div>
      </section>

      <section className={`${styles.section} ${styles.outcomesSection}`}>
        <div className={styles.sectionTitle}><span className={styles.orangeRule} /><h2>A closer look at student outcomes</h2></div>
        <div className={styles.outcomeTable}><div className={styles.tableHead}><span>University</span><span>Programme</span><span>Student journey / outcome</span></div>{outcomes.map(([university, programme, outcome]) => <div className={styles.tableRow} key={university}><strong>{university}</strong><span>{programme}</span><span>{outcome}</span></div>)}</div>
      </section>

      <section className={`${styles.section} ${styles.testimonialsSection}`}>
        <div className={styles.sectionTitle}><span className={styles.orangeRule} /><h2>The people behind every milestone</h2></div>
        <StudentTestimonials />
      </section>

      <section className={styles.opportunityBand}><div><h2>A world of opportunities awaits our students.</h2><p>From top universities to global career paths, our students are building a future without limits.</p></div><div className={styles.opportunityPlaceholder}><MediaImage src="/editorial/supplied/study-group.avif" alt="Students working together in a library" fit="cover" position="center 40%" /></div></section>

      <section className={styles.finalCta}><div><h2>Your next chapter starts here.</h2><p>Get free counselling from our experts and start your study abroad journey today.</p></div><Link className="button button-primary" href="#consultation">Book free counselling <ArrowRight size={17} /></Link></section>
      <CountryCounselling country="Study abroad" id="consultation" />
      <Footer />
    </main>
  );
}

export const metadata = {
  title: "Our Success Stories | One Window",
  description: "Student outcomes and milestones from One Window journeys.",
};
