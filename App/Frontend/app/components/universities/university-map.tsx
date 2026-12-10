"use client";

// The university world map: a wide dotted world in One Window navy and blue.
// Move over it and a magnifying lens follows the cursor. Over a country with universities,
// the lens glides to that country, zooms to fit it, and names every university at its
// real campus, inside the glass. Tap or use the country buttons on touch and keyboard.
import { useEffect, useMemo, useRef, useState } from "react";
import mapData from "../../lib/content/generated/world-map.json" with { type: "json" };
import { getUniversities, type University } from "../../lib/content/universities";
import { project } from "../../lib/map-projection";
import styles from "./university-map.module.css";

const COUNTRY_NAMES: Record<string, string> = {
  usa: "USA", uk: "United Kingdom", canada: "Canada", australia: "Australia", "new-zealand": "New Zealand",
  ireland: "Ireland", germany: "Germany", france: "France", netherlands: "Netherlands", italy: "Italy",
  spain: "Spain", switzerland: "Switzerland", sweden: "Sweden", denmark: "Denmark", luxembourg: "Luxembourg",
  malta: "Malta", singapore: "Singapore", "hong-kong": "Hong Kong", dubai: "Dubai",
};
const BROWSE_ZOOM = 1.5; // gentle zoom while just moving around
const MAX_ZOOM = 4; // never so close that you lose track of where in the world you are
const MIN_VIEW_UNITS = 56; // the glass always shows at least ~20° of the map, for context
const CLUSTER = 6; // map units: closer pins share one dot on the main map
// Phones: name only this many universities per country (the rest show as dots), and skip logos.
// Naming all of them at once (120 in the USA) made the auto-tour lag on mobile.
const TOUCH_NAMED = 8;

type Pin = University & { x: number; y: number };
const [homeX, homeY] = project(17.385, 78.4867); // Hyderabad, One Window's home
const HOME = { x: homeX, y: homeY };
type View = { x: number; y: number; z: number };
/** A name tag: anchored at the campus (map units), offset in pixels so tags never overlap. */
type Label = { slug: string; name: string; logo: string; x: number; y: number; dx: number; dy: number; w: number; side: "left" | "right"; named?: boolean };
const { width: W, height: H, outlines, dots: DOTS } = mapData as { width: number; height: number; outlines: Record<string, string>; dots: string };

/** Nearby pins merge into one numbered dot on the main map, so cities never pile up. */
function cluster(pins: Pin[]) {
  const groups: Array<{ x: number; y: number; pins: Pin[] }> = [];
  for (const pin of pins) {
    const near = groups.find((g) => Math.hypot(g.x - pin.x, g.y - pin.y) < CLUSTER);
    if (near) {
      near.pins.push(pin);
      near.x = near.pins.reduce((s, p) => s + p.x, 0) / near.pins.length;
      near.y = near.pins.reduce((s, p) => s + p.y, 0) / near.pins.length;
    } else groups.push({ x: pin.x, y: pin.y, pins: [pin] });
  }
  return groups;
}

/** Centre and zoom that fit a country's campuses inside the lens with room for names. */
function fit(list: Pin[], lensPx: number, scale: number): View {
  const xs = list.map((p) => p.x), ys = list.map((p) => p.y);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const usable = lensPx * 0.5; // names need the other half
  const span = Math.max(x1 - x0, (y1 - y0) * 1.3, 0.001) * scale;
  const contextCap = lensPx / (MIN_VIEW_UNITS * scale); // keep neighbouring coastline in view
  return { x: (x0 + x1) / 2, y: (y0 + y1) / 2, z: Math.max(1.3, Math.min(MAX_ZOOM, contextCap, usable / span)) };
}

