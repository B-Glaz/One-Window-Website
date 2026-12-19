"use client";

import { useRef, type KeyboardEvent } from "react";
import { ArrowDownToLine, GraduationCap, Plane } from "lucide-react";
import { useQueryState } from "@/app/lib/use-url-state";
import styles from "./your-path.module.css";

const tabIds = ["study-abroad", "profile-building"] as const;
type TabId = (typeof tabIds)[number];
type Guide = { title: string; text: string; size: string; href: string; cover: string };

// To add a guide: put the PDF and its cover in public/your-path, then add a line here.
// Each "text" is the line printed on the guide's own cover.
const handbook = (file: string, title: string, text: string): Guide => ({
  title, text, size: "17 pages, 3.8 MB", href: `/your-path/study-abroad/${file}.pdf`, cover: `/your-path/covers/${file}.webp`,
});
const classGuide = (grade: number, text: string): Guide => ({
  title: `Class ${grade}`, text, size: "2 pages, 0.8 MB", href: `/your-path/profile-building/student360-class-${grade}.pdf`, cover: `/your-path/covers/student360-class-${grade}.webp`,
});

const tabs = [
  {
    id: "study-abroad", label: "Study Abroad", audience: "For all students", icon: Plane,
    heading: "Study abroad handbooks",
    intro: "Open the handbook that fits your plans, or download it for later.",
    guides: [
      handbook("bachelors-degree-handbook", "Bachelor’s Degree Handbook", "Your bachelor’s study abroad guide"),
      handbook("masters-degree-handbook", "Master’s Degree Handbook", "Your master’s study abroad guide"),
      handbook("overseas-education-handbook", "Overseas Education Handbook", "Your guide to studying abroad"),
    ],
  },
  {
    id: "profile-building", label: "Profile Building", audience: "For Classes 8 to 12", icon: GraduationCap,
    heading: "Student360 class guides",
    intro: "Student360 by One Window gives each class a clearer next step. Choose your class to open its guide, or download it for later.",
    guides: [
      classGuide(8, "Explore your interests. Find your spark."),
      classGuide(9, "Build your strengths. Find your direction."),
      classGuide(10, "The future is more than marks."),
      classGuide(11, "Turn ambition into action. Shape your path."),
      classGuide(12, "Show your journey. Own your next step."),
    ],
  },
] as const;

/** The title link covers the whole card; Download sits above it and saves the file. */
function GuideCard({ title, text, size, href, cover }: Guide) {
  return (
    <li className={styles.card}>
      <div className={styles.cover}><img src={cover} alt="" width={637} height={900} loading="lazy" decoding="async" /></div>
      <div className={styles.details}>
        <h4><a href={href} rel="nofollow" data-file={`the ${title}${/^Class/.test(title) ? " guide" : ""}`}>{title}</a></h4>
        <p>{text}</p>
        <a className={styles.download} href={href} data-file={`the ${title}${/^Class/.test(title) ? " guide" : ""}`} download={`One Window ${title.replace("’", "'")}.pdf`} aria-label={`Download ${title}, PDF, ${size}`}>
          <ArrowDownToLine aria-hidden="true" size={17} /> Download
        </a>
        <small>PDF, {size}</small>
      </div>
    </li>
  );
}

export function PathwayTabs() {
  // ?start=profile-building opens that tab directly, so either tab can be shared as a link.
  const [active, setActive] = useQueryState<TabId>("start", "study-abroad", tabIds);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    const next = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : step ? (tabIds.indexOf(active) + step + tabs.length) % tabs.length : null;
    if (next === null) return;
    event.preventDefault();
    setActive(tabIds[next]);
    buttons.current[next]?.focus();
  };

  return (
    <>
      <div className={styles.tabs} role="tablist" aria-label="Choose where to start" data-active={active} onKeyDown={onKeyDown}>
        {tabs.map(({ id, label, audience, icon: Icon }, index) => (
          <button
            key={id}
            ref={(node) => { buttons.current[index] = node; }}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-controls={`view-${id}`}
            aria-selected={active === id}
            tabIndex={active === id ? 0 : -1}
            onClick={() => setActive(id)}
          >
            <Icon aria-hidden="true" size={26} strokeWidth={1.8} />
            <span><strong>{label}</strong><small>{audience}</small></span>
          </button>
        ))}
      </div>

      {tabs.map(({ id, heading, intro, guides }) => (
        <div key={id} className={styles.view} role="tabpanel" id={`view-${id}`} aria-labelledby={`tab-${id}`} hidden={active !== id}>
          <h3>{heading}</h3>
          <p className={styles.lead}>{intro}</p>
          <ul className={styles.guides} data-count={guides.length}>
            {guides.map((guide) => <GuideCard key={guide.href} {...guide} />)}
          </ul>
        </div>
      ))}
    </>
  );
}
