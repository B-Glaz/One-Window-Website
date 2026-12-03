// A single Liquid Glass lens that glides between the header's menu items like a droplet.
// Physics (after Apple's fluid-interface rules):
//   • it always starts from where it is on screen right now, so it can be caught mid-flight
//   • it travels on a spring (slight overshoot, then settles), never a fixed curve
//   • it stretches along the direction of travel and thins across it, more the further it goes
//   • a press squashes it; release springs it back
//   • it parks under an open menu, and fades away when nothing is pointed at or open
// Mouse and trackpad only; under reduced motion it jumps without animating.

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

const SETTLE = springEasing(0.68);
const SQUISH = springEasing(0.45);
const TRAVEL_MS = 560;

export function startLiquidNavLens(): () => void {
  const links = document.querySelector<HTMLElement>(".site-header .nav-links");
  if (!links || !matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const lens = document.createElement("span");
  lens.className = "nav-lens";
  lens.setAttribute("aria-hidden", "true");
  links.insertBefore(lens, links.firstChild);
  links.classList.add("has-nav-lens");

  const targets = () => [...links.querySelectorAll<HTMLElement>(".nav-menu-trigger, :scope > a")];
  let current: HTMLElement | null = null;
  let move: Animation | null = null;
  let shown = false;

  /** Where the lens is drawn right now (the presentation value), relative to the links row. */
  const presentation = () => {
    const box = lens.getBoundingClientRect();
    const row = links.getBoundingClientRect();
    return { x: box.left - row.left, w: box.width / (parseFloat(getComputedStyle(lens).scale.split(" ")[0]) || 1) };
  };

  const goTo = (target: HTMLElement) => {
    const row = links.getBoundingClientRect();
    const box = target.getBoundingClientRect();
    const to = { x: box.left - row.left, y: box.top - row.top, w: box.width, h: box.height };
    lens.classList.toggle("is-anchored", target === openTrigger());
    lens.style.top = `${to.y}px`;
    lens.style.height = `${to.h}px`;

    if (!shown || still) {
      move?.cancel();
      lens.style.transform = `translateX(${to.x}px)`;
      lens.style.width = `${to.w}px`;
      lens.classList.add("is-shown");
      shown = true;
      current = target;
      return;
    }
    if (target === current) return;

    const from = presentation();
    move?.cancel();
    lens.style.transform = `translateX(${to.x}px)`;
    lens.style.width = `${to.w}px`;
    const distance = Math.abs(to.x - from.x);
    move = lens.animate(
      [
        { transform: `translateX(${from.x}px)`, width: `${from.w}px` },
        { transform: `translateX(${to.x}px)`, width: `${to.w}px` },
      ],
      { duration: TRAVEL_MS, easing: SETTLE },
    );
    move.onfinish = () => (move = null);

    // The droplet stretches along its path and thins across it, in proportion to the distance.
    const stretch = Math.min(1 + distance / 420, 1.35);
    const thin = Math.max(1 - distance / 900, 0.82);
    lens.animate(
      [{ scale: "1 1" }, { scale: `${stretch} ${thin}`, offset: 0.32 }, { scale: "1 1" }],
      { duration: TRAVEL_MS, easing: "cubic-bezier(.2,.8,.2,1)", composite: "replace" },
    );
    current = target;
  };

  const openTrigger = () => links.querySelector<HTMLElement>(".nav-menu.is-open .nav-menu-trigger");

  const rest = () => {
    const open = openTrigger();
    if (open) return goTo(open);
    lens.classList.remove("is-shown");
    shown = false;
    current = null;
  };

  const onOver = (event: PointerEvent) => {
    const target = (event.target as Element).closest<HTMLElement>(".nav-menu-trigger, .nav-links > a");
    if (target && links.contains(target)) goTo(target);
  };
  const onFocus = (event: FocusEvent) => {
    const target = event.target as HTMLElement;
    if (targets().includes(target)) goTo(target);
  };
  const onDown = (event: PointerEvent) => {
    if (still || !(event.target as Element).closest(".nav-menu-trigger, .nav-links > a")) return;
    lens.animate([{ scale: "1 1" }, { scale: "0.94 0.86", offset: 0.25 }, { scale: "1 1" }], { duration: 420, easing: SQUISH });
  };

  // Menus open and close outside our events (keyboard, Escape, outside clicks): follow them.
  const watcher = new MutationObserver(() => {
    const open = openTrigger();
    if (open) goTo(open);
    else if (!links.matches(":hover")) rest();
  });
  watcher.observe(links, { subtree: true, attributes: true, attributeFilter: ["class", "aria-expanded"] });

  links.addEventListener("pointerover", onOver);
  links.addEventListener("pointerleave", rest);
  links.addEventListener("pointerdown", onDown);
  links.addEventListener("focusin", onFocus);
  links.addEventListener("focusout", () => setTimeout(() => !links.contains(document.activeElement) && rest(), 0));

  return () => {
    watcher.disconnect();
    links.removeEventListener("pointerover", onOver);
    links.removeEventListener("pointerleave", rest);
    links.removeEventListener("pointerdown", onDown);
    links.removeEventListener("focusin", onFocus);
    links.classList.remove("has-nav-lens");
    lens.remove();
  };
}
