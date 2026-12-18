import { defineQuery } from "next-sanity";
import type { SanityImageSource } from "@sanity/image-url";
import { BLOG_ARTICLES } from "@/features/blog/data/articles";
import type { ArticleBody, BlogArticle } from "@/features/blog/types/article";
import { sanityClient } from "@/sanity/client";
import { isSanityConfigured } from "@/sanity/env";
import { urlFor } from "@/sanity/image";

export const BLOG_CACHE_TAG = "blog";
const BLOG_REVALIDATE_SECONDS =
  process.env.NODE_ENV === "development" ? 0 : 60;

const DEFAULT_COVER_IMAGE = "/images/services/primary-care.jpg";
const DEFAULT_AUTHOR = {
  name: "Dr. Grace Amah",
  credentials: "DNP, PMHNP-BC, FNP",
  avatar: "/images/dr-grace-amah-labcoat.png",
};

const POST_FIELDS = /* groq */ `
  _id,
  "slug": slug.current,
  title,
  excerpt,
  publishedAt,
  featured,
  readTime,
  relatedServiceSlug,
  keyTakeaways,
  "category": category->title,
  author->{
    name,
    credentials,
    avatar
  },
  coverImage,
  body[]{
    ...,
    _type == "image" => {
      ...,
      asset->{
        _id,
        url,
        metadata {
          dimensions
        }
      }
    }
  }
`;

const ALL_POSTS_QUERY = defineQuery(
  `*[_type == "post" && defined(slug.current)] | order(coalesce(featured, false) desc, publishedAt desc, _createdAt desc) { ${POST_FIELDS} }`,
);

const POST_BY_SLUG_QUERY = defineQuery(
  `*[_type == "post" && slug.current == $slug][0] { ${POST_FIELDS} }`,
);

const POST_SLUGS_QUERY = defineQuery(
  `*[_type == "post" && defined(slug.current)] | order(publishedAt desc) { "slug": slug.current, publishedAt }`,
);

type SanityImageWithAlt = SanityImageSource & {
  alt?: string | null;
};

interface SanityPostDocument {
  _id: string;
  slug: string;
  title?: string | null;
  excerpt?: string | null;
  publishedAt?: string | null;
  featured?: boolean | null;
  readTime?: string | null;
  relatedServiceSlug?: string | null;
  keyTakeaways?: string[] | null;
  category?: string | null;
  author?: {
    name?: string | null;
    credentials?: string | null;
    avatar?: SanityImageWithAlt | null;
  } | null;
  coverImage?: SanityImageWithAlt | null;
  body?: ArticleBody | null;
}

interface PortableTextSpanLike {
  _type?: string;
  text?: string;
}

interface PortableTextBlockLike {
  _type?: string;
  children?: PortableTextSpanLike[];
}

function estimateReadTime(body?: ArticleBody | null): string {
  if (!body || !Array.isArray(body)) {
    return "1 min read";
  }

  let wordCount = 0;

  for (const item of body) {
    const block = item as PortableTextBlockLike;
    if (block?._type === "block" && Array.isArray(block.children)) {
      for (const child of block.children) {
        if (typeof child?.text === "string") {
          const words = child.text.trim().split(/\s+/).filter(Boolean);
          wordCount += words.length;
        }
      }
    }
  }

  const minutes = Math.max(1, Math.ceil(wordCount / 200));
  return `${minutes} min read`;
}

function mapSanityPost(doc: SanityPostDocument): BlogArticle {
  const coverImageUrl = doc.coverImage
    ? urlFor(doc.coverImage)
        .width(1400)
        .height(875)
        .fit("crop")
        .auto("format")
        .url()
    : DEFAULT_COVER_IMAGE;

  const authorAvatarUrl = doc.author?.avatar
    ? urlFor(doc.author.avatar)
        .width(160)
        .height(160)
        .fit("crop")
        .auto("format")
        .url()
    : DEFAULT_AUTHOR.avatar;

  const body = doc.body ?? undefined;

  return {
    slug: doc.slug,
    title: doc.title?.trim() || "Untitled Article",
    excerpt: doc.excerpt?.trim() || "",
    category: doc.category?.trim() || "Patient Education",
    readTime: doc.readTime?.trim() || estimateReadTime(body),
    publishedAt: doc.publishedAt ?? undefined,
    featured: Boolean(doc.featured),
    coverImage: coverImageUrl,
    coverAlt: doc.coverImage?.alt?.trim() || doc.title?.trim() || "Article cover image",
    relatedServiceSlug: doc.relatedServiceSlug?.trim() || "",
    author: {
      name: doc.author?.name?.trim() || DEFAULT_AUTHOR.name,
      credentials: doc.author?.credentials?.trim() || DEFAULT_AUTHOR.credentials,
      avatar: authorAvatarUrl,
    },
    keyTakeaways: Array.isArray(doc.keyTakeaways)
      ? doc.keyTakeaways.filter((point) => Boolean(point?.trim()))
      : [],
    body,
  };
}

export async function getAllArticles(): Promise<BlogArticle[]> {
  if (!isSanityConfigured || !sanityClient) {
    return BLOG_ARTICLES;
  }

  const posts = await sanityClient.fetch<SanityPostDocument[]>(
    ALL_POSTS_QUERY,
    {},
    {
      next: {
        revalidate: BLOG_REVALIDATE_SECONDS,
        tags: [BLOG_CACHE_TAG],
      },
    },
  );

  return posts.map(mapSanityPost);
}

export async function getArticleBySlug(
  slug: string,
): Promise<BlogArticle | null> {
  if (!isSanityConfigured || !sanityClient) {
    return BLOG_ARTICLES.find((article) => article.slug === slug) ?? null;
  }

  const post = await sanityClient.fetch<SanityPostDocument | null>(
    POST_BY_SLUG_QUERY,
    { slug },
    {
      next: {
        revalidate: BLOG_REVALIDATE_SECONDS,
        tags: [BLOG_CACHE_TAG, `blog:${slug}`],
      },
    },
  );

  return post ? mapSanityPost(post) : null;
}

export async function getAllArticleSlugs(): Promise<
  Array<{ slug: string; publishedAt?: string }>
> {
  if (!isSanityConfigured || !sanityClient) {
    return BLOG_ARTICLES.map((article) => ({
      slug: article.slug,
      publishedAt: article.publishedAt,
    }));
  }

  const entries = await sanityClient.fetch<
    Array<{ slug: string; publishedAt?: string | null }>
  >(
    POST_SLUGS_QUERY,
    {},
    {
      next: {
        revalidate: BLOG_REVALIDATE_SECONDS,
        tags: [BLOG_CACHE_TAG],
      },
    },
  );

  return entries.map((entry) => ({
    slug: entry.slug,
    publishedAt: entry.publishedAt ?? undefined,
  }));
}

export async function getRelatedArticles(
  currentSlug: string,
  category: string,
  limit = 2,
): Promise<BlogArticle[]> {
  const all = await getAllArticles();
  const others = all.filter((article) => article.slug !== currentSlug);
  const sameCategory = others.filter(
    (article) => article.category === category,
  );
  const differentCategory = others.filter(
    (article) => article.category !== category,
  );

  return [...sameCategory, ...differentCategory].slice(0, limit);
}

export function getBlogCategories(articles: BlogArticle[]): string[] {
  return Array.from(
    new Set(
      articles
        .map((article) => article.category.trim())
        .filter((category) => category.length > 0),
    ),
  );
}

export { formatArticleDate } from "@/features/blog/types/article";
