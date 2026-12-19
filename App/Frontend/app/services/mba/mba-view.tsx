import { ArrowRight } from "lucide-react";
import Link from "@/app/lib/page-link";
import { Footer } from "../../components/footer";
import { MediaImage } from "../../components/media-image";
import { Navigation } from "../../components/navigation";
import { CountryCounselling } from "../../countries/country-counselling";
import styles from "../bachelors/bachelors.module.css";
import "./mba.css"; // rules only this component uses, split out of globals.css

const support = [
  ["Identify what an MBA needs to deliver", "We review your career progression, the decisions you’ve owned and the roles you’re aiming for. Together we identify which gaps an MBA could help you close and which schools offer the learning or recruiting access you need."],
  ["Shortlist schools around your priorities", "We help you compare cohort experience, course content, alumni outcomes and career support. If you plan to keep working, we also look at the schedule, travel requirements and scope for employer support."],
  ["Show how your responsibilities have grown", "We help you select examples for your CV, essays and interviews that show how you make decisions, influence others and deliver results. We also help you plan application rounds and choose referees who can speak to your work."],
] as const;
const destinations = [
  ["United States", "Which employers recruit from the school, and does the timetable leave room for a summer internship?", "/destinations/usa.avif", "/countries/usa"],
  ["United Kingdom", "If you choose an accelerated MBA, when does recruiting start and how much time will you have to explore a new industry?", "/destinations/uk.avif", "/countries/uk"],
  ["Europe", "Where do graduates work, and what languages do employers expect in your target roles?", "/destinations/switzerland-italy.avif", "/countries/europe"],
  ["Canada", "How strong are the school’s employer and alumni connections in the cities you’d consider working in?", "/destinations/canada.avif", "/countries/canada"],
  ["Singapore", "How closely do the school’s alumni and employer networks match the Asian markets you want to work in?", "/destinations/singapore.avif", "/countries/singapore"],
  ["Australia", "Which local employers engage with the programme, and how do graduates with comparable experience use the degree?", "/destinations/australia.avif", "/countries/australia"],
] as const;
const formats = [
  ["Full-time MBA", "You can step away from work and want to focus on a career change or broader management education.", "Internship timing, recruiting access, programme length and income you may give up."],
  ["Family Business MBA", "You are preparing to take on a larger role in your family business, manage succession or lead expansion.", "Family governance, succession planning, growth strategy and opportunities to apply learning to your business."],
  ["Executive MBA", "You already lead teams or a business and want to grow while staying in your role.", "Cohort seniority, employer support, travel commitments and career services for experienced professionals."],
] as const;
const goals = [
  ["Lead a business unit", "Look for strategy, managerial finance and projects that put you in charge of decisions across functions."],
  ["Move into consulting or product management", "Look for client or product projects, relevant alumni and recruiting access for the role you want."],
  ["Expand a venture or family business", "Look for entrepreneurship electives, founder networks and opportunities to work on a real growth decision."],
] as const;
const journey = [
  ["Clarify your next move", "Review your career progression, leadership responsibilities and goals. Decide what an MBA needs to offer to justify the time and cost."],
  ["Build a shortlist", "Compare schools by cohort experience, curriculum, recruiting access, alumni outcomes and study format."],
  ["Plan around work", "Map application rounds, test requirements and scholarship deadlines alongside work commitments, references and study leave."],
  ["Make your experience count", "Use your CV and essays to show where you took responsibility, influenced a decision or delivered measurable results."],
  ["Weigh your offers", "Compare tuition, living costs, funding and time away from work. Check whether each school supports the change you want to make."],
  ["Prepare for enrolment", "Coordinate your start date with work and prepare for visa, relocation and enrolment where applicable."],
] as const;
const faqs = [
  ["Should I choose an MBA, an Executive MBA or a specialised master’s?", "An MBA may suit you if you want broader management education or access to recruiting in a new function. An Executive MBA may be worth exploring if you already hold substantial responsibility and want to stay in your role while studying. If your target role requires deeper expertise in finance, analytics or another field, compare specialised master’s programmes as well."],
  ["Does leadership experience count if I’ve never managed a team?", "Ownership can take several forms. Leading a launch, coordinating across departments, mentoring colleagues or winning support for a difficult decision can all give you material for an MBA application. Explain what you were responsible for and what changed because of your work."],
  ["How can I judge whether an MBA is worth the investment?", "Start with the roles or business outcomes you’re pursuing. Read the school’s employment report, speak with alumni whose starting points resemble yours, and add tuition, living expenses and any income you’d give up. Ask the school which career services are available to students in your format."],
  ["Will I need the GMAT or GRE?", "Check each school’s policy for your chosen MBA format and intake. If a school offers waivers, review its criteria early so you have time to prepare if you need a test."],
  ["How early should I start if I’m working full-time?", "Work backwards from your earliest application or funding deadline. Allow time for test preparation, essays and professional references, and check when you’d need to discuss sponsorship, study leave or a notice period."],
  ["Can One Window help me compare funding and the full cost?", "Yes. We help you check scholarship options and compare offers. Alongside tuition and living expenses, factor in travel for campus sessions, income you may give up and any employer sponsorship you can confirm."],
] as const;
const counsel = "#consultation";

