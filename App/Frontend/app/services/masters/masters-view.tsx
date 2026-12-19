import { ArrowRight } from "lucide-react";
import Link from "@/app/lib/page-link";
import { Footer } from "../../components/footer";
import { MediaImage } from "../../components/media-image";
import { Navigation } from "../../components/navigation";
import { CountryCounselling } from "../../countries/country-counselling";
import styles from "../bachelors/bachelors.module.css";
import "./masters.css"; // rules only this component uses, split out of globals.css

const pathways = [
  ["Deepen your expertise", "If you already work in finance, engineering or technology, look for a course that takes you further into the work you want to do. An investment operations professional targeting portfolio analysis, for example, could compare finance degrees by their coverage of valuation, portfolio construction and applied investment projects."],
  ["Move into a different field", "If you’re moving from marketing into analytics, look for programmes that build skills in statistics and programming and let you apply them to business problems. Check entry prerequisites and whether internships or client projects give you a way to demonstrate those skills."],
  ["Take on broader responsibility", "If you want to move from a technical role into product, operations or team leadership, compare an MBA with degrees in engineering management, technology management or the field you want to lead. Look at cohort experience, the kinds of projects you’ll take on and where graduates go next."],
] as const;
const support = [
  ["Counselling and profile review", "We look at what you’ve done since graduation, from projects you’ve owned and teams you’ve worked with to skills you’ve built on the job. We help you connect that experience to the role you want and identify any gaps to address before applying."],
  ["Programme and university shortlisting", "We help you compare specialised MSc degrees, professional master’s programmes and MBAs against the work you want to do next. Look at modules, industry projects, alumni outcomes and the cohort’s experience, then narrow the list by cost, duration and study format."],
  ["Application and admission support", "We help you plan tests and deadlines around work and use specific examples from your career in your CV, statement of purpose and interviews. Once you have offers, we help you weigh funding, compare enrolment dates with your notice period and prepare for your visa and move."],
] as const;
const destinations = [
  ["United States", "Compare thesis and coursework options. Check which programmes offer capstones, lab experience or graduate assistantships.", "/destinations/usa.avif", "/countries/usa"],
  ["United Kingdom", "Explore one-year taught master’s options and compare module choices, dissertation formats and the pace of study.", "/destinations/uk.avif", "/countries/uk"],
  ["Canada", "Compare research and professional degrees. If a co-op matters to you, check whether it’s built into the programme and how placements work.", "/destinations/canada.avif", "/countries/canada"],
  ["Australia", "Compare coursework and research pathways, with a close look at industry projects, supervision and programme length.", "/destinations/australia.avif", "/countries/australia"],
  ["Singapore", "Explore postgraduate study in technology, finance or management, and check how each programme connects students with industry.", "/destinations/singapore.avif", "/countries/singapore"],
  ["Europe", "Compare options in countries such as France, Italy and the Netherlands. Check teaching language, tuition and the role of internships or research.", "/destinations/switzerland-italy.avif", "/countries/europe"],
] as const;
const fields = [
  ["Business and management", ["Management", "Marketing Analytics", "Supply Chain Management"], ["Business analyst", "marketing analyst", "supply chain analyst"]],
  ["Finance and economics", ["Finance", "Financial Engineering", "Applied Economics"], ["Investment analyst", "quantitative analyst", "economic analyst"]],
  ["Computing and data", ["Computer Science", "Artificial Intelligence", "Data Science"], ["Software engineer", "machine learning engineer", "data scientist"]],
  ["Engineering and technology", ["Mechanical Engineering", "Robotics", "Engineering Management"], ["Design engineer", "robotics engineer", "technical project manager"]],
  ["Health and life sciences", ["Biotechnology", "Bioinformatics", "Public Health"], ["Biotech research associate", "bioinformatics analyst", "public health analyst"]],
  ["Design and public policy", ["Human–Computer Interaction", "Urban Planning", "Public Policy"], ["UX researcher", "urban planner", "policy analyst"]],
] as const;
const journey = [
  ["Define your next move.", "Identify roles you’d want after graduation and the skills, credentials or experience employers ask for."],
  ["Compare programmes and formats.", "Check prerequisites, cohort profiles and graduate outcomes. Decide whether full-time or part-time study fits your career plans."],
  ["Plan around work.", "Schedule required tests, request transcripts and check whether each programme accepts a professional reference. Leave room for work commitments and scholarship deadlines."],
  ["Show what you’ve done.", "Use your CV and statement of purpose to explain the problems you’ve solved, the results you’ve delivered and what you need to learn next."],
  ["Compare offers on the same terms.", "Weigh modules, career support, scholarships, total cost and any income you’d give up. Use admissions interviews to ask how the programme supports people making a move like yours."],
  ["Plan the transition.", "Once you’ve chosen a programme, align your start date with your notice period or study leave, and prepare for enrolment, visa and relocation."],
] as const;
const stories = [
  ["Nishtha Jain", "University of Cincinnati", "While living in Bhopal, Nishtha worked with One Window remotely by phone and video, from choosing universities through the visa process."],
  ["Virang Nilesh Mehta", "University of Surrey", "Virang turned to One Window for help identifying universities and received guidance through the visa process."],
  ["Rajveer Singh", "University of Wisconsin", "Rajveer’s family valued having several university options to consider before making a final decision."],
] as const;
const faqs = [
  ["When should I start planning my master’s abroad?", "Start around 12 months before your intended intake if you need to prepare for tests alongside work, request references or apply for funding. Work backwards from the earliest deadline and factor in your notice period or study leave."],
  ["Can I use a master’s to switch fields?", "Yes, if the course builds the skills and gives you the practical experience the new field expects. Look at required coursework, projects or internships, and the roles career-switching graduates have moved into. Use your application to show how your previous experience transfers."],
  ["Should I choose an MBA or a specialised master’s?", "Start with the role you’re aiming for. Compare an MBA if you want broader exposure across functions and leadership. Compare a specialised master’s if you need depth in an area such as finance, data or engineering. Check how your experience fits the cohort and what roles graduates move into."],
  ["Can I study while continuing to work?", "If you want to stay employed, look for part-time, online or blended formats. Ask about live class times, campus visits, weekly workload and access to career services. If you’re considering full-time study abroad, factor in notice periods, relocation and time away from work."],
  ["Will I need the GRE, GMAT or an English-language test?", "Requirements vary by programme. Check each university’s test and waiver policies before booking an exam, and allow enough time to prepare alongside work."],
  ["Can One Window help me with scholarships and affordability?", "Yes. We help you compare scholarships, assistantships where available and education loan options. When you weigh offers, include living costs and any income you’d give up so you can assess the full cost of studying."],
  ["Is the first counselling session free?", "Yes. Bring your CV and a sense of what you want to do next. If you’re still deciding whether to study, we can use the conversation to clarify what a degree would need to offer for it to be worthwhile."],
] as const;

