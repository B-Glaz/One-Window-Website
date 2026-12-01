// Removes CSS rules whose selectors only target unused classes (see css-unused.mjs).
// Usage: node scripts/css-prune.mjs [file.css]
import { readFileSync, writeFileSync } from "node:fs";
import postcss from "postcss";
import { unused } from "./css-unused.mjs";

const file = process.argv.slice(2).find((a) => !a.startsWith("--")) ?? "App/Frontend/app/globals.css";
const dead = new Set(unused);
const usesDead = (selector) => [...selector.matchAll(/\.(-?[a-zA-Z_][\w-]*)/g)].some((m) => dead.has(m[1]));

const root = postcss.parse(readFileSync(file, "utf8"));
let removed = 0;
root.walkRules((rule) => {
  if (rule.parent?.type === "atrule" && /keyframes/.test(rule.parent.name)) return;
  const keep = rule.selectors.filter((s) => !usesDead(s));
  if (keep.length === rule.selectors.length) return;
  removed += rule.selectors.length - keep.length;
  if (keep.length) rule.selectors = keep;
  else rule.remove();
});
let changed = true;
while (changed) {
  changed = false;
  root.walkAtRules((at) => { if (at.nodes && at.nodes.length === 0) { at.remove(); changed = true; } });
}
writeFileSync(file, root.toString());
console.log(`removed ${removed} selectors from ${file}`);
