"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { ArrowRight, ArrowUpRight, Compass, Flag, FolderOpen, GraduationCap, Lightbulb, Map, Plane, Sprout, Trophy, UsersRound } from "lucide-react";
import Link from "@/app/lib/page-link";
import { useQueryState } from "@/app/lib/use-url-state";
import styles from "./your-path.module.css";

const tabIds = ["study-abroad", "profile-building"] as const;
type TabId = (typeof tabIds)[number];

const tabs = [
  { id: "study-abroad", label: "Study Abroad", audience: "For all students", icon: Plane },
  { id: "profile-building", label: "Profile Building", audience: "For Classes 8 to 12", icon: GraduationCap },
] as const;

const journey = [
  ["Find your direction", "Understand career options, courses and subject choices."],
  ["Choose where to study", "Explore international universities, study pathways and scholarships."],
  ["Apply with guidance", "Work through admissions and entrance tests with an advisor."],
  ["Get ready to go", "Plan your education funding and prepare for your visa."],
];

const destinations = [
  ["USA", "usa"], ["UK", "uk"], ["Canada", "canada"], ["Australia", "australia"], ["Germany", "germany"], ["Singapore", "singapore"],
];

// Student 360's own eight dimensions, wording and colours (brochure and design guide).
const dimensions = [
  { name: "Discover", color: "#08766f", icon: Compass, text: "Understand interests, strengths and areas worth exploring." },
  { name: "Develop", color: "#2f80ed", icon: Sprout, text: "Build leadership, communication, research and problem-solving skills." },
  { name: "Experience", color: "#d55c10", icon: Flag, text: "Go beyond the classroom through internships, workshops and university exposure." },
  { name: "Achieve", color: "#805600", icon: Trophy, text: "Join competitions, Olympiads, fellowships and challenges." },
  { name: "Create", color: "#6251a1", icon: Lightbulb, text: "Turn curiosity into research, projects and initiatives." },
  { name: "Connect", color: "#383870", icon: UsersRound, text: "Meet mentors, researchers, graduates and peers." },
  { name: "Document", color: "#416b4f", icon: FolderOpen, text: "Capture projects and achievements in a growing portfolio." },
  { name: "Plan", color: "#bf4e0b", icon: Map, text: "See what could come next and build a more intentional journey." },
];

/** Place n of 8 on the ring, clockwise from the top, as rounded percentages (same on server and client). */
const place = (n: number): CSSProperties => {
  const angle = (n * 45 - 90) * (Math.PI / 180);
  return { left: `${(50 + 42 * Math.cos(angle)).toFixed(2)}%`, top: `${(50 + 42 * Math.sin(angle)).toFixed(2)}%` };
};

export function PathwayTabs() {
  // ?start=profile-building opens that tab directly, so either tab can be shared as a link.
  const [active, setActive] = useQueryState<TabId>("start", "study-abroad", tabIds);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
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

      <div className={styles.view} role="tabpanel" id="view-study-abroad" aria-labelledby="tab-study-abroad" hidden={active !== "study-abroad"}>
        <div className={styles.copy}>
          <h3>Study abroad, with your whole future in view.</h3>
          <p>Guidance from your first question to your first day on campus: admissions, scholarships, visas and education loans.</p>
          <ul className={styles.destinations} aria-label="Popular destinations">
            {destinations.map(([name, slug]) => <li key={slug}><Link href={`/countries/${slug}`}>{name}</Link></li>)}
          </ul>
          <div className={styles.actions}>
            <Link className="button button-primary" href="/#consultation">Free consultation <ArrowRight aria-hidden="true" size={17} /></Link>
            <Link className={styles.more} href="/yourcountry">Help me choose a country</Link>
          </div>
        </div>
        <ol className={styles.route}>
          {journey.map(([title, text]) => <li key={title}><strong>{title}</strong><span>{text}</span></li>)}
        </ol>
      </div>

      <div className={styles.view} role="tabpanel" id="view-profile-building" aria-labelledby="tab-profile-building" hidden={active !== "profile-building"}>
        <div className={styles.copy}>
          <h3>Build the student, not just the profile.</h3>
          <p>Student 360 connects skills, real-world experiences, opportunities and achievements into one purposeful journey across Classes 8 to 12.</p>
          <div className={styles.actions}>
            <a className="button button-primary" href="https://www.student360.in" target="_blank" rel="noopener noreferrer">Explore Student 360 <ArrowUpRight aria-hidden="true" size={17} /></a>
          </div>
          <p className={styles.promise}>Student 360 never guarantees admissions, scholarships, awards or careers.</p>
        </div>
        <DimensionRing />
      </div>
    </>
  );
}

/** Eight dimensions around a circle. Choosing one turns the arc to it and explains it in the middle. */
function DimensionRing() {
  const [selected, setSelected] = useState(0);
  const current = dimensions[selected];
  return (
    <div className={styles.ring} role="group" aria-label="The eight dimensions of Student 360" style={{ "--tone": current.color } as CSSProperties}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="42" />
        <circle cx="50" cy="50" r="42" pathLength={360} strokeDasharray="45 315" style={{ transform: `rotate(${selected * 45 - 112.5}deg)` }} />
      </svg>
      {dimensions.map(({ name, color, icon: Icon }, index) => (
        <button key={name} type="button" aria-label={name} aria-pressed={selected === index} onClick={() => setSelected(index)} style={{ ...place(index), "--tone": color } as CSSProperties}>
          <Icon aria-hidden="true" size={24} strokeWidth={1.9} />
        </button>
      ))}
      <div className={styles.centre} aria-live="polite">
        <div key={current.name}>
          <strong>{current.name}</strong>
          <p>{current.text}</p>
        </div>
      </div>
    </div>
  );
}
