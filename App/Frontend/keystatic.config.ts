import { config, collection, fields } from "@keystatic/core";

export const blogTags = ["Admissions", "Destinations", "Exams", "Funding", "Life abroad", "Scholarships", "Visa"] as const;

export default config({
  storage: { kind: "local" },
  ui: { brand: { name: "One Window editor" } },
  collections: {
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
