// Moves stylesheets onto the design tokens (app/styles/tokens.css):
//   corner radius  → 12 / 20 / 32px tokens (pills, circles and tiny details are kept)
//   box-shadow     → three elevation tokens (inset shadows and focus rings are kept)
//   font-size      → fixed sizes snap to the type scale, nothing below 12px
// Usage: node scripts/design-normalize.mjs file.css [more.css …]   (prints what changed)
import { readFileSync, writeFileSync } from "node:fs";
import postcss from "postcss";

const radiusToken = (value) => {
  const px = Number.parseFloat(value);
  if (!value.endsWith("px") || Number.isNaN(px) || px <= 6 || px >= 45) return value;
  if (px <= 14) return "var(--radius-control)";
  if (px <= 24) return "var(--radius-panel)";
  return "var(--radius-frame)";
};

// Biggest blur in a shadow list decides its elevation level.
const shadowToken = (value) => {
  if (/inset|var\(|^none$/.test(value)) return value;
  const layers = value.split(/,(?![^(]*\))/);
  const lengths = layers.map((layer) => layer.replace(/rgba?\([^)]*\)|#[0-9a-f]{3,8}|[a-z-]+\([^)]*\)/gi, "").trim().split(/\s+/).map(Number.parseFloat).filter((n) => !Number.isNaN(n)));
  // A focus ring is "0 0 0 Npx colour": no offset, no blur, only spread.
  if (lengths.every((l) => l.length >= 4 && l[0] === 0 && l[1] === 0 && l[2] === 0)) return value;
  const blur = Math.max(...lengths.map((l) => l[2] ?? 0));
  if (blur <= 14) return "var(--shadow-sm)";
  if (blur <= 38) return "var(--shadow-md)";
  return "var(--shadow-lg)";
};

// Fixed text sizes snap to the type scale (fluid clamp() sizes are left alone).
const scale = [12, 13, 14, 15, 16, 17, 18, 21, 24, 27, 33, 42, 52, 66];
const typeStep = (value) => {
  const px = Number.parseFloat(value) * (value.endsWith("rem") ? 16 : 1);
  const nearest = scale.reduce((best, step) => (Math.abs(step - px) < Math.abs(best - px) ? step : best));
  return `${Math.max(12, nearest)}px`;
};

const counts = { radius: 0, shadow: 0, font: 0 };
for (const file of process.argv.slice(2)) {
  const root = postcss.parse(readFileSync(file, "utf8"));
  root.walkDecls((decl) => {
    const before = decl.value;
    if (/^border(-(top|bottom)-(left|right))?-radius$/.test(decl.prop)) {
      decl.value = before.split(/\s+(?![^(]*\))/).map(radiusToken).join(" ");
      if (decl.value !== before) counts.radius += 1;
    } else if (decl.prop === "box-shadow") {
      decl.value = shadowToken(before.trim());
      if (decl.value !== before) counts.shadow += 1;
    } else if (decl.prop === "font-size" && /^\d+(\.\d+)?(px|rem)$/.test(before)) {
      decl.value = typeStep(before);
      if (decl.value !== before) counts.font += 1;
    }
  });
  writeFileSync(file, root.toString());
}
console.log(counts);
