/* eslint-disable @next/next/no-html-link-for-pages */
import { ArrowRight, Landmark } from "lucide-react";
import Image from "next/image";
import { CountryOrbit } from "./components/country-orbit";
import { ZohoContactForm } from "./components/zoho-contact-form";
import { Footer } from "./components/footer";
import { MediaImage } from "./components/media-image";
import { Navigation } from "./components/navigation";
import { PremiumTeaser } from "./components/premium-teaser";
import { StudentTestimonials } from "./components/student-testimonials";
import { getAllArticles } from "./lib/content/blog";
import { getHomeContent } from "./lib/content/home";
export default async function Home() {
  const articles = (await getAllArticles()).slice(0, 3);
  const { proof, universities, team, services, steps } = getHomeContent();
  return (
    <main className="home-page">
      {/* Primary Navigation and Hero */}
      <Navigation />
      <CountryOrbit />

      {/* Trust and Accreditation */}
      <section className="strategy-proof">
        <div className="shell strategy-proof-grid">
          {proof.map(({ value, label }) => (
            <div className="strategy-proof-item" key={value}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>
      <section
        className="section-pad accreditation-section"
        aria-labelledby="accreditation-heading"
      >
        <div className="shell">
          <div className="trust-canvas reveal">
            <div className="trust-overview">
              <div className="trust-heading">
                <h2 id="accreditation-heading">Accreditations &amp; memberships</h2>
                <p>Independent professional standards behind more than eighteen years of international education guidance.</p>
              </div>
              <div className="trust-years" aria-label="More than 18 years of experience">
                <strong>18<span>+</span></strong>
                <span>Years of experience</span>
              </div>
            </div>
            <div className="accreditation-marks" aria-label="Accreditation and membership marks">
              <div className="accreditation-mark"><img src="/OW%20web%20Accredations/AIRC.png" alt="AIRC" /></div>
              <div className="accreditation-mark"><img src="/OW%20web%20Accredations/ICEF.png" alt="ICEF" /></div>
              <div className="accreditation-mark"><img src="/OW%20web%20Accredations/NAFSA.png" alt="NAFSA" /></div>
              <div className="accreditation-mark"><img src="/OW%20web%20Accredations/USA%20Study%20Destination.png" alt="USA Study Destination" /></div>
            </div>
          </div>
          <div className="university-destinations reveal" aria-label="Our students admitted to">
            <div className="university-destinations-heading">
              <h3>Our students admitted to</h3>
              <p>A selection of universities represented across One Window student journeys.</p>
            </div>
            <div className="university-logo-grid">
              {universities.map(({ name, logo }) => (
                <div className="university-logo-card" key={name}>
                  <div className="university-logo-stage">
                    <Image src={logo} alt={`${name} logo`} width={240} height={72} />
                  </div>
                  <span>{name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Consultant-led guidance */}
      <section className="section-pad consultant-home-section">
        <div className="shell consultant-home-grid">
          <div className="consultant-home-copy reveal">
            <h2>Your personal study abroad team.</h2>
            <p>
              From course clarity to university selection, get thoughtful guidance
              that keeps your goals and the details in view.
            </p>
            <a className="button button-secondary" href="/about/ourstory#leadership">
              Meet the full team <ArrowRight size={17} />
            </a>
          </div>
          <div className="consultant-home-cards">
            {team.map(({ image, position, name, role, note }) => (
              <article className="consultant-home-card glass reveal" key={name}>
                <div className="consultant-avatar">
                  <MediaImage src={image} alt="" fit="cover" position={position} />
                </div>
                <h3>{name}</h3>
                <p className="consultant-role">{role}</p>
                <p>{note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad strategy-offer">
        <div className="shell strategy-offer-grid">
          <div>
            <h2>Get a free profile evaluation</h2>
            <p>
              Receive practical guidance for your academic background, preferred
              course and intake.
            </p>
          </div>
          <div className="strategy-deliverables">
            <article>
              <h3>Profile fit</h3>
              <p>
                A realistic review of your background, test status, course and
                intake.
              </p>
            </article>
            <article>
              <h3>Initial shortlist</h3>
              <p>
                A starting group of institutions or programme types suited to
                your profile.
              </p>
            </article>
            <article>
              <h3>Cost view</h3>
              <p>
                An indicative view of tuition, living costs and financing
                requirements.
              </p>
            </article>
            <article>
              <h3>Next-step plan</h3>
              <p>
                Deadlines, missing documents and recommended actions for your
                next move.
              </p>
            </article>
          </div>
          <a className="button button-primary" href="#consultation">
            Get my free profile evaluation <ArrowRight size={17} />
          </a>
        </div>
      </section>
      <PremiumTeaser text="Not sure what to study? Start with who your child is becoming. One-to-one mentorship that maps strengths, builds confidence and gives you a clear roadmap." />
      {/* Counselling Form */}
      <section id="consultation" className="section-pad consultation-section">
        <div className="shell split-panel glass reveal">
          <div>
            <h2>Free counselling for you</h2>
            <p>
              At One Window, our competent counselors can help make your dreams
              of studying abroad come true. For free counseling speak to us
              today to sort all your worries about doing undergraduate,
              postgraduate, Ph.D., and MBA courses to most parts of the world.
            </p>
            <ul className="check-list">
              <li>Discuss your goals with a student advisor</li>
              <li>Understand suitable destinations and courses</li>
              <li>Plan the next clear step in your journey</li>
            </ul>
          </div>
          <ZohoContactForm />
        </div>
      </section>
      {/* Services and Course Discovery */}
      <section className="section-pad tinted">
        <div className="shell">
          <div className="section-heading reveal">
            <h2>From vision to victory</h2>
            <p>
              Personalised guidance from early planning to enrolment, shaped
              around your strengths, goals and best-fit opportunities.
            </p>
          </div>
          <div className="service-grid">
            {services.map(({ title, text }, i) => (
              <article className="service-card reveal" key={title}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      {/* Student Journey and Proof */}
      <section className="section-pad process-section">
        <div className="shell">
          <div className="section-heading light reveal">
            <h2>Expert support through every admissions decision</h2>
            <p>
              A structured, one-to-one process helps you make informed choices,
              submit stronger applications and move forward with confidence.
            </p>
          </div>
          <div className="steps-grid">
            {steps.map(({ title, text }, index) => {
              const number = String(index + 1).padStart(2, "0");
              return (
                <article className="step-card reveal" key={number}>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      {/* Supporting Resources */}
      <section className="section-pad homepage-proof">
        <div className="shell">
          <div className="section-heading reveal">
            <h2>Useful direction, before the big decision.</h2>
          </div>
          <div className="homepage-proof-grid">
            <a href="/countries">
              <strong>Countries</strong>
              <span>
                Compare destinations and start with the place that fits your
                plans.
              </span>
              <ArrowRight size={18} />
            </a>
            <a href="/student-stories">
              <strong>Student stories</strong>
              <span>
                See the journeys of students who have taken their next step.
              </span>
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>
      <section className="section-pad homepage-testimonials">
        <div className="shell">
          <div className="section-heading reveal">
            <h2 className="homepage-personal-heading">Guidance that feels personal.</h2>
          </div>
          <StudentTestimonials />
        </div>
      </section>
      <section className="section-pad homepage-journal">
        <div className="shell">
          <div className="section-heading reveal">
            <h2>Ideas for your next move.</h2>
            <a className="journal-all" href="/blog">
              Read all articles <ArrowRight size={16} />
            </a>
          </div>
          <div className="journal-grid">
            {articles.map((article) => (
              <a
                className="journal-card glass reveal"
                href={`/blog/${article.slug}`}
                key={article.slug}
              >
                <div className="journal-image">
                  <MediaImage
                    src={article.imageUrl}
                    alt=""
                    fit="cover"
                    position="center"
                  />
                </div>
                <span>{article.tag}</span>
                <h3>{article.title}</h3>
                <ArrowRight size={18} />
              </a>
            ))}
          </div>
        </div>
      </section>
      {/* Final Conversion */}
      <section className="section-pad final-cta">
        <div className="shell final-cta-inner reveal">
          <Landmark size={34} />
          <div>
            <h2>Start with one conversation.</h2>
            <p>Get tailored advice for your study abroad plans.</p>
          </div>
          <a className="button button-light" href="#consultation">
            Book free counselling <ArrowRight size={17} />
          </a>
        </div>
      </section>
      <section className="section-pad careers-home-cta">
        <div className="shell careers-home-cta-inner glass reveal">
          <div>
            <h2>Make the next move matter.</h2>
            <p>Help students turn ambitious plans into clear next steps.</p>
          </div>
          <a className="button button-primary" href="/careers">
            View careers <ArrowRight size={17} />
          </a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
