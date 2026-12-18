import type { PortableTextProps } from "@portabletext/react";

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export type ArticleBody = PortableTextProps["value"];

export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt?: string;
  featured?: boolean;
  coverImage: string;
  coverAlt: string;
  relatedServiceSlug: string;
  author: {
    name: string;
    credentials: string;
    avatar: string;
  };
  keyTakeaways: string[];
  sections?: ArticleSection[];
  body?: ArticleBody;
}

export function formatArticleDate(isoDate?: string): string | null {
  if (!isoDate) return null;
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return null;

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(parsed);
}
