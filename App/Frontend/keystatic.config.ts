import { config, collection, fields, singleton } from "@keystatic/core";

export const blogTags = ["Admissions", "Destinations", "Exams", "Funding", "Life abroad", "Scholarships", "Visa"] as const;

export default config({
  storage: { kind: "local" },
  ui: { brand: { name: "One Window editor" } },
  singletons: {
    home: singleton({
      label: "Homepage",
      path: "content/site/home",
      format: { data: "yaml" },
      schema: {
        proof: fields.array(
          fields.object({
            value: fields.text({ label: "Number", validation: { isRequired: true } }),
            label: fields.text({ label: "What it counts", validation: { isRequired: true } }),
          }),
          { label: "Proof numbers", itemLabel: (item) => `${item.fields.value.value} ${item.fields.label.value}` },
        ),
        universities: fields.array(
          fields.object({
            name: fields.text({ label: "University", validation: { isRequired: true } }),
            logo: fields.text({ label: "Logo image path", description: "For example /university-logos/ucla.png" }),
          }),
          { label: "Our students admitted to", itemLabel: (item) => item.fields.name.value },
        ),
        team: fields.array(
          fields.object({
            name: fields.text({ label: "Name", validation: { isRequired: true } }),
            role: fields.text({ label: "Role" }),
            note: fields.text({ label: "One-line note", multiline: true }),
            image: fields.text({ label: "Photo path", description: "For example /Leadership/Laxmi.avif" }),
            position: fields.text({ label: "Photo focus", description: "Which part of the photo stays in view, e.g. center 30%", defaultValue: "center 30%" }),
          }),
          { label: "Study abroad team", itemLabel: (item) => item.fields.name.value },
        ),
        services: fields.array(
          fields.object({
            title: fields.text({ label: "Service", validation: { isRequired: true } }),
            text: fields.text({ label: "Description", multiline: true }),
          }),
          { label: "Services", itemLabel: (item) => item.fields.title.value },
        ),
        steps: fields.array(
          fields.object({
            title: fields.text({ label: "Step", validation: { isRequired: true } }),
            text: fields.text({ label: "Description", multiline: true }),
          }),
          { label: "Process steps (numbered in this order)", itemLabel: (item) => item.fields.title.value },
        ),
      },
    }),
  },
  collections: {
    videoStories: collection({
      label: "Video stories",
      slugField: "name",
      path: "content/video-stories/*",
      format: { data: "yaml" },
      columns: ["name", "outcome"],
      schema: {
        name: fields.slug({ name: { label: "Student or parent name", validation: { isRequired: true } } }),
        position: fields.integer({ label: "Position", description: "Lower numbers show first.", defaultValue: 100, validation: { isRequired: true } }),
        outcome: fields.text({ label: "Outcome", description: "For example: Boston University · MS Computer Science", validation: { isRequired: true } }),
        summary: fields.text({ label: "Summary", multiline: true, validation: { isRequired: true } }),
        trustLine: fields.text({ label: "Short line under the video" }),
        video: fields.url({ label: "YouTube link", validation: { isRequired: true } }),
      },
    }),
    universities: collection({
      label: "Universities (map & logos)",
      slugField: "name",
      path: "content/universities/*",
      format: { data: "yaml" },
      columns: ["name", "country", "qsRank", "featured"],
      schema: {
        name: fields.slug({ name: { label: "University", validation: { isRequired: true } } }),
        country: fields.select({
          label: "Country page",
          options: ["usa", "uk", "canada", "australia", "new-zealand", "ireland", "germany", "france", "netherlands", "italy", "spain", "switzerland", "sweden", "denmark", "luxembourg", "malta", "singapore", "hong-kong", "dubai"].map((value) => ({ label: value, value })),
          defaultValue: "usa",
        }),
        lat: fields.number({ label: "Latitude", description: "Campus location. Added automatically from Wikidata; change only to fix a wrong pin.", validation: { isRequired: true } }),
        lng: fields.number({ label: "Longitude", validation: { isRequired: true } }),
        wikidata: fields.text({ label: "Wikidata ID", description: "Where the location came from, e.g. Q131262." }),
        qsRank: fields.integer({ label: "QS rank (for ordering only, not shown)" }),
        featured: fields.checkbox({ label: "Show in the homepage logo scroller", defaultValue: false }),
        logo: fields.text({ label: "Logo file", description: "Path in /public, e.g. /university-logos/ucla.png. Empty shows a name tile." }),
        logoOriginal: fields.text({ label: "Original logo file", description: "The untrimmed download; the site shows the trimmed copy above." }),
        logoSource: fields.url({ label: "Where the logo came from" }),
        brandPage: fields.url({ label: "University's official brand / logo page" }),
      },
    }),
    countries: collection({
      label: "Country guides",
      slugField: "name",
      path: "content/countries/*",
      format: { contentField: "body" },
      entryLayout: "content",
      columns: ["name"],
      schema: {
        name: fields.slug({
          name: { label: "Country", validation: { isRequired: true } },
          slug: { label: "Web address", description: "The page lives at /countries/<this>. Do not change it after launch." },
        }),
        heroTitle: fields.text({ label: "Hero headline", validation: { isRequired: true } }),
        heroDescription: fields.text({ label: "Hero introduction", multiline: true }),
        heroCta: fields.text({ label: "Hero button text", description: "Leave empty for “Plan my <country> study journey”." }),
        image: fields.text({ label: "Hero artwork path", description: "For example /monuments-premium/monument-italy.png" }),
        body: fields.markdoc({
          label: "Guide",
          description:
            "Heading 2 = a main section in the section bar. Heading 3 = a part of it. A line starting “Dropdown: Title” folds the next Heading-3 parts into one expandable group. “CTA: Button text” adds a button to the enquiry form. Bold “Label:” at the start of a line shows as a fact.",
          options: {
            heading: [2, 3],
            bold: true,
            italic: true,
            link: true,
            unorderedList: true,
            orderedList: true,
            image: false,
            blockquote: false,
            code: false,
            codeBlock: false,
            table: true,
            divider: false,
            strikethrough: false,
          },
        }),
      },
    }),
    blog: collection({
      label: "Blog articles",
      slugField: "title",
      path: "content/blog/*",
      format: { contentField: "body" },
      entryLayout: "content",
      columns: ["title", "tag"],
      schema: {
        title: fields.slug({
          name: { label: "Title", validation: { isRequired: true, length: { max: 140 } } },
          slug: { label: "Web address", description: "Changing this breaks existing links to the article." },
        }),
        tag: fields.select({
          label: "Topic",
          options: blogTags.map((tag) => ({ label: tag, value: tag })),
          defaultValue: "Admissions",
        }),
        published: fields.text({ label: "Byline", defaultValue: "One Window guide" }),
        sortDate: fields.date({
          label: "Sort date",
          description: "Newest date shows first on the blog page.",
          defaultValue: { kind: "today" },
          validation: { isRequired: true },
        }),
        sourceUrl: fields.url({ label: "Original source (optional)" }),
        imageUrl: fields.text({
          label: "Cover image",
          description: "Upload in the image field below, or paste an existing image path such as /images/blog/name.jpg.",
        }),
        image: fields.image({ label: "Upload a new cover image", directory: "public/images/blog", publicPath: "/images/blog/" }),
        intro: fields.text({ label: "Introduction", multiline: true, validation: { isRequired: true, length: { min: 1 } } }),
        body: fields.markdoc({
          label: "Article",
          options: {
            heading: [2, 3],
            bold: true,
            italic: true,
            link: true,
            unorderedList: true,
            orderedList: true,
            image: { directory: "public/images/blog", publicPath: "/images/blog/" },
            blockquote: false,
            code: false,
            codeBlock: false,
            table: false,
            divider: false,
            strikethrough: false,
          },
        }),
      },
    }),
  },
});
