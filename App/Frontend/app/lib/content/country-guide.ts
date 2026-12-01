// Understands a country guide (content/countries/<slug>.mdoc) as sections the page can lay out.
// Rules for writers are in keystatic.config.ts ("Country guides") and docs/EDITING-GUIDE.md.
import Markdoc, { type Node, type RenderableTreeNode } from "@markdoc/markdoc";

export type RichText = { text: string; node: RenderableTreeNode };
export type Fact = { label: string; value: RichText };
export type Part = { kind: "part"; title: string; items: GuideItem[] };

export type GuideItem =
  | { kind: "text"; content: RichText }
  | { kind: "emphasis"; content: RichText }
  | { kind: "list"; items: RichText[] }
  | { kind: "facts"; items: Fact[] }
  | { kind: "links"; items: Array<{ label: string; href: string }> }
  | { kind: "cards"; items: Fact[] }
  | { kind: "cta"; label: string }
  | { kind: "table"; head: string[]; rows: RichText[][] }
  | Part
  | Group;

/** A "Dropdown:" block: its parts, lists, facts and tables fold into one expandable bar. */
export type Group = { kind: "group"; title: string; items: GuideItem[] };

export type GuideSection = { id: string; title: string; items: GuideItem[] };

const plain = (node: Node): string =>
  node.type === "text" ? String(node.attributes.content ?? "") : node.type === "softbreak" || node.type === "hardbreak" ? " " : node.children.map(plain).join("");

const rich = (node: Node): RichText => ({ text: plain(node).trim(), node: Markdoc.transform(node) });

const slugify = (value: string) =>
  value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "section";

/** The inline content of a paragraph or list item. */
const inlineOf = (node: Node): Node => (node.type === "inline" ? node : node.children.find((child) => child.type === "inline") ?? node.children[0] ?? node);

/** "**Label:** value" → a fact; anything else → null. */
function asFact(node: Node): Fact | null {
  const inline = inlineOf(node);
  const [first, ...rest] = inline.children;
  if (first?.type !== "strong") return null;
  const label = plain(first).trim();
  if (!label.endsWith(":") || label.length > 80) return null;
  const value = rich(new Markdoc.Ast.Node("inline", {}, rest));
  if (!value.text) return null; // "**What you can expect:**" introduces what follows; it is not a fact
  return { label: label.slice(0, -1).trim(), value };
}

/** A list item that is nothing but one link. */
function asLink(node: Node): { label: string; href: string } | null {
  const inline = inlineOf(node);
  const meaningful = inline.children.filter((child) => plain(child).trim() || child.type === "link");
  if (meaningful.length !== 1 || meaningful[0].type !== "link") return null;
  return { label: plain(meaningful[0]).trim(), href: String(meaningful[0].attributes.href) };
}

const isWholeBold = (node: Node) => {
  const children = inlineOf(node).children.filter((child) => plain(child).trim());
  return children.length === 1 && children[0].type === "strong";
};

export function parseGuide(document: Node): GuideSection[] {
  const sections: GuideSection[] = [];
  const ids = new Set<string>();
  let section: GuideSection | null = null;
  let group: Group | null = null;
  let part: Part | null = null;
  let cardsNext = false;

  const target = (): GuideItem[] => {
    if (!section) {
      section = { id: "overview", title: "Overview", items: [] };
      sections.push(section);
      ids.add(section.id);
    }
    return part ? part.items : group ? group.items : section.items;
  };
  const push = (item: GuideItem) => {
    const items = target();
    const last = items.at(-1);
    if (item.kind === "facts" && last?.kind === "facts") last.items.push(...item.items);
    else items.push(item);
  };

  for (const block of document.children) {
    const text = plain(block).trim();

    if (block.type === "heading" && block.attributes.level === 2) {
      let id = slugify(text);
      for (let n = 2; ids.has(id); n += 1) id = `${slugify(text)}-${n}`;
      ids.add(id);
      section = { id, title: text, items: [] };
      sections.push(section);
      group = null;
      part = null;
      continue;
    }
    if (block.type === "heading") {
      const next: Part = { kind: "part", title: text, items: [] };
      part = null;
      target().push(next);
      part = next;
      continue;
    }
    if (block.type === "paragraph") {
      const dropdown = text.match(/^Dropdown:\s*(.+)$/i);
      const cta = text.match(/^CTA:\s*(.+)$/i);
      if (dropdown) {
        part = null;
        group = null;
        const next: Group = { kind: "group", title: dropdown[1].trim(), items: [] };
        target().push(next);
        group = next;
        continue;
      }
      if (cta) {
        part = null;
        group = null;
        push({ kind: "cta", label: cta[1].trim() });
        continue;
      }
      if (/^Cards:$/i.test(text)) {
        cardsNext = true;
        continue;
      }
      const fact = asFact(block);
      if (fact) push({ kind: "facts", items: [fact] });
      else if (isWholeBold(block)) push({ kind: "emphasis", content: rich(inlineOf(block)) });
      else push({ kind: "text", content: rich(inlineOf(block)) });
      continue;
    }
    if (block.type === "table" || (block.type === "tag" && block.tag === "table")) {
      const rows = (type: string) => [...block.walk()].filter((n) => n.type === type);
      const cells = (row: Node) => row.children.filter((c) => c.type === "th" || c.type === "td").map((c) => rich(new Markdoc.Ast.Node("inline", {}, c.children)));
      const [headRow, ...bodyRows] = rows("tr");
      if (headRow) push({ kind: "table", head: cells(headRow).map((c) => c.text), rows: bodyRows.map(cells) });
      continue;
    }
    if (block.type === "list") {
      const items = block.children;
      const facts = items.map(asFact);
      const links = items.map(asLink);
      if (cardsNext && facts.every(Boolean)) push({ kind: "cards", items: facts as Fact[] });
      else if (links.every(Boolean)) push({ kind: "links", items: links as Array<{ label: string; href: string }> });
      else if (facts.every(Boolean)) push({ kind: "facts", items: facts as Fact[] });
      else push({ kind: "list", items: items.map((item) => rich(inlineOf(item))) });
      cardsNext = false;
    }
  }
  return sections.filter((s) => s.items.length);
}
