import { PortableText as PortableTextComponent } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/types";
import { articleHref } from "@/lib/article-links";
import Image from "next/image";
import { urlFor } from "@/lib/image";

function components(published: ReadonlySet<string>) {
  return {
    block: {
      h2: ({ children }: { children?: React.ReactNode }) => <h2>{children}</h2>,
      h3: ({ children }: { children?: React.ReactNode }) => <h3>{children}</h3>,
      blockquote: ({ children }: { children?: React.ReactNode }) => (
        <blockquote>{children}</blockquote>
      ),
    },
    marks: {
      link: ({ children, value }: { children?: React.ReactNode; value?: { href?: string } }) => {
        const href = articleHref(value?.href, published);
        if (!href) return <>{children}</>;
        return (
          <a
            href={href}
            target={/^https?:/.test(href) ? "_blank" : undefined}
            rel="noopener noreferrer"
          >
            {children}
          </a>
        );
      },
    },
    types: {
      image: ({ value }: { value?: { asset?: { _ref?: string }; alt?: string } }) => {
        if (!value?.asset?._ref) return null;
        return (
          <figure>
            <Image
              unoptimized
              src={urlFor(value).width(800).fit("max").auto("format").url()}
              alt={value.alt ?? ""}
              width={800}
              height={450}
              className="rounded-xl"
            />
            {value.alt && <figcaption>{value.alt}</figcaption>}
          </figure>
        );
      },
    },
  };
}

export default function PortableText({
  body,
  published,
}: {
  body: PortableTextBlock[];
  published: ReadonlySet<string>;
}) {
  return <PortableTextComponent value={body} components={components(published)} />;
}