/** Place a name beside each pin inside the lens; flip sides or nudge down so names never overlap. */
function placeLabels(list: Pin[], view: View, lensPx: number, scale: number): Label[] {
  const r = lensPx / 2;
  const boxes: Array<[number, number, number, number]> = [];
  const overlaps = (b: [number, number, number, number]) => boxes.some((o) => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]);
  return [...list]
    .sort((a, b) => a.y - b.y)
    .map((pin) => {
      const px = r + (pin.x - view.x) * scale * view.z;
      const py = r + (pin.y - view.y) * scale * view.z;
      const name = pin.name.replace(/^The /, "");
      const w = Math.min(176, name.length * 5.6 + 14 + (pin.logo ? 30 : 0)), h = 24;
      const tries: Array<[number, "left" | "right"]> = [];
      for (const dy of [0, 26, -26, 52, -52, 78, -78, 104, -104, 130]) tries.push([dy, px < r ? "right" : "left"], [dy, px < r ? "left" : "right"]);
      for (const [dy, side] of tries) {
        const lx = side === "right" ? px + 9 : px - 9 - w;
        const ly = py - h / 2 + dy;
        const box: [number, number, number, number] = [lx, ly, lx + w, ly + h];
        if (!overlaps(box) && lx > 6 && lx + w < lensPx - 6 && ly > 6 && ly + h < lensPx - 6) {
          boxes.push(box);
          return { slug: pin.slug, name, logo: pin.logo, x: pin.x, y: pin.y, dx: lx - px, dy: ly - py, w, side };
        }
      }
      // No free space: keep it anyway, right under the pin.
      const lx = Math.max(6, Math.min(lensPx - w - 6, px - w / 2)), ly = py + 8;
      boxes.push([lx, ly, lx + w, ly + h]);
      return { slug: pin.slug, name, logo: pin.logo, x: pin.x, y: pin.y, dx: lx - px, dy: ly - py, w, side: "right" as const };
    });
}

