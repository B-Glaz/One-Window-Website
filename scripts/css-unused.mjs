// Lists CSS class names that no page, component or content file mentions.
// Usage: node scripts/css-unused.mjs [file.css]   (default: App/Frontend/app/globals.css)
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = "App/Frontend";
const cssFile = process.argv.slice(2).find((a) => !a.startsWith("--")) ?? `${root}/app/globals.css`;
const skipDirs = new Set(["node_modules", ".next", ".vinext", ".wrangler", "generated"]);

function files(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (skipDirs.has(name)) continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) files(path, out);
    else if (/\.(tsx?|mjs|mdoc|ya?ml|json)$/.test(name)) out.push(path);
  }
  return out;
}

const source = files(root).map((path) => readFileSync(path, "utf8")).join("\n");
const css = readFileSync(cssFile, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/url\([^)]*\)/g, "");
const classes = [...new Set([...css.matchAll(/\.(-?[a-zA-Z_][\w-]*)/g)].map((m) => m[1]))].filter((c) => !/^\d/.test(c));

// A class is used when its name appears as a whole word anywhere in the source,
// or when a template string builds it from a known prefix (e.g. `card-${tone}`).
const prefixes = [...source.matchAll(/["'`\s]([a-z][\w-]*-)\$\{/g)].map((m) => m[1]);
export const unused = classes.filter(
  (name) => !new RegExp(`(^|[^\\w-])${name.replace(/[-]/g, "\\-")}([^\\w-]|$)`).test(source) && !prefixes.some((p) => name.startsWith(p)),
);

console.log(`${unused.length} of ${classes.length} classes unused in ${cssFile}`);
if (process.argv.includes("--list")) console.log(unused.join("\n"));
