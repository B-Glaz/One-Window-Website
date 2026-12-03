// Makes stylesheets behave on phones and calms hover motion:
//   • every :hover rule moves inside @media (hover: hover) and (pointer: fine), so a tap on a
//     phone never leaves a card "stuck" in its hover state (focus/active selectors stay outside)
//   • hover lifts become 2px and hover rotations are removed
//   • transitions slower than 450ms on interactive properties become 240ms
//     (one-time entrances — hero, carousel, aperture, progress, marquee — are left alone)
//   • 100vh becomes 100svh, which never hides under a phone's address bar
// Usage: node scripts/css-touch-and-motion.mjs [--hover-only] file.css [more.css …]
//   --hover-only: only gate hover rules (for deliberate icon motion such as styles/icon-motion.css)
import { readFileSync, writeFileSync } from "node:fs";
import postcss from "postcss";

const HOVER_MEDIA = "(hover: hover) and (pointer: fine)";
const ENTRANCE = /orbit|aperture|hero|progress|marquee|scroller|track|reveal|enter|intro|skeleton|shimmer|spin|loader/i;
const insideHoverMedia = (node) => {
  for (let p = node.parent; p; p = p.parent) if (p.type === "atrule" && p.name === "media" && /hover:\s*hover/.test(p.params)) return true;
  return false;
};
const insideKeyframes = (node) => {
  for (let p = node.parent; p; p = p.parent) if (p.type === "atrule" && /keyframes/.test(p.name)) return true;
  return false;
};

const counts = { hoverRules: 0, lifts: 0, rotations: 0, transitions: 0, vh: 0 };

const hoverOnly = process.argv.includes("--hover-only");
for (const file of process.argv.slice(2).filter((a) => !a.startsWith("--"))) {
  const root = postcss.parse(readFileSync(file, "utf8"));

  root.walkRules((rule) => {
    if (insideKeyframes(rule)) return;
    const hasHover = rule.selectors.some((s) => s.includes(":hover"));

    // Calmer hover: 2px lifts, no tilt.
    if (hasHover && !hoverOnly) {
      rule.walkDecls(/^(transform|translate|rotate)$/, (decl) => {
        const before = decl.value;
        decl.value = decl.value
          .replace(/translateY\(\s*-(\d+(?:\.\d+)?)px\s*\)/g, (m, n) => (Number(n) > 3 ? "translateY(-2px)" : m))
          .replace(/\s*rotate[XYZ]?\([^)]*\)/g, () => {
            counts.rotations += 1;
            return "";
          })
          .trim() || "none";
        if (decl.prop === "rotate") decl.value = "none";
        if (decl.value !== before && /translateY\(-2px\)/.test(decl.value)) counts.lifts += 1;
      });
    }

    // Faster interactive transitions.
    if (!hoverOnly && !rule.selectors.some((s) => ENTRANCE.test(s))) {
      rule.walkDecls(/^transition(-duration)?$/, (decl) => {
        const before = decl.value;
        decl.value = decl.value.replace(/(^|[\s,])(\d*\.?\d+)(m?s)\b/g, (m, lead, num, unit, offset, whole) => {
          const ms = unit === "s" ? Number(num) * 1000 : Number(num);
          // Only the first time in each comma group is a duration; leave delays alone.
          const group = whole.slice(0, offset).split(",").pop();
          const isFirstTime = !/\d(?:m?s)\b/.test(group);
          return isFirstTime && ms > 450 && !/opacity/.test(group) ? `${lead}240ms` : m;
        });
        if (decl.value !== before) counts.transitions += 1;
      });
    }

    // Hover only where a mouse or trackpad can hover.
    if (hasHover && !insideHoverMedia(rule)) {
      const hoverSelectors = rule.selectors.filter((s) => s.includes(":hover"));
      const otherSelectors = rule.selectors.filter((s) => !s.includes(":hover"));
      const gated = rule.clone({ selectors: hoverSelectors });
      const media = postcss.atRule({ name: "media", params: HOVER_MEDIA });
      media.append(gated);
      rule.after(media);
      if (otherSelectors.length) rule.selectors = otherSelectors;
      else rule.remove();
      counts.hoverRules += 1;
    }
  });

  root.walkDecls((decl) => {
    if (decl.value.includes("100vh")) {
      decl.value = decl.value.replace(/100vh/g, "100svh");
      counts.vh += 1;
    }
  });

  writeFileSync(file, root.toString());
}
console.log(counts);