export function MbaView() {
  return <main className={`${styles.page} mba-service-page`}>
    <Navigation counsellingHref="#consultation" />
    <section className={styles.hero}><div className={styles.heroMedia}><MediaImage loading="eager" fetchPriority="high" src="/editorial/supplied/student-focus.avif" alt="Professionals collaborating in an international learning environment" fit="cover" position="center" /></div><div className={`shell ${styles.heroInner}`}><p className="mba-eyebrow">POSTGRADUATE STUDY</p><h1>Build on your experience with an MBA</h1><p className={styles.lede}>You’ve led projects, managed people or built a business. What would help you take on the next set of decisions? One Window helps experienced professionals compare MBA programmes by the roles they want, the peers they’ll learn from and the time they can commit.</p><Link className="button button-primary" href={counsel}>Talk through your MBA options <ArrowRight size={17}/></Link></div></section>
    <section className={styles.signals}><div className={`shell ${styles.signalGrid}`}>{[["01","Start with your direction","Understand your career goals before choosing a course or country."],["02","Compare the complete picture","Look beyond rankings to curriculum, cost, outcomes and opportunities."],["03","Move with a clear plan","Bring applications, funding, deadlines and visa preparation together."]].map(([n,t,d])=><article key={n}><strong>{n}</strong><h2>{t}</h2><p>{d}</p></article>)}</div></section>
    <section className={styles.section}><div className="shell"><div className={styles.heading}><h2>How One Window helps you choose and apply</h2></div><div className={styles.offerGrid}>{support.map(([t,d],i)=><article className={styles.offerCard} key={t}><div className={styles.offerPhoto}><MediaImage src={["/editorial/supplied/campus-students.avif","/editorial/supplied/study-group.avif","/editorial/supplied/student-conversation.avif"][i]} alt="" fit="cover" position="center" /></div><strong>0{i+1}</strong><h3>{t}</h3><p>{d}</p></article>)}</div></div></section>
    <section className={`${styles.section} ${styles.tinted}`}><div className="shell"><div className={styles.heading}><h2>A clearer route from ambition to application.</h2></div><ol className="mba-process">{[["Profile and career review","Understand your academic background, professional experience and future goals."],["Programme and university selection","Shortlist programmes based on academic fit, career relevance, entry requirements and affordability."],["Application planning","Coordinate documents, tests, deadlines, essays, applications and visa preparation."]].map(([t,d],i)=><li key={t}><strong>0{i+1}</strong><div><h3>{t}</h3><p>{d}</p></div></li>)}</ol></div></section>
    <section className={`${styles.section} ${styles.tinted}`}><div className="shell"><div className={styles.heading}><h2>Compare destinations by your career goals</h2><p>Choose an MBA that fits your career. Every destination offers a different academic experience and career environment. We help you compare the options against the future you want to build.</p></div><div className={styles.destinationGrid}>{destinations.map(([name,text,image,href])=><Link className={styles.destinationCard} href={href} key={name}><div className={styles.destinationPhoto}><MediaImage src={image} alt="" fit="cover" position="center" /></div><h3>{name}</h3><p>{text}</p><span>Explore {name} <ArrowRight size={15}/></span></Link>)}</div><Link className={styles.inlineLink} href={counsel}>Choose an MBA that fits your career <ArrowRight size={15}/></Link></div></section>
    <section className={styles.section}><div className="shell"><div className={styles.heading}><h2>Find the programme that fits your next move.</h2></div><div className="mba-format-table">{formats.map(([name,fit,consider])=><article key={name}><h3>{name}</h3><div><strong>When it may fit</strong><p>{fit}</p></div><div><strong>What to consider</strong><p>{consider}</p></div></article>)}</div><Link className={styles.inlineLink} href={counsel}>Match the learning to the work you want to do <ArrowRight size={15}/></Link></div></section>
    <section className={`${styles.section} ${styles.tinted}`}><div className="shell"><div className={styles.heading}><h2>Match the learning to the work you want to do</h2></div><div className={styles.offerGrid}>{goals.map(([t,d],i)=><article className={styles.offerCard} key={t}><strong>0{i+1}</strong><h3>{t}</h3><p>{d}</p></article>)}</div></div></section>
    <section className={`${styles.section} ${styles.journeySection}`}><div className="shell"><div className={styles.heading}><h2>Six clear steps from career planning to enrolment.</h2></div><ol className={styles.journey}>{journey.map(([t,d],i)=><li key={t}><strong>{String(i+1).padStart(2,"0")}</strong><h3>{t}</h3><p>{d}</p></li>)}</ol></div></section>
    <section className={`${styles.section} ${styles.tinted}`}><div className="shell"><div className={styles.heading}><h2>Learn from alumni who made a similar move</h2><p>Ask to speak with graduates from your industry or at a similar career stage. If you’re switching fields, ask how they got their first interview. If you’re staying in your organisation, ask what new responsibilities they took on and how they applied what they learned. If you run a business, look for founders who used the programme to test a market or tackle a specific growth decision.</p></div><div className="mba-alumni-note"><strong>Alumni conversations</strong><p>We’ll help you identify the right questions for graduates and compare what you learn with your own career decision.</p></div></div></section>
    <section className={styles.section}><div className={`shell ${styles.faqWrap}`}><div className={styles.heading}><h2>Questions experienced MBA applicants ask</h2></div><div className={styles.faqList}>{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>
    <section className={styles.end}><div className={`shell ${styles.endInner}`}><div><h2>Talk through what you want from an MBA</h2><p>Bring your CV and the decision you’re weighing. We’ll help you identify MBA formats and schools worth exploring based on your career goals, work commitments and budget.</p></div><Link className="button button-light" href={counsel}>Book free counselling <ArrowRight size={17}/></Link></div></section><CountryCounselling country="MBA study" id="consultation" /><Footer />
  </main>;
}
