# Editing the One Window website (no coding needed)

You can change blog articles, video stories and homepage text yourself, in a simple editor that looks like a document app.

## 1. Open the editor

1. Open the project folder in a terminal (ask a developer once to set this up for you).
2. Type `npm run admin` and press Enter.
3. Wait until you see **Editor: http://localhost:3100/keystatic**.
4. Open that address in your browser.

Leave the terminal window open while you edit. Close it when you finish.

## 2. What you can edit

| In the editor | Where it shows on the site |
| --- | --- |
| **Blog articles** | /blog and every article page, plus the 3 newest on the homepage |
| **Video stories** | The student video section on the homepage |
| **Homepage** | Proof numbers, "Our students admitted to", the team cards, services and the 6 process steps |

## 3. Write a new blog article

1. Click **Blog articles**, then **Add** (top right).
2. Fill in **Title** and **Introduction**. These are required.
3. Pick a **Topic** (Admissions, Destinations, Exams, and so on).
4. **Sort date**: today is filled in for you. The newest date shows first on the blog.
5. **Cover image**: upload one in *Upload a new cover image*. Use a wide photo (about 1600×900).
6. Write the article in the big text area on the left:
   - Use **Heading 2** for each main section and **Heading 3** for smaller parts.
   - Bold, italic, links, bullet lists and numbered lists work like in Word or Google Docs.
7. Click **Save** (or press Ctrl+S).

The article appears on the site within a few seconds on the local preview.

**Good to know**
- *Web address* is made from the title. Don't change it after an article is published: old links would stop working.
- To hide an article, ask a developer. Deleting it in the editor removes it permanently.

## 4. Add a video story

1. Click **Video stories**, then **Add**.
2. Fill in the name, the outcome (for example *Boston University · MS Computer Science*), a short summary and the **YouTube link**.
3. **Position** decides the order: lower numbers show first. Existing stories use 10, 20, 30… so you can slot a new one in between (for example 15).
4. Save.

## 5. Change homepage text

Click **Homepage**. Each list (proof numbers, universities, team, services, steps) can be edited, reordered by dragging, added to or removed. Save when done.

Numbers and claims on the homepage must be verified before you publish them.

## 6. Edit a country page

Click **Country guides** and open a country. The top fields are the big headline band (headline, introduction, button text, artwork). The big text area is the guide itself. Write it like a Word document, using these few rules:

| You write | The page shows |
| --- | --- |
| **Heading 2** | A main section, with its own place in the "Go to section" bar |
| **Heading 3** | A card inside that section (or a step, if it starts with 1., 2., 3. …) |
| A line `Dropdown: Undergraduate eligibility` | The Heading 3 cards after it fold into one expandable bar with that title |
| A line `CTA: Find universities that match my profile` | A button that takes visitors to the enquiry form |
| Bold label with a colon, e.g. **Tuition:** €3,000 a year | A neat label–value row |
| A bullet list of short items | Chips (for fields, cities, courses) |
| A bullet list of links | "Official and supporting sources" buttons |
| A section called "Frequently asked questions" with Heading 3 questions | An FAQ list that opens on click |
| A section called "Your next step" | The closing band next to the enquiry form |

## 7. Publish your changes

Saving changes the files in the project. To put them on the live website:

1. Tell your developer what you changed, or
2. If you have been shown how: commit and push the changes; the website rebuilds automatically.

## 8. If something looks wrong

- **The editor shows "Empty collection"**: the editor was started from the wrong folder. Close the terminal and run `npm run admin` again from the project folder.
- **A change does not show on the site**: refresh the page. If it still doesn't show, run `npm run content` in the terminal.
- **You made a mistake**: every saved change can be undone by a developer using the project history.

## For developers

- Content lives in `App/Frontend/content/` (Markdoc and YAML). Fields are defined once in `App/Frontend/keystatic.config.ts`.
- `scripts/build-content.mjs` turns content into `app/lib/content/generated/*.json` (git-ignored). It runs before `dev`, `build` and `test`, and in watch mode inside `npm run admin`.
- Pages never read the file system directly: the vinext dev server renders inside workerd, which has none.
- Country landing pages: `app/countries-content/<country>-landing.ts` with one shared template, `app/landingpage/country-landing.tsx`.
