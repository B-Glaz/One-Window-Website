"use client";

import { ArrowDownToLine, CircleCheck, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { withReferrer, zohoHeight } from "@/app/lib/zoho-form";
import styles from "./lead-gate.module.css";

/**
 * The "Expert Appointment and Resources" form (Zoho) in a pop-up. It opens when someone clicks a
 * guide or download before sending the form; they can close it. Once sent, the download starts
 * and this browser is remembered and never asked again.
 */
const FORM = "https://forms.zohopublic.in/onewindow/form/ExpertAppointmentandResources/formperma/TvGFNTWAigBBMwc0fwLLWALv2lq3W6Sxx9H3rsBF9gw";
const FILES = "a[download], a[href$='.pdf']";
const DONE = "ow-lead-done";

type Guide = { href: string; name: string | null; label: string };
type Gate = { file: Guide; src: string };

// Private windows can refuse storage: the form then simply asks again on the next visit.
const isDone = () => { try { return localStorage.getItem(DONE) !== null; } catch { return false; } };
const setDone = () => { try { localStorage.setItem(DONE, "1"); } catch {} };

export function LeadGate() {
  const pathname = usePathname();
  const [gate, setGate] = useState<Gate | null>(null);

  // A finished enquiry on any form that lands on the thank-you page counts too.
  useEffect(() => {
    if (pathname === "/thank-you") setDone();
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.button > 1) return; // right click keeps its own menu
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>(FILES);
      if (!link || link.closest("dialog") || link.origin !== location.origin || isDone()) return;
      event.preventDefault();
      event.stopPropagation();
      setGate({ file: { href: link.href, name: link.getAttribute("download"), label: link.dataset.file ?? "your file" }, src: withReferrer(FORM) });
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true); // middle click
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, []);

  return gate && <GateDialog {...gate} onClose={() => setGate(null)} />;
}

function GateDialog({ file, src, onClose }: Gate & { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const loads = useRef(0);
  const [height, setHeight] = useState<number | null>(null);
  const [state, setState] = useState<"form" | "sent" | "unavailable">("form");

  useEffect(() => {
    const element = dialog.current!;
    const opener = document.activeElement as HTMLElement | null;
    element.showModal();
    heading.current?.focus({ preventScroll: true });
    return () => opener?.focus?.({ preventScroll: true });
  }, []);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const next = zohoHeight(event, src);
      if (next) setHeight(next);
    };
    addEventListener("message", onMessage);
    return () => removeEventListener("message", onMessage);
  }, [src]);

  // The form reports its height as soon as it works. Silence means it is blocked or down:
  // then the guide is offered without it.
  useEffect(() => {
    if (height !== null || state !== "form") return;
    const timer = setTimeout(() => setState("unavailable"), 15_000);
    return () => clearTimeout(timer);
  }, [height, state]);

  // Zoho moves the frame to its thank-you page only after it accepts the form, so the second
  // load means "sent". Missing or wrong answers never reload it.
  const onLoad = () => {
    loads.current += 1;
    if (loads.current < 2 || height === null) return;
    setDone();
    setState("sent");
    heading.current?.focus({ preventScroll: true });
    if (file.name != null) {
      const link = Object.assign(document.createElement("a"), { href: file.href, download: file.name });
      dialog.current?.appendChild(link); // inside the pop-up, so the click above lets it through
      link.click();
      link.remove();
    }
  };

  const text = {
    form: ["Your guide is one step away", `Share your details once to get ${file.label} and every other guide on this website.`],
    sent: ["Thank you. Your guide is ready.", file.name != null ? "Your download has started. If nothing happened, use the button below." : "Use the button below to open it."],
    unavailable: ["The form didn’t load", "No problem, your guide is here anyway. You can reach us any time on +91 9154 89 89 44."],
  }[state];

  return (
    <dialog
      ref={dialog}
      className={`${styles.dialog} ${state === "form" ? styles.split : ""}`}
      aria-labelledby="lead-gate-title"
      aria-describedby="lead-gate-text"
      onClose={onClose}
    >
      <div className={styles.head}>
        {state === "sent" && <CircleCheck className={styles.check} aria-hidden="true" size={36} strokeWidth={1.8} />}
        <h2 id="lead-gate-title" ref={heading} tabIndex={-1}>{text[0]}</h2>
        <p id="lead-gate-text">{text[1]}</p>
        <button className={styles.close} type="button" aria-label="Close" onClick={onClose}><X aria-hidden="true" size={20} /></button>
      </div>

      {state === "form" ? (
        <>
          <div className={styles.frame} data-ready={height !== null || undefined} style={height ? ({ "--form-h": `${height}px` } as CSSProperties) : undefined}>
            <div className={styles.skeleton} aria-hidden="true"><span /><span /><span /><span /></div>
            <iframe src={src} title="Expert Appointment and Resources form" onLoad={onLoad} />
          </div>
          <p className={styles.note}>
            Prefer to talk? <a href="tel:+919154898944">Call +91 9154 89 89 44</a>. Read our <a href="https://onewindow.co/privacy-policy/" target="_blank" rel="noopener noreferrer">privacy policy</a>.
          </p>
        </>
      ) : (
        <div className={styles.actions}>
          <a className="button button-primary" href={file.href} download={file.name ?? undefined}><ArrowDownToLine aria-hidden="true" size={17} /> {file.name != null ? "Download" : "Open guide"}</a>
          <button className="button button-secondary" type="button" onClick={onClose}>Continue browsing</button>
        </div>
      )}
    </dialog>
  );
}
