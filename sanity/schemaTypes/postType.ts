import { defineArrayMember, defineField, defineType } from "sanity";

const alt = defineField({
  name: "alt",
  type: "string",
  title: "Alternative text",
  description: "Describe the image for readers who cannot see it. Leave empty for decoration.",
});

export const postType = defineType({
  name: "post",
  title: "Blog Post",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      description: "Keep published URLs stable. Add an old slug below before renaming.",
      validation: (rule) =>
        rule
          .required()
          .custom(
            (value) =>
              !value?.current ||
              /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.current) ||
              "Use lowercase words separated by hyphens.",
          ),
    }),
    defineField({
      name: "previousSlugs",
      title: "Previous article slugs",
      type: "array",
      description: "Enter each old slug without /blog/. Published URLs take precedence.",
      of: [
        defineArrayMember({
          type: "string",
          validation: (rule) => rule.required().regex(/^[^/?#]+$/),
        }),
      ],
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().max(200),
    }),
    defineField({
      name: "publishedAt",
      title: "Published At",
      type: "datetime",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "author",
      title: "Author",
      type: "string",
      initialValue: "Tim CleverCV",
    }),
    defineField({
      name: "authorRole",
      title: "Author Role",
      type: "string",
      initialValue: "Clever Labs",
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Tools & Review", value: "Tools & Review" },
          { title: "Tips Karir", value: "Tips Karir" },
          { title: "Fresh Graduate", value: "Fresh Graduate" },
          { title: "AI & Teknologi", value: "AI & Teknologi" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "readTime",
      title: "Read Time",
      type: "string",
      description: 'e.g. "8 menit baca"',
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
    defineField({
      name: "mainImage",
      title: "Main Image",
      type: "image",
      options: { hotspot: true },
      fields: [alt],
    }),
    defineField({
      name: "seo",
      title: "Search and social previews",
      type: "object",
      description: "Leave blank to use the article title, summary and cover.",
      fields: [
        defineField({
          name: "title",
          type: "string",
          validation: (rule) => rule.max(65).warning(),
        }),
        defineField({
          name: "description",
          type: "text",
          rows: 3,
          validation: (rule) => rule.max(160).warning(),
        }),
        defineField({
          name: "image",
          title: "Social preview image",
          type: "image",
          options: { hotspot: true },
          fields: [alt],
        }),
      ],
    }),
    defineField({
      name: "homeRank",
      title: "Homepage guide order",
      type: "number",
      description: "Choose 1, 2 or 3 to feature a guide. Newer posts win ties.",
      validation: (rule) => rule.integer().min(1).max(3),
    }),
    defineField({
      name: "relatedPosts",
      type: "array",
      description: "Pick up to three guides in reading order. Other slots use tags and category.",
      of: [
        defineArrayMember({
          type: "reference",
          to: [{ type: "post" }],
          weak: true,
          options: { disableNew: true },
        }),
      ],
      validation: (rule) => rule.max(3).unique(),
    }),
    defineField({
      name: "body",
      title: "Body",
      validation: (rule) => rule.required().min(1),
      type: "array",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "H2", value: "h2" },
            { title: "H3", value: "h3" },
            { title: "Quote", value: "blockquote" },
          ],
          lists: [
            { title: "Bullet", value: "bullet" },
            { title: "Numbered", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Strong", value: "strong" },
              { title: "Emphasis", value: "em" },
              { title: "Code", value: "code" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [
                  {
                    name: "href",
                    type: "url",
                    validation: (rule) =>
                      rule
                        .required()
                        .uri({ allowRelative: true, scheme: ["http", "https", "mailto"] }),
                    title: "URL",
                  },
                ],
              },
            ],
          },
        },
        {
          type: "image",
          options: { hotspot: true },
          fields: [alt],
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "category",
      media: "mainImage",
    },
  },
});
