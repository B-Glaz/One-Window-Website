/* eslint-disable @next/next/no-html-link-for-pages */
import { ExperienceSeal } from "./components/experience-seal";
import { ArrowRight } from "lucide-react";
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
import { UniversityScroller } from "./components/universities/university-scroller";
import { UniversityMap } from "./components/universities/university-map";
import "./home.css"; // rules only this component uses, split out of globals.css
export default async function Home() {
  const articles = (await getAllArticles()).slice(0, 3);
  const { proof, team, steps } = getHomeContent();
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
              <ExperienceSeal />
            </div>
            <div className="accreditation-marks" aria-label="Accreditation and membership marks">
              <div className="accreditation-mark"><img loading="lazy" src="/OW%20web%20Accredations/AIRC.avif" alt="AIRC" /></div>
              <div className="accreditation-mark"><img loading="lazy" src="/OW%20web%20Accredations/ICEF.avif" alt="ICEF" /></div>
              <div className="accreditation-mark"><img loading="lazy" src="/OW%20web%20Accredations/NAFSA.avif" alt="NAFSA" /></div>
              <div className="accreditation-mark"><img loading="lazy" src="/OW%20web%20Accredations/USA%20Study%20Destination.avif" alt="USA Study Destination" /></div>
            </div>
          </div>
          <div className="university-destinations reveal" aria-label="Our students admitted to">
            <div className="university-destinations-heading">
              <h3>Our students admitted to</h3>
              <p>A selection of universities represented across One Window student journeys.</p>
            </div>
            <UniversityScroller />
          </div>
          {/* Full-width world map: hover a country to see its universities inside the lens. */}
          <UniversityMap />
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
            {/* Phones: the row ends with this link (the button beside the heading is hidden there). */}
            <a className="consultant-home-end" href="/about/ourstory#leadership">
              <span className="consultant-home-end-arrow" aria-hidden="true"><ArrowRight size={20} /></span>
              <span>Meet the full team</span>
            </a>
          </div>
        </div>
      </section>
      {/* Student Journey and Proof */}
      <section className="section-pad process-section">
        <div className="shell">
          <div className="section-heading light reveal">
            <h2 className="display-heading">Expert support through every admissions decision</h2>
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
      <PremiumTeaser text="Not sure what to study? Start with who your child is becoming. One-to-one mentorship that maps strengths, builds confidence and gives you a clear roadmap." />
      {/* One ending: what the free evaluation gives you, beside the form. */}
      <section id="consultation" className="section-pad consultation-section home-ending">
        <div className="shell split-panel glass">
          <div>
            <h2 className="display-heading">Get a free profile evaluation</h2>
            <p>
              Receive practical guidance for your academic background, preferred
              course and intake.
            </p>
            <ul className="check-list home-ending-list">
              <li><strong>Profile fit</strong> A realistic review of your background, test status, course and intake.</li>
              <li><strong>Initial shortlist</strong> A starting group of institutions or programme types suited to your profile.</li>
              <li><strong>Cost view</strong> An indicative view of tuition, living costs and financing requirements.</li>
              <li><strong>Next-step plan</strong> Deadlines, missing documents and recommended actions for your next move.</li>
            </ul>
          </div>
          <ZohoContactForm />
        </div>
      </section>
      <Footer />
    </main>
  );
}
