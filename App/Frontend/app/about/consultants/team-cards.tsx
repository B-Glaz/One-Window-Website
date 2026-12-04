"use client";

import { useEffect, useRef, useState } from "react";
import { useOverlayState } from "../../lib/use-url-state";
import { MediaImage } from "../../components/media-image";
import { teamMembers, type TeamMember } from "./team";
import styles from "./consultants.module.css";

function useColumnCount() {
  const [columns, setColumns] = useState(4);

  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      setColumns(width <= 560 ? 1 : width <= 820 ? 2 : 4);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return columns;
}

function ProfileCopy({ member }: { member: TeamMember }) {
  return (
    <>
      {member.summary ? <p className={styles.personSummary}>{member.summary}</p> : null}
      {member.paragraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 48)}>{paragraph}</p>
      ))}
      {member.expertise ? (
        <p className={styles.personExpertise}>
          <strong>Expertise:</strong> {member.expertise}
        </p>
      ) : null}
    </>
  );
}

const personCode = (name: string) => name.toLowerCase().replaceAll(" ", "-");
const profileCodes = teamMembers.map((member) => personCode(member.name));

export function TeamCards() {
  // ?profile=<name-slug> opens a profile panel; Back closes it.
  const profile = useOverlayState("profile", profileCodes);
  const openName = teamMembers.find((member) => personCode(member.name) === profile.value)?.name ?? null;
  const setOpenName = (name: string | null) => (name ? profile.open(personCode(name)) : profile.close());
  const columns = useColumnCount();
  const panelRef = useRef<HTMLElement | null>(null);
  const openMember = teamMembers.find((member) => member.name === openName) ?? null;

  useEffect(() => {
    if (!openMember || !panelRef.current) return;
    panelRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [openMember]);

  const rows: TeamMember[][] = [];
  for (let index = 0; index < teamMembers.length; index += columns) {
    rows.push(teamMembers.slice(index, index + columns));
  }

  return (
    <div className={styles.peopleGrid}>
      {rows.map((row) => {
        const rowOpen = row.find((member) => member.name === openName) ?? null;
        return (
          <div className={styles.peopleRow} key={row.map((member) => member.name).join("-")}>
            {row.map((member) => {
              const open = openName === member.name;
              const expandable = Boolean(member.summary || member.paragraphs.length || member.expertise);
              return (
                <article
                  className={`${styles.personCard}${open ? ` ${styles.personCardOpen}` : ""}`}
                  data-person={personCode(member.name)}
                  key={member.name}
                >
                  <div className={styles.personPlaceholder} aria-hidden="true">
                    <MediaImage src={member.image} alt="" fit="cover" position={member.position} />
                  </div>
                  <div className={styles.personIdentity}>
                    <h3>{member.name}</h3>
                    <p className={styles.role}>{member.role}</p>
                  </div>
                  {expandable ? (
                    <button
                      className={styles.personToggle}
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenName(open ? null : member.name)}
                    >
                      {open ? "Hide profile" : "View profile"}
                    </button>
                  ) : (
                    <span className={styles.personToggleSpacer} aria-hidden="true" />
                  )}
                </article>
              );
            })}
            {rowOpen ? (
              <aside className={styles.personPanel} ref={(el) => { panelRef.current = el; }} aria-label={`${rowOpen.name} profile`}>
                <div className={styles.personPanelPhoto} aria-hidden="true">
                  <MediaImage src={rowOpen.image} alt="" fit="cover" position={rowOpen.position} />
                </div>
                <div className={styles.personPanelCopy}>
                  <div className={styles.personIdentity}>
                    <h3>{rowOpen.name}</h3>
                    <p className={styles.role}>{rowOpen.role}</p>
                  </div>
                  <ProfileCopy member={rowOpen} />
                  <button
                    className={styles.personToggle}
                    type="button"
                    onClick={() => setOpenName(null)}
                  >
                    Hide profile
                  </button>
                </div>
              </aside>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
