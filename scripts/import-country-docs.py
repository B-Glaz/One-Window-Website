"""
One-time import: turns the Word documents in docs/content docs/Countries into
editable country guides at App/Frontend/content/countries/<slug>.mdoc.

Conventions written into each file (also understood by the editor and the website):
  ## Heading            a main section (gets a place in the section bar)
  ### Heading           a part of that section
  Dropdown: Label       the ### parts that follow are folded into one "Label" disclosure
  CTA: Button text      a call-to-action button to the enquiry form
  **Label:** value      a fact (label and value shown side by side)
  - item                a list

Usage: python scripts/import-country-docs.py [--force]
"""
import html, json, os, re, sys, zipfile

SRC = "docs/content docs/Countries"
OUT = "App/Frontend/content/countries"
FILES = {
    "DENMARK.docx": "denmark", "Dubai.docx": "dubai", "France.docx": "france", "Germany.docx": "germany",
    "Ireland.docx": "ireland", "ITALY.docx": "italy", "LUXEMBOURG.docx": "luxembourg", "Netherlands.docx": "netherlands",
    "SINGAPORE.docx": "singapore", "STUDY IN EUROPE.docx": "europe", "STUDY IN SPAIN.docx": "spain",
    "SWITZERLAND.docx": "switzerland", "UK.docx": "uk",
}

MAJOR = re.compile(
    r"^(why (study|choose)|types of (universities|institutions|higher)|universities to explore|"
    r"explore (european )?study destinations|explore .*destinations$|popular (fields|courses|programmes)|"
    r"eligibility( (&|and) application process)?$|application process|cost of|tuition (fees|&|and)|living costs?|"
    r"scholarships?( (&|and) funding)?$|(student )?visas?|intakes?( (&|and) deadlines)?$|student life|life in |"
    r"career opportunities|post.?study|frequently asked|faqs?$|your next step|official (references|sources)|useful resources)",
    re.I,
)

# Notes the document writer left for the web team, not for students.
EDITOR_NOTES = re.compile(r"^(these can appear as|official hyperlinks for the main page|explore more$|\[(hyperlink|link|image|button|note)\b)", re.I)


def paragraphs(path):
    z = zipfile.ZipFile(path)
    rels = z.read("word/_rels/document.xml.rels").decode("utf8")
    links = {m.group(1): m.group(2) for m in re.finditer(r'Id="([^"]+)"[^>]*Target="(https?://[^"]+)"', rels)}
    links.update({m.group(2): m.group(1) for m in re.finditer(r'Target="(https?://[^"]+)"[^>]*Id="([^"]+)"', rels)})
    xml = z.read("word/document.xml").decode("utf8")

    def para(p):
        plain, md = [], []
        # Walk the paragraph in order: hyperlinks become [text](url), other runs stay text.
        for part in re.split(r"(<w:hyperlink.*?</w:hyperlink>)", p, flags=re.S):
            text = html.unescape("".join(re.findall(r"<w:t[^>]*>(.*?)</w:t>", part, re.S)))
            if not text:
                continue
            plain.append(text)
            rid = re.search(r'r:id="([^"]+)"', part) if part.startswith("<w:hyperlink") else None
            url = links.get(rid.group(1)) if rid else None
            md.append(f"[{esc(text.strip())}]({url})" if url else esc(text))
        text = re.sub(r"\s+", " ", "".join(plain)).strip()
        if not text:
            return None
        return {"text": text, "md": re.sub(r"\s+", " ", "".join(md)).strip(), "linked": any(m.startswith("[") for m in md),
                "li": "<w:numPr>" in p, "bold": bool(re.search(r"<w:b/>|<w:b w:val=\"(1|true)\"", p))}

    # Tables and paragraphs in document order; a table is read whole (its cells are not loose paragraphs).
    for block in re.findall(r"<w:tbl>.*?</w:tbl>|<w:p[ >].*?</w:p>", xml, re.S):
        if block.startswith("<w:tbl>"):
            rows = []
            for row in re.findall(r"<w:tr[ >].*?</w:tr>", block, re.S):
                cells = []
                for cell in re.findall(r"<w:tc>.*?</w:tc>", row, re.S):
                    parts = [para(p) for p in re.findall(r"<w:p[ >].*?</w:p>", cell, re.S)]
                    cells.append(" ".join(x["md"] for x in parts if x))
                if any(cells):
                    rows.append(cells)
            if rows:
                yield {"table": rows, "text": "", "bold": False, "li": False}
            continue
        item = para(block)
        if item:
            yield item


def esc(text):
    text = re.sub(r"([\\*_`\[\]<>{}|~])", r"\\\1", text)
    text = re.sub(r"^(#+|[-+])(?=\s|$)", r"\\\1", text)
    return re.sub(r"^(\d+)([.)])", r"\1\\\2", text)


def fact(text):
    label, value = text.split(":", 1)
    return f"**{esc(label.strip())}:** {esc(value.strip())}"


def is_fact(text):
    head, _, value = text.partition(":")
    return bool(value.strip()) and 0 < len(head) <= 70 and not head.lower().startswith(("cta", "http"))


def table(rows):
    """A Markdoc table: first row is the header."""
    width = max(len(r) for r in rows)
    lines = ["{% table %}"]
    for index, row in enumerate(rows):
        lines.extend(f"* {cell or ' '}" for cell in row + [""] * (width - len(row)))
        if index < len(rows) - 1:
            lines.append("---")
    lines.append("{% /table %}")
    return "\n".join(lines)


