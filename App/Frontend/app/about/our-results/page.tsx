import Link from "@/app/lib/page-link";
import { ArrowRight, CheckCircle2, GraduationCap, Trophy, Users } from "lucide-react";
import { Footer } from "../../components/footer";
import { MediaImage } from "../../components/media-image";
import { Navigation } from "../../components/navigation";
import { CountryCounselling } from "../../countries/country-counselling";
import styles from "../results/results.module.css";

const destinations = [
  ["Boston University", "/images/university-campus-thumbnail.svg"],
  ["Northeastern University", "/images/university-campus-thumbnail.svg"],
  ["Columbia University", "/images/university-campus-thumbnail.svg"],
  ["Arizona State University", "/images/university-campus-thumbnail.svg"],
  ["UMass Boston", "/images/university-campus-thumbnail.svg"],
  ["New York University", "/images/university-campus-thumbnail.svg"],
] as const;
const outcomes = [["Boston University", "Entrepreneurship and Innovation", "Profile evaluation, university selection and visa guidance."], ["Northeastern University", "MS Mechanical Engineering", "Application planning and interview preparation."], ["Columbia University", "Master’s programme", "A focused shortlist built around academic fit."], ["Arizona State University", "MS Computer Science", "Support for a future in machine learning and AI."], ["UMass Boston", "Graduate programme", "Programme selection with visa support."], ["NYU", "Transfer admission", "A clearer transfer plan and next-step timeline."]];
const people = [
  ["Ashish Saraf", "Boston University", "/students/ashish-portrait.avif", "A late start, turned into a Boston University admit."],
  ["Ishaan Purey", "Northeastern University", "/students/ishaan-portrait.avif", "From rejection to renewed confidence and Northeastern."],
  ["Riya Sancheti", "Columbia University", "/students/riya-portrait.avif", "Five offers, including two Ivy League admits."],
  ["Shivam Sibal", "Arizona State University", "/students/shivam-portrait.avif", "A smooth path from shortlisting to ASU."],
  ["Prakshi", "UMass Boston", "/students/prakshi-portrait.avif", "Supported at every step of the journey to Boston."],
  ["Vyshnavi", "New York University", "/students/vyshnavi-portrait.avif", "A complex transfer journey, completed with confidence."],
] as const;
export default function OurResultsPage() {
  return <main className={styles.page}>
    <Navigation counsellingHref="#consultation" />
    <section className={styles.hero}><div><h1>Real journeys.<br /><em>Remarkable</em> next steps.</h1><p>Our students have reached world-class universities and are building successful careers across the globe.</p><span className={styles.orangeRule} /></div><div className={styles.heroPlaceholder}><MediaImage loading="eager" fetchPriority="high" src="/editorial/supplied/campus-students.avif" alt="International students collaborating on campus" fit="cover" position="center 35%" /></div></section>
    <section className={styles.stats}>{[["18+", "Years of experience", GraduationCap], ["13K+", "Student profiles processed", Users], ["98%", "Admissions and visas approved", CheckCircle2], ["$12M", "Successful scholarships", Trophy]].map(([value, label, Icon]) => <article key={label as string}><Icon size={23} /><strong>{value as string}</strong><span>{label as string}</span></article>)}</section>
    <section className={`${styles.section} ${styles.difference}`}><div><span className={styles.orangeRule} /><h2>Where our students are headed</h2><p>Students choose different destinations, courses and futures. The common thread is a clearer plan for what comes next.</p><Link href="#consultation">Book free counselling <ArrowRight size={16} /></Link></div><div className={styles.widePlaceholder}><MediaImage src="/editorial/supplied/student-conversation.avif" alt="A diverse advising conversation" fit="cover" position="center 40%" /></div></section>
    <section className={styles.section}><div className={styles.destinationGrid}>{destinations.map(([destination, image]) => <article key={destination}><div className={styles.destinationPlaceholder}><MediaImage src={image} alt="" fit="cover" position="center 18%" /></div><strong>{destination}</strong></article>)}</div></section>
    <section className={styles.section}><div className={styles.sectionTitle}><span className={styles.orangeRule} /><h2>A closer look at student outcomes</h2></div><div className={styles.outcomeTable}><div className={styles.tableHead}><span>University</span><span>Programme</span><span>Student journey / outcome</span></div>{outcomes.map(([university, programme, outcome]) => <div className={styles.tableRow} key={university}><strong>{university}</strong><span>{programme}</span><span>{outcome}</span></div>)}</div></section>
    <section className={styles.section}><div className={styles.sectionTitle}><span className={styles.orangeRule} /><h2>The people behind every milestone</h2></div><div className={styles.peopleGrid}>{people.map(([name, place, image, note]) => <article key={name}><div className={styles.personPlaceholder}><MediaImage src={image} alt="" fit="cover" position="center 18%" /></div><strong>{name}</strong><small>{place}</small><p>{note}</p></article>)}</div></section>
    <section className={styles.opportunityBand}><div><h2>A world of opportunities awaits our students.</h2><p>From top universities to global career paths, our students are building a future without limits.</p></div><div className={styles.opportunityPlaceholder}><MediaImage src="/editorial/supplied/study-group.avif" alt="Students working together in a library" fit="cover" position="center 40%" /></div></section>
    <section className={styles.finalCta}><div><h2>Your next chapter starts here.</h2><p>Get free counselling from our experts and start your study abroad journey today.</p></div><Link className="button button-primary" href="#consultation">Book free counselling <ArrowRight size={17} /></Link></section>
    <CountryCounselling country="Study abroad" id="consultation" />
    <Footer />
  </main>;
}

export const metadata = {
  title: "Our Results | One Window",
  description: "Admissions, visa approvals and scholarships achieved by One Window students.",
};
