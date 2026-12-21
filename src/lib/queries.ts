import { groq } from "next-sanity";

// The Studio can contain incomplete records. Use the same publication rule for
// listings, static paths, direct visits, related posts and the sitemap.
const published = groq`_type == "post" && defined(slug.current) && slug.current != "" &&
  defined(title) && title != "" && count(body) > 0`;
const summary = groq`
  title, "slug": slug.current, description, publishedAt, _updatedAt,
  author, authorRole, category, readTime, tags, mainImage, homeRank`;

export const allPostsQuery = groq`*[${published}] | order(publishedAt desc, _id asc) {
  ${summary}
}`;

export const postBySlugQuery = groq`*[${published} && slug.current == $slug][0] {
  ${summary}, body, seo, "related": relatedPosts[]->slug.current
}`;

export const previousSlugQuery = groq`*[${published} && $slug in previousSlugs][0...2].slug.current`;
