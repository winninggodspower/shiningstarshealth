import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { SanityImageSource } from "@sanity/image-url";
import Image from "next/image";
import Link from "next/link";
import type { ArticleBody } from "@/features/blog/types/article";
import { isSanityConfigured } from "@/sanity/env";
import { urlFor } from "@/sanity/image";

interface PortableImageValue {
  _type: "image";
  alt?: string;
  caption?: string;
  asset?: {
    _id?: string;
    url?: string;
    metadata?: {
      dimensions?: {
        width?: number;
        height?: number;
      };
    };
  };
}

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="text-base leading-[1.8] text-ink-muted sm:text-[17px]">
        {children}
      </p>
    ),
    h2: ({ children }) => (
      <h2 className="mt-10 font-display text-2xl font-normal leading-snug text-ink first:mt-0">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-8 font-display text-xl font-normal leading-snug text-ink">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="mt-6 font-display text-lg font-medium leading-snug text-ink">
        {children}
      </h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-6 rounded-r-xl border-l-4 border-brand-primary bg-brand-cyan-soft/45 px-5 py-4 text-base italic leading-[1.75] text-ink">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="my-4 list-disc space-y-2.5 pl-6 text-base leading-[1.75] text-ink-muted sm:text-[17px]">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="my-4 list-decimal space-y-2.5 pl-6 text-base leading-[1.75] text-ink-muted sm:text-[17px]">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li className="pl-1">{children}</li>,
    number: ({ children }) => <li className="pl-1">{children}</li>,
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-ink">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ children, value }) => {
      const href = typeof value?.href === "string" ? value.href : "";
      if (!href) return <>{children}</>;

      const isExternal = /^https?:\/\//i.test(href);
      if (isExternal) {
        return (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-brand-primary underline decoration-brand-primary/40 underline-offset-4 transition-colors hover:text-brand-primary-hover hover:decoration-brand-primary"
          >
            {children}
          </a>
        );
      }

      return (
        <Link
          href={href}
          className="font-medium text-brand-primary underline decoration-brand-primary/40 underline-offset-4 transition-colors hover:text-brand-primary-hover hover:decoration-brand-primary"
        >
          {children}
        </Link>
      );
    },
  },
  types: {
    image: ({ value }: { value: PortableImageValue }) => {
      if (!value?.asset) return null;

      const src = isSanityConfigured
        ? urlFor(value as SanityImageSource)
            .width(1200)
            .auto("format")
            .url()
        : value.asset.url || "";

      if (!src) return null;

      const width = value.asset.metadata?.dimensions?.width || 1200;
      const height = value.asset.metadata?.dimensions?.height || 675;

      return (
        <figure className="my-8 overflow-hidden rounded-2xl border border-border/80 bg-surface-subtle">
          <Image
            src={src}
            alt={value.alt || value.caption || "Article illustration"}
            width={width}
            height={height}
            sizes="(max-width: 768px) 100vw, 768px"
            className="h-auto w-full object-cover"
          />
          {value.caption && (
            <figcaption className="border-t border-border/60 bg-surface-subtle px-4 py-2.5 text-center text-xs text-ink-subtle">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
  },
};

interface PortableTextBodyProps {
  value: ArticleBody;
}

export function PortableTextBody({ value }: PortableTextBodyProps) {
  return (
    <div className="space-y-4">
      <PortableText value={value} components={components} />
    </div>
  );
}
