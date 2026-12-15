import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleReader } from "@/features/blog/components/article-reader";
import { BLOG_ARTICLES, getArticleBySlug } from "@/features/blog/data/articles";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return { title: "Article Not Found" };
  }

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = BLOG_ARTICLES.filter(
    (entry) => entry.slug !== article.slug,
  ).slice(0, 2);

  return <ArticleReader article={article} relatedArticles={relatedArticles} />;
}