const counsel = "#consultation";

export function MastersView() {
  return <main className={`${styles.page} masters-service-page`}>
    <Navigation counsellingHref="#consultation" />
    <section className={styles.hero}>
      <div className={styles.heroMedia}><MediaImage loading="eager" fetchPriority="high" src="/editorial/supplied/student-focus.avif" alt="Graduate professionals collaborating in a learning environment" fit="cover" position="center" /></div>
      <div className={`shell ${styles.heroInner}`}><h1>Is a master’s the right next move for your career?</h1><p className={styles.lede}>A few years into your career, the decision to study again comes with sharper questions. What role would the degree help you move into? Could you keep working while you study? Is it worth stepping away from a salary? One Window helps graduates and working professionals compare master’s programmes abroad and decide which option makes sense for their goals, budget and timing.</p><Link className="button button-primary" href={counsel}>Book free counselling <ArrowRight size={17} /></Link></div>
    </section>
    <section className={styles.signals} aria-label="Master’s decision points"><div className={`shell ${styles.signalGrid}`}>{[["01","Build on your experience.","Choose a programme that deepens your expertise, prepares you to lead, or helps you move into a new field."],["02","Weigh the full investment.","Compare tuition, living costs and any income you’d give up during full-time study."],["03","Look at where graduates go.","Check the roles alumni move into, the employers they join and whether the programme gives you access to the projects, internships or network you need."]].map(([n,t,d])=><article key={n}><strong>{n}</strong><h2>{t}</h2><p>{d}</p></article>)}</div></section>
    <section className={styles.section}><div className="shell"><div className={styles.heading}><h2>What do you want the degree to do?</h2></div><div className={styles.offerGrid}>{pathways.map(([t,d],i)=><article className={styles.offerCard} key={t}><div className={styles.offerPhoto}><MediaImage src={["/editorial/supplied/campus-students.avif","/editorial/supplied/study-group.avif","/editorial/supplied/student-conversation.avif"][i]} alt="" fit="cover" position="center" /></div><strong>0{i+1}</strong><h3>{t}</h3><p>{d}</p></article>)}</div></div></section>
    <section className={`${styles.section} ${styles.tinted}`}><div className="shell"><div className={styles.heading}><h2>How One Window helps you choose and apply</h2></div><div className={styles.offerGrid}>{support.map(([t,d],i)=><article className={styles.offerCard} key={t}><strong>0{i+1}</strong><h3>{t}</h3><p>{d}</p></article>)}</div></div></section>
    <section className={`${styles.section} ${styles.tinted}`}><div className="shell"><div className={styles.heading}><h2>Where to study for your master’s</h2><p>If you’re relocating, look at where employers in your target sector recruit, when internships and graduate hiring take place, and whether that timing fits the programme calendar.</p></div><div className={styles.destinationGrid}>{destinations.map(([name,text,image,href])=><Link className={styles.destinationCard} href={href} key={name}><div className={styles.destinationPhoto}><MediaImage src={image} alt="" fit="cover" position="center" /></div><h3>{name}</h3><p>{text}</p><span>Explore {name} <ArrowRight size={15}/></span></Link>)}</div><Link className={styles.inlineLink} href={counsel}>Get help comparing destinations <ArrowRight size={15}/></Link></div></section>
    <section className={`${styles.section} ${styles.tinted}`}><div className="shell"><div className={styles.heading}><h2>Explore master’s programmes by field</h2></div><div className={styles.programmeGrid}>{fields.map(([title,programmes,careers])=><article className={styles.programmeCard} key={title}><h3>{title}</h3><p className={styles.meta}>Programmes to explore</p><div className={styles.pills}>{programmes.map((x)=><span key={x}>{x}</span>)}</div><p className={styles.meta}>Example career paths</p><div className={`${styles.pills} ${styles.pillsMuted}`}>{careers.map((x)=><span key={x}>{x}</span>)}</div></article>)}</div><Link className={styles.inlineLink} href={counsel}>Talk to a counsellor about your field <ArrowRight size={15}/></Link></div></section>
    <section className={`${styles.section} ${styles.journeySection}`}><div className="shell"><div className={styles.heading}><h2>Six steps from your first conversation to enrolment</h2></div><ol className={styles.journey}>{journey.map(([t,d],i)=><li key={t}><strong>{String(i+1).padStart(2,"0")}</strong><h3>{t}</h3><p>{d}</p></li>)}</ol></div></section>
    <section className={`${styles.section} ${styles.tinted}`}><div className="shell"><div className={styles.heading}><h2>Student experiences</h2></div><div className={styles.storyGrid}>{stories.map(([name,uni,text])=><article className={styles.storyCard} key={name}><p>{text}</p><strong>{name}</strong><small>{uni}</small></article>)}</div></div></section>
    <section className={styles.ctaBand}><div className={`shell ${styles.ctaInner}`}><div><h2>Read more in the One Window Master’s Handbook</h2></div><Link className="button button-light" href="https://onewindow.co/masters-handbook/">Explore the Master’s Handbook <ArrowRight size={17}/></Link></div></section>
    <section className={styles.section}><div className={`shell ${styles.faqWrap}`}><div className={styles.heading}><h2>Frequently asked questions</h2></div><div className={styles.faqList}>{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>
    <section className={styles.end}><div className={`shell ${styles.endInner}`}><div><h2>Talk through your next career move</h2><p>Tell us what you do today and what you’d like to be doing in three to five years. We’ll help you work out where a master’s could fit and which programmes are worth a closer look.</p></div><Link className="button button-light" href={counsel}>Book free counselling <ArrowRight size={17}/></Link></div></section>
    <CountryCounselling country="Master's study" id="consultation" />
    <Footer />
  </main>;
}
