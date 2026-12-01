// How a country guide file is understood: sections, parts, dropdown groups, facts, buttons and links.
import { test } from "node:test";
import assert from "node:assert/strict";
import Markdoc from "@markdoc/markdoc";
import { parseGuide } from "../App/Frontend/app/lib/content/country-guide.ts";

const guide = (source) => parseGuide(Markdoc.parse(source));
const kinds = (items) => items.map((item) => item.kind);

test("each Heading 2 starts a section with a stable id", () => {
  const sections = guide("## Why Study in Germany?\n\nIntro.\n\n## Cost of Studying\n\nText.");
  assert.deepEqual(sections.map((s) => [s.id, s.title]), [["why-study-in-germany", "Why Study in Germany?"], ["cost-of-studying", "Cost of Studying"]]);
});

test("Heading 3 parts keep their own paragraphs attached", () => {
  const [section] = guide("## Why\n\n### Research\n\nLabs.\n\n### Careers\n\nJobs.");
  assert.deepEqual(kinds(section.items), ["part", "part"]);
  assert.equal(section.items[0].title, "Research");
  assert.equal(section.items[0].items[0].content.text, "Labs.");
});

test("Dropdown folds the following parts into one group, ending at a CTA", () => {
  const [section] = guide("## Eligibility\n\nDropdown: Undergraduate\n\n### Grades\n\nA.\n\n### English\n\nB.\n\nCTA: Check my fit");
  assert.deepEqual(kinds(section.items), ["group", "cta"]);
  assert.equal(section.items[0].title, "Undergraduate");
  assert.deepEqual(section.items[0].items.map((p) => p.title), ["Grades", "English"]);
  assert.equal(section.items[1].label, "Check my fit");
});

test("bold labels become facts, and neighbouring facts are grouped", () => {
  const [section] = guide("## Cost\n\n**Tuition:** €3,000 a year\n\n**Living:** €1,150 a month\n\nAfter.");
  assert.deepEqual(kinds(section.items), ["facts", "text"]);
  assert.deepEqual(section.items[0].items.map((f) => [f.label, f.value.text]), [["Tuition", "€3,000 a year"], ["Living", "€1,150 a month"]]);
});

test("a list of links becomes reference links; a list of labelled items becomes facts", () => {
  const [section] = guide("## References\n\n- [DAAD](https://www.daad.de/)\n- [uni-assist](https://www.uni-assist.de/)\n\nUniversities:\n\n- **NUS:** Research university\n- **NTU:** Engineering");
  assert.deepEqual(kinds(section.items), ["links", "text", "facts"]);
  assert.deepEqual(section.items[0].items, [{ label: "DAAD", href: "https://www.daad.de/" }, { label: "uni-assist", href: "https://www.uni-assist.de/" }]);
});

test("a whole bold paragraph is kept as an emphasised note", () => {
  const [section] = guide("## Careers\n\n**Graduates can stay up to 18 months.**");
  assert.deepEqual(kinds(section.items), ["emphasis"]);
});

test("Cards: turns the next labelled list into destination cards", () => {
  const [section] = guide("## Destinations\n\nCards:\n\n- **Germany:** Engineering\n- **France:** Business");
  assert.deepEqual(kinds(section.items), ["cards"]);
  assert.equal(section.items[0].items[1].label, "France");
});

test("a table keeps its header row and every cell", () => {
  const [section] = guide("## Cost\n\n{% table %}\n* University\n* Tuition\n---\n* Middlesex\n* AED 64,557\n{% /table %}");
  assert.deepEqual(kinds(section.items), ["table"]);
  assert.deepEqual(section.items[0].head, ["University", "Tuition"]);
  assert.deepEqual(section.items[0].rows.map((row) => row.map((cell) => cell.text)), [["Middlesex", "AED 64,557"]]);
});

test("a dropdown also holds lists and facts written directly under it", () => {
  const [section] = guide("## Eligibility\n\nDropdown: Undergraduate\n\n- School leaving certificate\n- English test\n\n**Grades:** Strong results\n\n## Next");
  assert.deepEqual(kinds(section.items), ["group"]);
  assert.deepEqual(kinds(section.items[0].items), ["list", "facts"]);
});

test("a bold label with nothing after it is not a fact", () => {
  const [section] = guide("## Next\n\n**What you can expect:**\n\n- Shortlisting");
  assert.notEqual(section.items[0].kind, "facts");
});