def convert(path, slug):
    out, hero, cards = [], {}, None
    items = list(paragraphs(path))
    i = 0
    # Optional document title block: ALL-CAPS title, tagline, description paragraphs, CTA.
    if items and items[0]["text"].upper() == items[0]["text"] and len(items[0]["text"]) > 12:
        i = 1
        if i < len(items) and items[i]["bold"]:
            hero["title"] = items[i]["text"]; i += 1
        desc = []
        while i < len(items) and not items[i]["bold"]:
            desc.append(items[i]["text"]); i += 1
        if desc:
            hero["description"] = " ".join(desc)
        if i < len(items) and items[i]["text"].lower().startswith("cta:"):
            hero["cta"] = items[i]["text"].split(":", 1)[1].strip(); i += 1
    for p in items[i:]:
        if "table" in p:
            rows = p["table"]
            if cards is not None:
                # Destination cards arrive as a two-column table: first row is the header.
                out.extend(f"- **{r[0]}:** {r[1]}" for r in rows[1:] if len(r) >= 2)
                cards = None
            else:
                out.append(table(rows))
            continue
        t = p["text"]
        low = t.lower()
        if low in ("country", "explore opportunities in"):
            continue
        if re.match(r"^\[clickable .*cards\]$", low):
            cards = []
            out.append("Cards:")
            continue
        if cards is not None:
            if p["bold"] and not is_fact(t) and len(t) < 30 and not MAJOR.match(t):
                cards.append(t); continue
            if not p["bold"] and cards and len(cards) and not out[-1].startswith("- **" + cards[-1]):
                out.append(f"- **{esc(cards[-1])}:** {esc(t)}"); continue
            cards = None
        m = re.match(r"^\[dropdown:\s*(.+?)\]$", t, re.I)
        if m:
            out.append(f"Dropdown: {esc(m.group(1))}"); continue
        if low.startswith("cta:"):
            out.append(f"CTA: {esc(t.split(':', 1)[1].strip())}"); continue
        if p["li"]:
            out.append(f"- {p['md'] if p['linked'] else fact(t) if p['bold'] and is_fact(t) else esc(t)}"); continue
        if p["bold"] and is_fact(t):
            out.append(fact(t)); continue
        if EDITOR_NOTES.match(t):
            if t.lower().startswith("official hyperlinks"):
                out.append("## Useful resources")
            continue
        if p["bold"] and ((len(t) > 80 and not t.endswith("?")) or t.endswith(".")):
            out.append(f"**{esc(t)}**"); continue
        if p["bold"]:
            heading = t.rstrip(":")
            out.append(("## " if MAJOR.match(heading) else "### ") + esc(heading)); continue
        out.append(p["md"] if p["linked"] else esc(t))
    # Join: list items stay together, everything else separated by a blank line.
    body = []
    for line in out:
        if body and line.startswith("- ") and body[-1].startswith("- "):
            body[-1] += "\n" + line
        else:
            body.append(line)
    return hero, "\n\n".join(body) + "\n"


# Heroes for countries whose profile file has none (UK uses its approved landing-page hero).
HERO_OVERRIDES = {
    "uk": {
        "name": "UK",
        "title": "Turn your UK ambition into a clear application plan.",
        "description": "Build a focused university shortlist, understand the real cost of study and move from course research to CAS and visa preparation with a plan built around your goals.",
        "cta": "Plan my UK applications",
        "artwork": "/monuments-premium/monument-uk.png",
    },
}


def existing_hero(slug):
    if slug in HERO_OVERRIDES:
        return HERO_OVERRIDES[slug]
    """The already-approved hero text and artwork from App/Frontend/app/countries-content/<slug>.ts."""
    path = f"App/Frontend/app/countries-content/{slug}.ts"
    if not os.path.exists(path):
        return {}
    src = open(path, encoding="utf8").read()
    found = {}
    m = re.search(r'name:\s*"([^"]+)"', src)
    if m:
        found["name"] = m.group(1).title() if m.group(1).isupper() else m.group(1)
    hero = re.search(r"hero:\s*\{(.*?)\}", src, re.S)
    if hero:
        for key in ("title", "description", "artwork"):
            m = re.search(key + r':\s*"((?:[^"\\]|\\.)*)"', hero.group(1))
            if m:
                found[key] = m.group(1)
    return found


def main():
    force = "--force" in sys.argv
    os.makedirs(OUT, exist_ok=True)
    for name, slug in FILES.items():
        dest = os.path.join(OUT, f"{slug}.mdoc")
        if os.path.exists(dest) and not force:
            print("skip (exists)", dest); continue
        hero, body = convert(os.path.join(SRC, name), slug)
        profile = existing_hero(slug)
        front = ["---", f"name: {json.dumps(profile.get('name') or slug.title(), ensure_ascii=False)}"]
        for key in ("title", "description", "cta"):
            value = hero.get(key) or profile.get(key)
            if value:
                front.append(f"hero{key.capitalize()}: {json.dumps(value, ensure_ascii=False)}")
        artwork = profile.get("artwork")
        if not artwork or not os.path.exists("App/Frontend/public" + artwork):
            fallback = f"/monuments/monument-{slug}.svg"  # the profile pointed at a file that does not exist
            artwork = fallback if os.path.exists("App/Frontend/public" + fallback) else None
        if artwork:
            front.append(f"image: {json.dumps(artwork)}")
        front.append("---")
        body = re.sub(r"[?&]utm_source=[^)\s&]+", "", body)  # drop tracking tags from links
        open(dest, "w", encoding="utf8").write("\n".join(front) + "\n\n" + body)
        print("wrote", dest, body.count("\n## "), "sections")


main()