/** Counts from 0 to `to` once `start` is true (instant for reduced motion). */
function useCountUp(to: number, start: boolean) {
  const [value, setValue] = useState(to);
  useEffect(() => {
    // Until the map is seen (or with reduced motion) the final number simply stays shown.
    if (!start || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const begin = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - begin) / 1100);
      setValue(Math.round(to * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [to, start]);
  return value;
}

export function UniversityMap() {
  const pins = useMemo<Pin[]>(() => getUniversities().map((u) => {
    const [x, y] = project(u.lat, u.lng);
    return { ...u, x, y };
  }), []);
  const byCountry = useMemo(() => {
    const map = new Map<string, Pin[]>();
    for (const pin of pins) map.set(pin.country, [...(map.get(pin.country) ?? []), pin]);
    return map;
  }, [pins]);
  const countries = useMemo(() => [...byCountry.keys()].sort((a, b) => (byCountry.get(b)?.length ?? 0) - (byCountry.get(a)?.length ?? 0)), [byCountry]);
  const groups = useMemo(() => cluster(pins), [pins]);
  // One gently curved arc from Hyderabad to the middle of each country's campuses.
  const routes = useMemo(() => [...byCountry.entries()].map(([country, list]) => {
    const x = list.reduce((s, p) => s + p.x, 0) / list.length, y = list.reduce((s, p) => s + p.y, 0) / list.length;
    const mx = (HOME.x + x) / 2, my = (HOME.y + y) / 2, dist = Math.hypot(x - HOME.x, y - HOME.y);
    return { country, d: `M${HOME.x} ${HOME.y} Q${mx} ${my - dist * 0.28} ${x} ${y}` };
  }), [byCountry]);

  const [active, setActive] = useState<string | null>(null);
  const [lensOn, setLensOn] = useState(false);
  const [seen, setSeen] = useState(false);
  const [labels, setLabels] = useState<Label[]>([]);
  const [count, setCount] = useState(0); // universities in the glass (more than are named on phones)
  const isTouch = useRef(false);
  const kick = useRef<() => void>(() => {}); // wakes the animation loop after it went to sleep
  const stage = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const lastTouch = useRef(0);
  const lens = useRef<HTMLDivElement>(null);
  const target = useRef<View>({ x: W / 2, y: H / 2, z: BROWSE_ZOOM });
  const current = useRef<View>({ x: W / 2, y: H / 2, z: BROWSE_ZOOM });
  const lensAt = useRef({ x: W / 2, y: H / 2 }); // where the glass should sit (can differ from what it shows)
  const lensCur = useRef({ x: W / 2, y: H / 2 }); // where it is now, gliding toward lensAt

  // The flight paths draw themselves the first time the map scrolls into view.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSeen(true);
        io.disconnect();
      }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // One animation loop: the glass and its view glide with a soft spring (transform only).
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    isTouch.current = matchMedia("(hover: none)").matches;
    let frame = 0;
    let last = performance.now();
    let onScreen = true;
    // The loop sleeps once the glass has settled or the map is off-screen, and wakes on demand.
    const wake = () => {
      if (frame || !onScreen) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    kick.current = wake;
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) wake();
    });
    if (stage.current) io.observe(stage.current);
    const tick = (now: number) => {
      frame = 0;
      // Quick, frame-rate independent glide: about 90% of the way in a fifth of a second.
      const dt = Math.min(64, now - last);
      last = now;
      const c = current.current, t = target.current, k = reduce ? 1 : 1 - Math.exp(-dt / 85);
      c.x += (t.x - c.x) * k;
      c.y += (t.y - c.y) * k;
      c.z += (t.z - c.z) * k;
      const g = lensCur.current, a = lensAt.current;
      g.x += (a.x - g.x) * k;
      g.y += (a.y - g.y) * k;
      const el = lens.current, box = stage.current;
      if (el && box) {
        const scale = box.clientWidth / W, r = el.offsetWidth / 2;
        el.style.setProperty("--lx", `${g.x * scale - r}px`);
        el.style.setProperty("--ly", `${g.y * scale - r}px`);
        el.style.setProperty("--mx", `${r - c.x * scale * c.z}px`);
        el.style.setProperty("--my", `${r - c.y * scale * c.z}px`);
        el.style.setProperty("--mw", `${box.clientWidth * c.z}px`);
      }
      const moving = Math.abs(t.x - c.x) + Math.abs(t.y - c.y) + Math.abs(t.z - c.z) * 50 + Math.abs(a.x - g.x) + Math.abs(a.y - g.y) > 0.02;
      if (moving && onScreen) frame = requestAnimationFrame(tick);
    };
    wake();
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, []);

  /** Tags for the universities in the glass. Phones: a few names, no logos, the rest as dots. */
  const nameInLens = (list: Pin[], view: View, size: number, scale: number) => {
    setCount(list.length);
    if (!isTouch.current) return setLabels(placeLabels(list, view, size, scale));
    if (list.length <= TOUCH_NAMED) return setLabels(placeLabels(list, view, size, scale).map((l) => ({ ...l, logo: "" })));
    const step = list.length / TOUCH_NAMED;
    const chosen = new Set(Array.from({ length: TOUCH_NAMED }, (_, i) => list[Math.floor(i * step)].slug));
    const named = placeLabels(list.filter((p) => chosen.has(p.slug)), view, size, scale).map((l) => ({ ...l, logo: "", named: true }));
    const dots = list.filter((p) => !chosen.has(p.slug)).map((p) => ({ slug: p.slug, name: "", logo: "", x: p.x, y: p.y, dx: 0, dy: 0, w: 0, side: "right" as const, named: false }));
    setLabels([...named, ...dots]);
  };

  // Phones: drag the glass with a finger. While dragging only the glass moves (no tags are drawn,
  // so it stays light); on release it names what is under it.
  const visibleKey = useRef(""); // which universities are named now (skip work when unchanged)
  const dragging = useRef(false);
  const fingerX = useRef(0); // finger position on screen, for edge panning
  const lastFinger = useRef<React.PointerEvent | null>(null);
  const panFrame = useRef(0);
  const panSpeed = useRef(0); // eased edge-pan speed (px per frame)
  const panPos = useRef(0); // exact scroll position, so slow speeds still glide
  const tagTimer = useRef(0);
  // While dragging: name what is under the glass once the set changes and the finger pauses a moment.
  const nameUnderGlass = (point: { x: number; y: number }) => {
    if (!stage.current || !lens.current) return;
    const scale = stage.current.getBoundingClientRect().width / W, size = lens.current.offsetWidth;
    const reach = (size / 2 / (scale * BROWSE_ZOOM)) * 0.82;
    const inside = pins.filter((p) => Math.hypot(p.x - point.x, p.y - point.y) < reach);
    const key = inside.map((p) => p.slug).join("|");
    if (key === visibleKey.current) return;
    visibleKey.current = key;
    nameInLens(inside, { ...point, z: BROWSE_ZOOM }, size, scale);
    const counts = new Map<string, number>();
    for (const p of inside) counts.set(p.country, (counts.get(p.country) ?? 0) + 1);
    setActive([...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null);
  };
  // While the finger is near the screen edge, slide the wide map that way, carrying the glass along.
  const edgePan = () => {
    panFrame.current = 0;
    const vp = viewport.current;
    if (!dragging.current || !vp) return;
    // Speed grows the deeper the finger goes into the edge zone, and eases in and out (no jolt).
    const box = vp.getBoundingClientRect(), edge = 72, maxSpeed = 9;
    const depth = fingerX.current < box.left + edge ? -(box.left + edge - fingerX.current) / edge
      : fingerX.current > box.right - edge ? (fingerX.current - (box.right - edge)) / edge : 0;
    const goal = Math.sign(depth) * Math.min(1, Math.abs(depth)) ** 2 * maxSpeed;
    panSpeed.current += (goal - panSpeed.current) * 0.12;
    if (Math.abs(panSpeed.current) < 0.05 && goal === 0) {
      panSpeed.current = 0;
      return;
    }
    const before = vp.scrollLeft;
    panPos.current = (Math.abs(panPos.current - before) > 2 ? before : panPos.current) + panSpeed.current;
    vp.scrollLeft = panPos.current;
    if (vp.scrollLeft !== before && lastFinger.current) {
      const point = fingerPoint(lastFinger.current);
      lensAt.current = point;
      target.current = { ...point, z: BROWSE_ZOOM };
      kick.current();
      window.clearTimeout(tagTimer.current);
      tagTimer.current = window.setTimeout(() => nameUnderGlass(lensAt.current), 90);
    }
    panFrame.current = requestAnimationFrame(edgePan);
  };
  const fingerPoint = (event: React.PointerEvent) => {
    const box = stage.current!.getBoundingClientRect(), scale = box.width / W;
    return { x: Math.min(W, Math.max(0, (event.clientX - box.left) / scale)), y: Math.min(H, Math.max(0, (event.clientY - box.top) / scale)) };
  };
  const onDragStart = (event: React.PointerEvent) => {
    if (event.pointerType === "mouse" || !lensOn || !stage.current) return;
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragging.current = true;
    lastTouch.current = Date.now();
    panPos.current = viewport.current?.scrollLeft ?? 0;
  };
  const onDragMove = (event: React.PointerEvent) => {
    if (!dragging.current) return;
    lastTouch.current = Date.now();
    fingerX.current = event.clientX;
    lastFinger.current = { clientX: event.clientX, clientY: event.clientY } as React.PointerEvent;
    if (!panFrame.current) panFrame.current = requestAnimationFrame(edgePan);
    const point = fingerPoint(event);
    lensAt.current = point;
    target.current = { ...point, z: BROWSE_ZOOM };
    kick.current();
    window.clearTimeout(tagTimer.current);
    tagTimer.current = window.setTimeout(() => nameUnderGlass(lensAt.current), 90);
  };
  const onDragEnd = (event: React.PointerEvent) => {
    if (!dragging.current || !stage.current || !lens.current) return;
    dragging.current = false;
    cancelAnimationFrame(panFrame.current);
    panFrame.current = 0;
    lastTouch.current = Date.now();
    window.clearTimeout(tagTimer.current);
    nameUnderGlass(fingerPoint(event));
  };

  const showCountry = (country: string) => {
    const list = byCountry.get(country);
    const box = stage.current, el = lens.current;
    if (!list || !box || !el) return;
    const scale = box.clientWidth / W, size = el.offsetWidth;
    const view = fit(list, size, scale);
    target.current = view;
    // Keep the whole glass on the map: clamp its position, not what it shows.
    const r = size / 2 / scale;
    lensAt.current = { x: Math.min(W - r, Math.max(r, view.x)), y: Math.min(H - r * 0.6, Math.max(r * 0.6, view.y)) };
    nameInLens(list, view, size, scale);
    visibleKey.current = "";
    kick.current();
    setActive(country);
    setLensOn(true);
    // On phones, slide the wide map so this country sits in the middle of the screen.
    const vp = viewport.current;
    if (vp && vp.scrollWidth > vp.clientWidth + 1) {
      vp.scrollTo({ left: Math.max(0, lensAt.current.x * scale - vp.clientWidth / 2), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
  };

  // Phones have no cursor: while nobody is touching the map, the lens tours the countries by itself.
  useEffect(() => {
    if (!seen || !matchMedia("(hover: none)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let index = 0;
    const id = window.setInterval(() => {
      if (Date.now() - lastTouch.current < 6000 || document.hidden) return; // paused just after a touch
      const box = viewport.current?.getBoundingClientRect();
      if (!box || box.bottom < 0 || box.top > innerHeight) return; // only while on screen
      showCountry(countries[index % countries.length]);
      index += 1;
    }, 3200);
    return () => window.clearInterval(id);
    // showCountry reads only refs and stable data
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen, countries]);

  // Mouse: the glass follows the cursor, and every university inside it is named. No need to aim at a country.
  const onMove = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse" || !stage.current || !lens.current) return;
    const box = stage.current.getBoundingClientRect(), scale = box.width / W, size = lens.current.offsetWidth;
    const point = { x: (event.clientX - box.left) / scale, y: (event.clientY - box.top) / scale };
    const view = { ...point, z: BROWSE_ZOOM };
    lensAt.current = point;
    target.current = view;
    kick.current();
    setLensOn(true);

    // Campuses inside the glass (a little inside its rim, so a name never sits on the edge).
    const reach = (size / 2 / (scale * BROWSE_ZOOM)) * 0.82;
    const inside = pins.filter((p) => Math.hypot(p.x - point.x, p.y - point.y) < reach);
    const key = inside.map((p) => p.slug).join("|");
    if (key === visibleKey.current) return; // same universities: keep their tags still
    visibleKey.current = key;
    setLabels(placeLabels(inside, view, size, scale));
    setCount(inside.length);
    // Highlight the country most of them belong to (for its outline and flight path).
    const counts = new Map<string, number>();
    for (const p of inside) counts.set(p.country, (counts.get(p.country) ?? 0) + 1);
    setActive([...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null);
  };

  const layer = (magnified: boolean) => (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.dots} src={DOTS} alt="" draggable={false} loading="lazy" />
      <svg className={styles.svg} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        {countries.map((c) => (
          <path key={c} d={outlines[c]} data-country={magnified ? undefined : c} className={styles.country} data-active={active === c || undefined} />
        ))}
        {magnified
          ? null
          : (
            <>
              {/* Flight paths from home (Hyderabad) to every country our students reached. */}
              <g className={styles.routes}>
                {routes.map((r, i) => (
                  <g key={r.country} data-active={active === r.country || undefined}>
                    <path d={r.d} pathLength={1} className={styles.route} style={{ animationDelay: `${i * 90}ms` }} />
                    <circle r={1.3} className={styles.traveller}>
                      <animateMotion dur={`${3.2 + i * 0.35}s`} repeatCount="indefinite" path={r.d} begin={`${0.9 + i * 0.09}s`} />
                    </circle>
                  </g>
                ))}
              </g>
              <g className={styles.home} transform={`translate(${HOME.x} ${HOME.y})`}>
                <circle className={styles.homeRing} r={3} />
                <circle r={2.4} />
              </g>
              {groups.map((g) => (
                <g key={g.pins[0].slug} className={styles.pin} transform={`translate(${g.x} ${g.y})`} data-country={g.pins[0].country}>
                  <circle className={styles.halo} r={g.pins.length > 1 ? 6.5 : 4.5} />
                  <circle r={g.pins.length > 1 ? 3 : 2.2} />
                  {/* A bigger invisible target makes small places (Singapore, Hong Kong) easy to hover and tap. */}
                  <circle className={styles.hit} r={12} />
                </g>
              ))}
            </>
          )}
      </svg>
    </>
  );

  const total = pins.length, countryCount = byCountry.size;
  const shownTotal = useCountUp(total, seen), shownCountries = useCountUp(countryCount, seen);

  return (
    <div className={styles.wrap}>
      <div className={styles.heading}>
        <h3 aria-label={`From One Window to ${total} universities across ${countryCount} countries`}>
          From One Window to <span>{shownTotal}</span> universities across <span>{shownCountries}</span> countries
        </h3>
        <p>Move over the map to see where our students have been admitted.</p>
      </div>
      {/* On phones the map is wider than the screen: swipe it, or let the lens tour the countries. */}
      <div ref={viewport} className={styles.viewport}>
      <div
        ref={stage}
        className={styles.stage}
        data-seen={seen || undefined}
        style={{ aspectRatio: `${W} / ${H}` }}
        onPointerMove={onMove}
        onPointerLeave={(e) => {
          if (e.pointerType !== "mouse") return;
          visibleKey.current = "";
          setLensOn(false);
          setActive(null);
          setLabels([]);
        }}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") lastTouch.current = Date.now();
        }}
        onClick={(e) => {
          const country = (e.target as Element).closest<SVGElement>("[data-country]")?.dataset.country;
          if (country && byCountry.has(country)) showCountry(country);
        }}
      >
        {layer(false)}

        <div
          ref={lens}
          className={styles.lens}
          data-on={lensOn || undefined}
          data-country={active ?? undefined}
          aria-hidden="true"
          onPointerDown={onDragStart}
          onPointerMove={onDragMove}
          onPointerUp={onDragEnd}
          onPointerCancel={onDragEnd}
          onClick={(e) => e.stopPropagation()}
        >
          <div className={styles.lensMap} style={{ aspectRatio: `${W} / ${H}` }}>
            {layer(true)}
            {/* Pins and names live inside the moving map, so they stay on their campus while the glass glides. */}
            {labels.length
              ? labels.map((l, i) => l.named === false ? (
                  <span key={l.slug} className={styles.anchor} style={{ left: `${(l.x / W) * 100}%`, top: `${(l.y / H) * 100}%` }}>
                    <span className={styles.pinDot} />
                  </span>
                ) : (
                  <span key={l.slug} className={styles.anchor} style={{ left: `${(l.x / W) * 100}%`, top: `${(l.y / H) * 100}%` }}>
                    <svg className={styles.leader} width="1" height="1" aria-hidden="true">
                      <line x1="0" y1="0" x2={l.side === "right" ? l.dx : l.dx + l.w} y2={l.dy + 12} style={{ animationDelay: `${30 + i * 25}ms` }} />
                    </svg>
                    <span className={styles.pinDot} style={{ animationDelay: `${i * 25}ms` }} />
                    <span className={styles.label} style={{ transform: `translate(${l.dx}px, ${l.dy}px)`, maxWidth: l.w, animationDelay: `${40 + i * 25}ms` }}>
                      {l.logo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={l.logo} alt="" className={styles.labelLogo} decoding="async" loading="lazy" />
                      ) : null}
                      <span className={styles.labelText}>{l.name}</span>
                    </span>
                  </span>
                ))
              : null}
          </div>
          {active && labels.length ? (
            <span className={styles.lensTitle}>
              {count} {count === 1 ? "university" : "universities"}
            </span>
          ) : null}
        </div>
      </div>
      </div>

      {/* Keyboard access: invisible until focused; tabbing moves the lens from country to country. */}
      <div className={styles.keyboard} role="group" aria-label="Show universities by country">
        {countries.map((c) => (
          <button key={c} type="button" aria-pressed={active === c} onClick={() => showCountry(c)} onFocus={() => showCountry(c)}>
            {COUNTRY_NAMES[c] ?? c} ({byCountry.get(c)?.length})
          </button>
        ))}
      </div>

    </div>
  );
}
