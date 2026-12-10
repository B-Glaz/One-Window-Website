"use client";

import { useQueryState } from "../../lib/use-url-state";
import { ChevronDown } from "lucide-react";
import { MediaImage } from "../../components/media-image";
import styles from "./ourstory.module.css";

const chapters = [
  {
    number: "01",
    title: "Every student has a story",
    subtitle: "Rooted in experience. Powered by innovation. Driven by people.",
    image: "/editorial/supplied/campus-collaboration.avif",
    position: "center 32%",
    paragraphs: [
      "Every journey begins with a dream. For some, it is the excitement of studying at a university overseas. For others, it is the hope of building a better future, discovering their strengths or finding a career that gives their ambitions meaning.",
      "Behind every student is a story. A family that believes in them. Years of hard work. Unspoken uncertainties. And the courage to imagine a future beyond what they know today.",
      "For over 18 years, One Window has been part of these defining moments, helping individuals and families navigate decisions that shape their lives. What began as a commitment to international education has grown into a broader purpose: nurturing talent, developing potential and connecting people with opportunities across the world.",
      "With over 100,000 student engagements, our journey has been shaped by countless conversations, aspirations and personal milestones. Every interaction reminds us that behind each application is an individual whose journey deserves attention, understanding and care.",
    ],
    closing: "Because to us, every student is more than a profile. Every ambition matters.",
  },
  {
    number: "02",
    title: "A place where ambitions feel at home",
    subtitle: "Warmth, belonging and professional guidance.",
    image: "/editorial/supplied/study-group.avif",
    position: "center 36%",
    paragraphs: [
      "Choosing a university, exploring a career or moving to another country can be exciting, but it can also bring uncertainty. We understand that these decisions are rarely made by students alone. They carry the hopes, sacrifices and expectations of families.",
      "That understanding has shaped the culture at One Window. We have created an environment where students feel comfortable asking questions, sharing concerns and exploring possibilities without judgement. A place where professional expertise comes with warmth, conversations feel personal and guidance begins with listening.",
      "Our approach combines high-quality advisory services with a deeply personalised experience. We take time to understand the individual behind the ambition, recognising their strengths, motivations, circumstances and long-term goals.",
    ],
    closing: "The comfort of feeling at home. The confidence of being in capable hands.",
  },
  {
    number: "03",
    title: "Human insight meets intelligent guidance",
    subtitle: "Technology expands the possibilities. Empathy gives them meaning.",
    image: "/editorial/supplied/campus-students.avif",
    position: "center 42%",
    paragraphs: [
      "The world is evolving faster than ever. New technologies are transforming industries, skills are becoming increasingly important and career paths are no longer defined by a single qualification.",
      "We believe educational and career guidance must evolve alongside these changes. At One Window, we are bringing together human expertise, data-driven insights and AI-enabled approaches to create more informed, personalised and future-focused development pathways.",
      "From competency mapping and skills assessment to career exploration, educational planning and actionable roadmaps, our vision is to help individuals understand not only the opportunities available today, but also the capabilities they need for tomorrow.",
      "Technology allows us to explore more possibilities. Human understanding helps us recognise which ones truly matter.",
    ],
    closing: "Powered by intelligence. Guided by empathy. Centred on the individual.",
  },
  {
    number: "04",
    title: "From study abroad to global talent mobility",
    subtitle: "Education is the beginning, not the boundary.",
    image: "/editorial/supplied/student-conversation.avif",
    position: "center 35%",
    paragraphs: [
      "Our roots lie in international education. Our future lies in helping talent thrive wherever opportunity takes them.",
      "We believe success is not defined simply by admission to a university or movement across borders. It is shaped by the ability to discover strengths, develop relevant capabilities and navigate an evolving professional world with confidence.",
      "This belief is driving our evolution into a global talent development and mobility organisation, connecting education, skills, career navigation and international opportunities.",
    ],
    closing: "We are moving beyond helping people choose where to study, towards helping them understand who they can become.",
  },
  {
    number: "05",
    title: "One connected world of opportunity",
    subtitle: "Our next chapter is all about yours.",
    image: "/editorial/supplied/campus-collaboration.avif",
    position: "center 34%",
    paragraphs: [
      "Eighteen years of experience have taught us that the most meaningful outcomes begin with trust, curiosity and the right guidance.",
      "As we embrace new technologies, new partnerships and new possibilities, our commitment remains personal: to recognise potential, nurture ambition and support individuals through the decisions that shape their futures.",
    ],
    closing: "Talent, skills, institutions, employers and global opportunities become more powerful when they are connected around the individual.",
  },
] as const;

const chapterCodes: readonly string[] = chapters.map((chapter) => chapter.number);

export function StoryChapters() {
  // ?chapter=<number> keeps the open chapter on refresh and in shared links.
  const [openChapter, setOpenChapter] = useQueryState<string>("chapter", "", chapterCodes);

  return (
    <div className={styles.chapterList}>
      {chapters.map((chapter) => {
        const open = openChapter === chapter.number;
        const panelId = `story-chapter-${chapter.number}`;
        return (
          <article className={`${styles.chapter} ${open ? styles.chapterOpen : ""}`} key={chapter.number}>
            <button
              className={styles.chapterTrigger}
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpenChapter(open ? "" : chapter.number)}
            >
              <span className={styles.chapterNumber}>{chapter.number}</span>
              <span className={styles.chapterHeading}>
                <strong>{chapter.title}</strong>
                <small>{chapter.subtitle}</small>
              </span>
              <span className={styles.chapterIcon} aria-hidden="true"><ChevronDown size={22} /></span>
            </button>
            <div className={styles.chapterReveal} id={panelId} aria-hidden={!open}>
              <div className={styles.chapterRevealInner}>
                <div className={styles.chapterImage}>
                  <MediaImage src={chapter.image} alt="" fit="cover" position={chapter.position} />
                </div>
                <div className={styles.chapterCopy}>
                  {chapter.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  <strong className={styles.chapterClosing}>{chapter.closing}</strong>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
