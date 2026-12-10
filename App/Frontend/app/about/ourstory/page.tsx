import type { Metadata } from "next";
import Link from "@/app/lib/page-link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Footer } from "../../components/footer";
import { MediaImage } from "../../components/media-image";
import { Navigation } from "../../components/navigation";
import { PremiumTeaser } from "../../components/premium-teaser";
import { TeamCards } from "../consultants/team-cards";
import { CountryCounselling } from "../../countries/country-counselling";
import { StoryChapters } from "./story-chapters";
import styles from "./ourstory.module.css";

export const metadata: Metadata = {
  title: "Our Story | One Window",
  description: "Discover how One Window is evolving from international education guidance into a global talent development and mobility organisation.",
};

export default function OurStoryPage() {
  return (
    <main className={styles.page}>
      <Navigation counsellingHref="#consultation" />

      <section className={styles.hero}>
        <div className={styles.heroMedia}>
          <MediaImage src="/editorial/supplied/campus-collaboration.avif" alt="A multicultural team discussing a project" fit="cover" position="center 42%" />
        </div>
        <div className={styles.heroShade} />
        <div className={styles.heroContent}>
          <h1>Every ambition begins with a story.</h1>
          <p>Ours is about people, potential, education, technology and a world of opportunities.</p>
          <a className={styles.scrollCue} href="#our-story"><span>Explore our story</span><ArrowDown size={18} /></a>
        </div>
        <div className={styles.heroProof} aria-label="One Window at a glance">
          <div><strong>18+</strong><span>Years of heritage</span></div>
          <div><strong>100K+</strong><span>Student engagements</span></div>
          <div><strong>Personalised guidance</strong><span>At the heart of every journey</span></div>
        </div>
      </section>

      <section className={styles.storyIntro} id="our-story">
        <p>From international education to global talent development and mobility</p>
        <h2>Five chapters. One belief: potential deserves direction.</h2>
      </section>

      <section className={styles.chapters} aria-label="The One Window story in five chapters">
        <StoryChapters />
      </section>

      <PremiumTeaser text="Where our story is heading. Premium Mentorship is the first step in our shift from helping students choose where to study to helping them discover who they can become." />

      <section className={styles.leadership} id="leadership">
        <div className={styles.leadershipIntro}>
          <div>
            <p>The people behind the purpose</p>
            <h2>Leadership built around listening.</h2>
          </div>
          <p>Our story is carried forward by people who combine international education experience, institutional insight and personal guidance. Explore each profile to meet the team shaping One Window&apos;s next chapter.</p>
        </div>
        <TeamCards />
      </section>

      <section className={styles.closing}>
        <div>
          <h2>The world is full of possibilities. Let&apos;s discover yours.</h2>
          <p>Every journey has a beginning. Whether you are exploring education, discovering your strengths or preparing for opportunities beyond borders, the right guidance can help you move forward with confidence.</p>
          <strong>Your journey deserves more than a destination. It deserves a direction.</strong>
        </div>
        <Link className={styles.closingLink} href="#consultation">Book free counselling <ArrowRight size={20} /></Link>
      </section>

      <CountryCounselling country="Study abroad" id="consultation" />
      <Footer />
    </main>
  );
}
