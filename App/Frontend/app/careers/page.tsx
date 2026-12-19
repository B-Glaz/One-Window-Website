import { Sparkles } from "lucide-react";
import { Footer } from "../components/footer";
import { Navigation } from "../components/navigation";
import { CareerForm } from "./career-form";
import "./careers.css"; // rules only this component uses, split out of globals.css

export default function CareersPage() {
  return (
    <main className="careers-page">
      <Navigation />
      <section className="careers-culture" aria-labelledby="careers-culture-title">
        <div className="careers-culture-shell shell">
          <header className="careers-culture-hero">
            <div className="careers-culture-statement">
              <h1 id="careers-culture-title">Good work starts with a better question.</h1>
              <a href="#career-principles">See how we work <span aria-hidden="true">↓</span></a>
            </div>
            <div className="careers-culture-intro">
              <h2>How we work at One Window</h2>
              <p className="careers-culture-tagline">18 years in, everyone still gets a say in what comes next.</p>
              <p>
                Eighteen years in, “Why do we do it this way?” is still a good question at One Window. You can ask it in your first week or your tenth year. The people who built this place shared what they knew, backed each other up and made things better when they saw a way. Now you get a say in what comes next.
              </p>
              <p>
                Whether you’re in counselling, applications, partnerships, tech or operations, your team should make it easy to ask for help, try something new and see where your work makes a difference. Here’s how that plays out on a regular Tuesday.
              </p>
            </div>
          </header>

          <div className="careers-culture-section-heading" id="career-principles">
            <h2>The moves we value</h2>
            <p>Small, useful choices that keep good work moving.</p>
          </div>
          <div className="careers-culture-list">
            {[
              ["Take ownership", "Close the loop", "If you say you’ll do something, do it. If a deadline is going to move, give context and an update before anyone has to chase."],
              ["Have a backbone", "Say the thing in the room", "Flag a problem while it is still fixable. We would rather hear a thoughtful challenge than watch a quiet issue grow."],
              ["Deep dive", "Find out why it keeps breaking", "When a task stalls for the third time, look past the workaround. The useful answer is usually one layer deeper."],
              ["Disagree and commit", "Debate it, then back the decision", "Bring your strongest view, listen properly and commit once a call is made. Alignment is part of the work."],
              ["Work in ambiguity", "Make a move with half a brief", "Name your assumptions, take a small step and bring what you learn back to the team. Waiting for perfect clarity is rarely the best plan."],
              ["Be your own leader", "Lead from where you sit", "Run the meeting better, help a teammate get unstuck or improve the small process everyone touches. Leadership is a behaviour, not a title."],
            ].map(([label, title, text], index) => (
              <article className="careers-culture-row" key={title}>
                <span className="careers-culture-index" aria-hidden="true">0{index + 1}</span>
                <div>
                  <p className="careers-culture-label">{label}</p>
                  <h3>{title}</h3>
                </div>
                <p className="careers-culture-description">{text}</p>
              </article>
            ))}
          </div>

          <aside className="careers-manager-note">
            <div>
              <h2>What your manager owes you</h2>
            </div>
            <p>A proper introduction. Clear priorities. Feedback you can use. A conversation about what you want to learn next. And when three things land as “urgent,” your manager should help you decide what comes first, what can wait and where you need backup.</p>
          </aside>

          <p className="careers-culture-closing">Welcome to One Window. Pull up a chair. Tell us what you notice.</p>
        </div>
      </section>
      <section className="careers-form-section shell" id="career-form">
        <div className="careers-form-copy">
          <h2>Tell us where you can make a difference.</h2>
          <p>
            Share your details and our team will be in touch when there is a strong fit.
          </p>
          <div className="careers-form-prompt">
            <Sparkles size={18} />
            <span>Be specific about your experience and the contribution you want to make.</span>
          </div>
        </div>
        <div className="careers-form-card"><CareerForm /></div>
      </section>
      <Footer />
    </main>
  );
}

export const metadata = {
  title: "Careers at One Window | One Window",
  description: "Join the team helping students make better study abroad decisions.",
};
