// A small blue crystal under the label of the header menu that is open.
// It sits exactly under the label's text, and the menu panel grows out of it.
// No hover effect: it appears only while a menu is open, and glides on a spring
// (stretching as it travels) when you switch straight from one menu to another.
// Under reduced motion it jumps without animating.

/** A damped spring sampled into a CSS linear() easing (damping < 1 overshoots). */
function springEasing(damping: number, stiffness = 1, samples = 48): string {
  const omega = 2 * Math.PI * stiffness * 1.8;
  const points: string[] = [];
  for (let i = 0; i <= samples; i += 1) {
    const t = i / samples;
    const envelope = Math.exp(-damping * omega * t);
    const freq = omega * Math.sqrt(Math.max(1 - damping * damping, 0.0001));
    const value = 1 - envelope * (Math.cos(freq * t) + ((damping * omega) / freq) * Math.sin(freq * t));
    points.push(value.toFixed(4));
  }
  points[points.length - 1] = "1";
  return `linear(${points.join(", ")})`;
}

const SETTLE = springEasing(0.72);
const TRAVEL_MS = 520;

/** The box of the label's text only (not the chevron or padding). */
function textBox(trigger: HTMLElement): DOMRect {
  const text = [...trigger.childNodes].find((node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim());
  if (!text) return trigger.getBoundingClientRect();
  const range = document.createRange();
  range.selectNodeContents(text);
  return range.getBoundingClientRect();
}

export function startLiquidNavLens(): () => void {
  const links = document.querySelector<HTMLElement>(".site-header .nav-links");
  if (!links) return () => {};
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const lens = document.createElement("span");
  lens.className = "nav-lens";
  lens.setAttribute("aria-hidden", "true");
  links.insertBefore(lens, links.firstChild);
  links.classList.add("has-nav-lens");

  let current: HTMLElement | null = null;

  const place = (trigger: HTMLElement) => {
    const row = links.getBoundingClientRect();
    const text = textBox(trigger);
    const to = { x: text.left - row.left, y: text.bottom - row.top + 3, w: text.width };

    // Tell the panel where the crystal is, so it grows out of it.
    const panel = trigger.parentElement?.querySelector<HTMLElement>(".nav-menu-panel");
    if (panel) {
      // offsetLeft, not the panel's box: the closed panel is scaled, which would skew the maths.
      const menuLeft = (panel.offsetParent ?? trigger).getBoundingClientRect().left;
      const origin = text.left + text.width / 2 - (menuLeft + panel.offsetLeft);
      panel.style.setProperty("--crystal-x", `${Math.round(origin)}px`);
    }

    const box = lens.getBoundingClientRect();
    const from = { x: box.left - row.left, w: box.width };
    const travelling = current !== null && current !== trigger && !still;

    lens.style.top = `${to.y}px`;
    lens.style.transform = `translateX(${to.x}px)`;
    lens.style.width = `${to.w}px`;
    lens.classList.add("is-shown");

    if (travelling) {
      lens.animate(
        [
          { transform: `translateX(${from.x}px)`, width: `${from.w}px` },
          { transform: `translateX(${to.x}px)`, width: `${to.w}px` },
        ],
        { duration: TRAVEL_MS, easing: SETTLE },
      );
      const stretch = Math.min(1 + Math.abs(to.x - from.x) / 600, 1.3);
      lens.animate([{ scale: "1 1" }, { scale: `${stretch} .6`, offset: 0.3 }, { scale: "1 1" }], {
        duration: TRAVEL_MS,
        easing: "cubic-bezier(.2,.8,.2,1)",
      });
    }
    current = trigger;
  };

  const sync = () => {
    const open = links.querySelector<HTMLElement>(".nav-menu.is-open .nav-menu-trigger");
    if (open) {
      if (open !== current) place(open);
      return;
    }
    lens.classList.remove("is-shown");
    current = null;
  };

  // Menus open and close by click, keyboard, Escape or an outside click: follow the class.
  const watcher = new MutationObserver((records) => {
    if (records.every((record) => record.target === lens)) return;
    sync();
  });
  watcher.observe(links, { subtree: true, attributes: true, attributeFilter: ["class"] });
  const onResize = () => {
    if (current) place(current);
  };
  addEventListener("resize", onResize);

  return () => {
    watcher.disconnect();
    removeEventListener("resize", onResize);
    links.classList.remove("has-nav-lens");
    lens.remove();
  };
}

/** One highlight per menu panel that glides between items on a spring as the pointer moves. */
export function startMenuGlide(): () => void {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const GLIDE = springEasing(0.82, 1.3);
  const cleanups: Array<() => void> = [];

  document.querySelectorAll<HTMLElement>(".site-header .nav-menu-panel").forEach((panel) => {
    const glide = document.createElement("span");
    glide.className = "nav-item-glide";
    glide.setAttribute("aria-hidden", "true");
    panel.insertBefore(glide, panel.firstChild);
    panel.classList.add("has-glide");
    let current: HTMLElement | null = null;

    const frame = (item: HTMLElement) => {
      const p = panel.getBoundingClientRect();
      const b = item.getBoundingClientRect();
      // The panel may be mid-scale while opening; divide it out.
      const s = p.width / panel.offsetWidth || 1;
      return { x: (b.left - p.left) / s, y: (b.top - p.top) / s, w: b.width / s, h: b.height / s };
    };
    const apply = (f: { x: number; y: number; w: number; h: number }) =>
      `translate(${f.x}px, ${f.y}px)`;

    const onOver = (event: PointerEvent) => {
      const item = (event.target as Element).closest<HTMLElement>("a");
      if (!item || !panel.contains(item) || item === current) return;
      const to = frame(item);
      const from = current && !still ? frame(glide) : null;
      glide.style.transform = apply(to);
      glide.style.width = `${to.w}px`;
      glide.style.height = `${to.h}px`;
      glide.classList.add("is-shown");
      if (from) {
        glide.animate(
          [
            { transform: apply(from), width: `${from.w}px`, height: `${from.h}px` },
            { transform: apply(to), width: `${to.w}px`, height: `${to.h}px` },
          ],
          { duration: 380, easing: GLIDE },
        );
      }
      current = item;
    };
    const onLeave = () => {
      glide.classList.remove("is-shown");
      current = null;
    };
    panel.addEventListener("pointerover", onOver);
    panel.addEventListener("pointerleave", onLeave);
    cleanups.push(() => {
      panel.removeEventListener("pointerover", onOver);
      panel.removeEventListener("pointerleave", onLeave);
      panel.classList.remove("has-glide");
      glide.remove();
    });
  });
  return () => cleanups.forEach((cleanup) => cleanup());
}
