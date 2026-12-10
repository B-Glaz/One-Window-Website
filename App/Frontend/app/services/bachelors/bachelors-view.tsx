import { ArrowRight } from "lucide-react";
import Link from "@/app/lib/page-link";
import { Footer } from "../../components/footer";
import { MediaImage } from "../../components/media-image";
import { Navigation } from "../../components/navigation";
import { PremiumTeaser } from "../../components/premium-teaser";
import { CountryCounselling } from "../../countries/country-counselling";
import { servicePages } from "../../institution-pages";
import styles from "./bachelors.module.css";

const page = servicePages["bachelors-recruitment"];

const destinationMedia: Record<string, { image: string; href: string; position: string }> = {
  US: { image: "/destinations/usa.avif", href: "/countries/usa", position: "center" },
  GB: { image: "/destinations/uk.avif", href: "/countries/uk", position: "center" },
  CA: { image: "/destinations/canada.avif", href: "/countries/canada", position: "center" },
  AU: { image: "/destinations/australia.avif", href: "/countries/australia", position: "center" },
  SG: { image: "/destinations/singapore.avif", href: "/countries/singapore", position: "center" },
  CH: { image: "/destinations/switzerland-italy.avif", href: "/countries/europe", position: "center" },
};

const offerMedia = [
  ["/editorial/supplied/student-conversation.avif", "center 35%"],
  ["/editorial/supplied/campus-students.avif", "center 45%"],
  ["/editorial/supplied/study-group.avif", "center 40%"],
] as const;

const signals = [
  ["01", "Start with fit", "Course, country and profile before applications."],
  ["02", "See the whole route", "Tests, deadlines, funding and visa in one view."],
  ["03", "Move with clarity", "One practical next step after every conversation."],
] as const;

export function BachelorsView() {
  return (
    <main className={`${styles.page} bachelors-service-page`}>
      <Navigation counsellingHref="#consultation" />

      <section className={styles.hero}>
        <div className={styles.heroMedia} aria-hidden="true">
          <MediaImage loading="eager" fetchPriority="high" src="/editorial/supplied/campus-students.avif" alt="Students collaborating on campus" fit="cover" position="center 32%" />
        </div>
        <div className={`shell ${styles.heroInner}`}>
          <h1>{page.title}</h1>
          <p className={styles.lede}>{page.intro}</p>
          <Link className="button button-primary" href="#consultation">
            Book free counselling <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section className={styles.signals} aria-label="Bachelor planning signals">
        <div className={`shell ${styles.signalGrid}`}>
          {signals.map(([number, title, text]) => (
            <article key={number}>
              <strong>{number}</strong>
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className="shell">
          <div className={styles.heading}>
            <h2>Support that makes the opportunity clearer.</h2>
          </div>
          <div className={styles.offerGrid}>
            {page.offers.map(([title, text], index) => (
              <article className={styles.offerCard} key={title}>
                <div className={styles.offerPhoto}>
                  <MediaImage src={offerMedia[index][0]} alt="" fit="cover" position={offerMedia[index][1]} />
                </div>
                <strong>{String(index + 1).padStart(2, "0")}</strong>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.tinted}`}>
        <div className="shell">
          <ol className={styles.momentumList}>
            {page.initiatives.map(([title, text], index) => (
              <li key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {page.destinations ? (
        <section className={`${styles.section} ${styles.tinted}`}>
          <div className="shell">
            <div className={styles.heading}>
              <h2>One goal, many world-class routes.</h2>
              <p>Each destination offers something different. We help you compare them honestly.</p>
            </div>
            <div className={styles.destinationGrid}>
              {page.destinations.map(([code, name, text]) => {
                const media = destinationMedia[code];
                return (
                  <Link className={styles.destinationCard} href={media.href} key={name}>
                    <div className={styles.destinationPhoto}>
                      <MediaImage src={media.image} alt="" fit="cover" position={media.position} />
                    </div>
                    <h3>{name}</h3>
                    <p>{text}</p>
                    <span>Explore {name} <ArrowRight size={15} /></span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      <section className={styles.ctaBand}>
        <div className={`shell ${styles.ctaInner}`}>
          <div>
            <h2>Not sure where to begin? Start with the questions.</h2>
          </div>
          <Link className="button button-light" href="#consultation">
            Book free counselling <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {page.programmes ? (
        <section className={`${styles.section} ${styles.tinted}`}>
          <div className="shell">
            <div className={styles.heading}>
              <h2>Find the degree that leads where you want to go.</h2>
            </div>
            <div className={styles.programmeGrid}>
              {page.programmes.map(([title, programmes, careers]) => (
                <article className={styles.programmeCard} key={title}>
                  <h3>{title}</h3>
                  <p className={styles.meta}>Programmes</p>
                  <div className={styles.pills}>
                    {programmes.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  <p className={styles.meta}>Careers</p>
                  <div className={`${styles.pills} ${styles.pillsMuted}`}>
                    {careers.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  <Link className={styles.inlineLink} href="#consultation">
                    Book free counselling <ArrowRight size={15} />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <PremiumTeaser text="Not sure which degree fits? Premium Mentorship helps your child understand their strengths before choosing a course or country." />

      {page.journey ? (
        <section className={`${styles.section} ${styles.journeySection}`}>
          <div className="shell">
            <div className={styles.heading}>
              <h2>Six clear steps from interest to enrolment.</h2>
            </div>
            <ol className={styles.journey}>
              {page.journey.map(([title, text, label], index) => (
                <li key={title}>
                  <strong>{String(index + 1).padStart(2, "0")}</strong>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <small>{label}</small>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {page.testimonials ? (
        <section className={`${styles.section} ${styles.tinted}`}>
          <div className="shell">
            <div className={styles.heading}>
              <h2>Real students. Real journeys.</h2>
            </div>
            <div className={styles.storyGrid}>
              {page.testimonials.map(([name, destination, quote, image]) => (
                <article className={styles.storyCard} key={name}>
                  {image ? (
                    <div className={styles.storyPhoto}>
                      <MediaImage src={image} alt="" fit="cover" position="center 18%" />
                    </div>
                  ) : null}
                  <p>{quote}</p>
                  <strong>{name}</strong>
                  <small>{destination}</small>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {page.faqs ? (
        <section className={styles.section}>
          <div className={`shell ${styles.faqWrap}`}>
            <div className={styles.heading}>
              <h2>The questions every family asks.</h2>
            </div>
            <div className={styles.faqList}>
              {page.faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className={styles.end}>
        <div className={`shell ${styles.endInner}`}>
          <div>
            <h2>Let’s shape the right route together.</h2>
          </div>
          <Link className="button button-light" href="#consultation">
            Book free counselling <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <CountryCounselling country="Bachelor's study" id="consultation" />
      <Footer />
    </main>
  );
}
