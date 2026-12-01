"use client";

// Hidden delights. None of them track anyone, and none play while someone is using a form.
//  1. Konami code (↑ ↑ ↓ ↓ ← → ← → B A): paper planes cross the screen once.
//  2. Click the One Window logo five times quickly: the destination orbit spins to a surprise country.
//  3. Open the browser console: a hello for curious developers.
//  4. After midnight: the dark-mode moon winks, once per visit.
//  5. The 404 page is a lost boarding pass (app/not-found.tsx).
import { useEffect } from "react";
import { isSafeToPlay } from "./guard";
import styles from "./easter-eggs.module.css";

export const orbitSpinEvent = "ow-orbit-spin";
const konami = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

function paperPlane() {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "28");
  svg.setAttribute("height", "28");
  const body = document.createElementNS(ns, "path");
  body.setAttribute("d", "M2 11 22 3l-6 18-4-7-8-1Z");
  body.setAttribute("fill", "currentColor");
  const fold = document.createElementNS(ns, "path");
  fold.setAttribute("d", "m12 14 10-11");
  fold.setAttribute("stroke", "#fff");
  fold.setAttribute("stroke-width", "1.2");
  svg.appendChild(body);
  svg.appendChild(fold);
  return svg;
}

function launchPlanes() {
  const sky = document.createElement("div");
  sky.className = styles.sky;
  sky.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 6; i += 1) {
    const plane = document.createElement("span");
    plane.className = styles.plane;
    plane.style.setProperty("--row", `${12 + i * 13}vh`);
    plane.style.setProperty("--delay", `${i * 140}ms`);
    plane.appendChild(paperPlane());
    sky.appendChild(plane);
  }
  document.body.appendChild(sky);
  window.setTimeout(() => sky.remove(), 3200);
}

export function EasterEggs() {
  useEffect(() => {
    // 3. Console hello
    console.log(
      "%cOne Window%c\nYou look like someone who reads source code.\nWe build things for students crossing borders: https://onewindow.co/careers",
      "font: 700 18px system-ui; color: #143369",
      "font: 13px system-ui; color: #58657a",
    );

    // 1. Konami code
    let progress = 0;
    const onKey = (event: KeyboardEvent) => {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      progress = key === konami[progress] ? progress + 1 : key === konami[0] ? 1 : 0;
      if (progress === konami.length) {
        progress = 0;
        if (isSafeToPlay(document)) launchPlanes();
      }
    };

    // 2. Five logo clicks within two seconds
    let clicks: number[] = [];
    const onClick = (event: MouseEvent) => {
      if (!(event.target as Element | null)?.closest(".brand-logo")) return;
      const now = Date.now();
      clicks = [...clicks.filter((t) => now - t < 2000), now];
      if (clicks.length >= 5 && isSafeToPlay(document)) {
        clicks = [];
        event.preventDefault();
        window.dispatchEvent(new Event(orbitSpinEvent));
      }
    };

    // 4. Midnight moon wink
    const hour = new Date().getHours();
    let winkTimer = 0;
    try {
      if (hour < 4 && !sessionStorage.getItem("ow-moon-wink") && isSafeToPlay(document)) {
        winkTimer = window.setTimeout(() => {
          document.querySelector(".theme-toggle")?.classList.add(styles.wink);
          sessionStorage.setItem("ow-moon-wink", "1");
        }, 2500);
      }
    } catch {
      // storage unavailable: skip the wink
    }

    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick, { capture: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick, { capture: true });
      window.clearTimeout(winkTimer);
    };
  }, []);

  return null;
}
