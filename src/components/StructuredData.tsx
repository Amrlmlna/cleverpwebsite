import type { Article } from "@/lib/articles";
import { absolute, articlePath, pages, type Page } from "@/lib/seo";
import { siteConfig as site } from "@/lib/site-config";

const publisher = { "@id": absolute("/#publisher") };
const website = { "@id": absolute("/#website") };
const app = { "@id": absolute("/#app") };

type Props =
  | { page: "home" | "support"; questions: string[][] }
  | { page: "privacy" | "terms" }
  | { page: "blog"; articles: Article[] }
  | { page: "article"; article: Article; cover: string };

function breadcrumbs(page: Pick<Page, "label" | "path">, article: boolean) {
  const trail = article ? [pages.home, pages.blog, page] : [pages.home, page];
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map(({ label, path }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: label,
      item: absolute(path),
    })),
  };
}

export default function StructuredData(props: Props) {
  const page =
    props.page === "article"
      ? {
          path: articlePath(props.article.slug),
          label: props.article.title,
          title: props.article.title,
          description: props.article.description,
        }
      : pages[props.page];
  const url = absolute(page.path);
  const entities: object[] = [
    {
      ...publisher,
      "@type": "Organization",
      name: site.publisher,
      url: absolute("/"),
      logo: absolute("/icon.png"),
    },
    {
      ...website,
      "@type": "WebSite",
      name: site.name,
      url: absolute("/"),
      inLanguage: "id",
      publisher,
    },
  ];
  const webPage = {
    "@id": url,
    url,
    name: page.title,
    description: page.description,
    inLanguage: props.page === "privacy" || props.page === "terms" ? ["id", "en"] : "id",
    isPartOf: website,
    publisher,
    breadcrumb: props.page === "home" ? undefined : breadcrumbs(page, props.page === "article"),
  };
  if (props.page === "home") {
    entities.push({
      ...app,
      "@type": "SoftwareApplication",
      name: site.name,
      description: site.description,
      operatingSystem: "Android",
      applicationCategory: "BusinessApplication",
      downloadUrl: site.links.playStore,
      url,
      publisher,
    });
  }
  if ("questions" in props) {
    entities.push({
      ...webPage,
      "@type": "FAQPage",
      about: props.page === "home" ? app : undefined,
      mainEntity: props.questions.map(([name, text]) => ({
        "@type": "Question",
        name,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    });
  } else if (props.page === "blog") {
    entities.push({
      ...webPage,
      "@type": "CollectionPage",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: props.articles.map(({ slug, title }, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: title,
          url: absolute(articlePath(slug)),
        })),
      },
    });
  } else if (props.page === "article") {
    const { article, cover } = props;
    entities.push(
      { ...webPage, "@type": "WebPage" },
      {
        "@id": url + "#post",
        "@type": "BlogPosting",
        headline: article.title,
        description: article.description,
        image: cover || undefined,
        inLanguage: "id",
        articleSection: article.category,
        datePublished: article.dateISO || undefined,
        dateModified: article.updatedAt || article.dateISO || undefined,
        author: {
          "@type": article.author === "Tim CleverCV" ? "Organization" : "Person",
          name: article.author,
        },
        publisher,
        mainEntityOfPage: { "@id": url },
      },
    );
  } else {
    entities.push({ ...webPage, "@type": "WebPage" });
  }
  const graph = { "@context": "https://schema.org", "@graph": entities };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
