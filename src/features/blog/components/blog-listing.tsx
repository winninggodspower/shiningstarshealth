"use client";

import { ArrowRight, Clock, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  formatArticleDate,
  type BlogArticle,
} from "@/features/blog/types/article";
import { cn } from "@/shared/lib/utils";
import { ScrollReveal } from "@/shared/ui/scroll-reveal";

interface BlogListingProps {
  articles: BlogArticle[];
  categories: string[];
}

/** Interactive patient education library with category tabs, search, and featured lead article. */
export function BlogListing({ articles, categories }: BlogListingProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState<string>("");

  const normalizedQuery = query.trim().toLowerCase();

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      selectedCategory === "All" || article.category === selectedCategory;

    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    return (
      article.title.toLowerCase().includes(normalizedQuery) ||
      article.excerpt.toLowerCase().includes(normalizedQuery) ||
      article.category.toLowerCase().includes(normalizedQuery)
    );
  });

  const showFeaturedLayout =
    selectedCategory === "All" &&
    normalizedQuery.length === 0 &&
    filteredArticles.length > 0;

  const featuredArticle = showFeaturedLayout ? filteredArticles[0] : null;
  const gridArticles = showFeaturedLayout
    ? filteredArticles.slice(1)
    : filteredArticles;

  return (
    <>
      <section className="bg-gradient-to-b from-brand-cyan-soft/45 via-white to-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl">
            <h1 className="font-display text-[2rem] font-normal leading-[1.2] tracking-[-0.015em] text-ink sm:text-[2.625rem] lg:text-[2.875rem]">
              Insights on general and mental health
            </h1>
            <p className="mt-4 text-[15px] leading-[1.75] text-ink-muted sm:text-base">
              Evidence-based patient guides and wellness perspectives from Dr.
              Grace Amah.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-10 pb-20 sm:py-12 sm:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-border/80 pb-6 md:flex-row md:items-center">
            <div
              role="tablist"
              aria-label="Filter articles by topic"
              className="flex flex-wrap gap-2"
            >
              {["All", ...categories].map((category) => {
                const isActive = selectedCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      "rounded-full px-4 py-1.5 text-xs font-medium transition-colors sm:text-[13px]",
                      isActive
                        ? "bg-brand-primary font-semibold text-white shadow-xs"
                        : "border border-border bg-white text-ink-muted hover:border-brand-primary/40 hover:text-brand-primary",
                    )}
                  >
                    {category === "All" ? "All Articles" : category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-subtle"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search articles..."
                aria-label="Search patient education articles"
                className="h-10 w-full rounded-full border border-border bg-surface-subtle/60 pr-4 pl-10 text-sm text-ink placeholder:text-ink-subtle focus:border-brand-primary focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {articles.length === 0 ? (
            <div className="mt-12 rounded-3xl border border-border/80 bg-surface-subtle/60 px-6 py-14 text-center">
              <h2 className="font-display text-2xl font-normal text-ink">
                No articles published yet
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">
                New patient education guides from Dr. Grace Amah will appear
                here as soon as they are published.
              </p>
            </div>
          ) : filteredArticles.length === 0 ? (
            <div className="mt-12 rounded-3xl border border-border/80 bg-surface-subtle/60 px-6 py-14 text-center">
              <h2 className="font-display text-2xl font-normal text-ink">
                No matching guides found
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">
                Try clearing your search or selecting a different topic filter to
                explore all available patient guides.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setQuery("");
                }}
                className="mt-5 inline-flex items-center rounded-full border border-border bg-white px-5 py-2 text-sm font-semibold text-brand-primary transition-colors hover:border-brand-primary/40 hover:bg-brand-cyan-soft/40"
              >
                Show all articles
              </button>
            </div>
          ) : (
            <div className="mt-10 space-y-10">
              {featuredArticle && (
                <article className="group grid overflow-hidden rounded-3xl border border-border/80 bg-white shadow-[0_18px_42px_-28px_rgba(11,126,163,0.2)] transition-[border-color,box-shadow] duration-300 hover:border-brand-primary/35 lg:grid-cols-12">
                  <Link
                    href={`/blog/${featuredArticle.slug}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden bg-surface-subtle lg:col-span-6 lg:aspect-auto lg:min-h-[320px]"
                  >
                    <Image
                      src={featuredArticle.coverImage}
                      alt={featuredArticle.coverAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                    <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3.5 py-1 text-xs font-semibold text-brand-primary shadow-sm backdrop-blur-xs">
                      {featuredArticle.category}
                    </span>
                  </Link>

                  <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-ink-subtle">
                        <Clock
                          className="h-3.5 w-3.5 text-brand-cyan"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>{featuredArticle.readTime}</span>
                        {formatArticleDate(featuredArticle.publishedAt) && (
                          <>
                            <span aria-hidden="true">·</span>
                            <time dateTime={featuredArticle.publishedAt}>
                              {formatArticleDate(featuredArticle.publishedAt)}
                            </time>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span>Featured Guide</span>
                      </div>

                      <h2 className="mt-4 font-display text-2xl font-normal leading-snug text-ink transition-colors group-hover:text-brand-primary sm:text-[1.75rem]">
                        <Link href={`/blog/${featuredArticle.slug}`}>
                          {featuredArticle.title}
                        </Link>
                      </h2>

                      <p className="mt-3 text-sm leading-[1.75] text-ink-muted sm:text-[15px]">
                        {featuredArticle.excerpt}
                      </p>
                    </div>

                    <div className="mt-7 flex items-center justify-between gap-4 border-t border-border/60 pt-5">
                      <div className="flex items-center gap-3">
                        <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-brand-cyan-soft ring-1 ring-border">
                          <Image
                            src={featuredArticle.author.avatar}
                            alt={featuredArticle.author.name}
                            fill
                            sizes="36px"
                            className="object-cover object-top"
                          />
                        </span>
                        <div className="leading-tight">
                          <p className="text-xs font-semibold text-ink">
                            {featuredArticle.author.name}
                          </p>
                          <p className="text-[11px] text-ink-subtle">
                            {featuredArticle.author.credentials}
                          </p>
                        </div>
                      </div>

                      <Link
                        href={`/blog/${featuredArticle.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary transition-colors group-hover:text-brand-primary-hover"
                      >
                        <span>Read article</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              )}

              {gridArticles.length > 0 && (
                <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                  {gridArticles.map((article, index) => (
                    <ScrollReveal key={article.slug} delayMs={(index % 3) * 65}>
                      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-white transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-brand-primary/35 hover:shadow-[0_18px_40px_-24px_rgba(11,126,163,0.24)] motion-reduce:transform-none">
                        <Link
                          href={`/blog/${article.slug}`}
                          className="relative block aspect-[16/10] w-full overflow-hidden bg-surface-subtle"
                        >
                          <Image
                            src={article.coverImage}
                            alt={article.coverAlt}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
                          />
                          <span className="absolute top-3.5 left-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-brand-primary shadow-sm backdrop-blur-xs">
                            {article.category}
                          </span>
                        </Link>

                        <div className="flex flex-1 flex-col justify-between p-6">
                          <div>
                            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-subtle">
                              <Clock
                                className="h-3.5 w-3.5 text-brand-cyan"
                                strokeWidth={2}
                                aria-hidden="true"
                              />
                              <span>{article.readTime}</span>
                              {formatArticleDate(article.publishedAt) ? (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <time dateTime={article.publishedAt}>
                                    {formatArticleDate(article.publishedAt)}
                                  </time>
                                </>
                              ) : (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span>Patient Guide</span>
                                </>
                              )}
                            </div>

                            <h2 className="mt-3 font-display text-xl font-normal leading-snug text-ink transition-colors group-hover:text-brand-primary">
                              <Link href={`/blog/${article.slug}`}>
                                {article.title}
                              </Link>
                            </h2>

                            <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ink-muted">
                              {article.excerpt}
                            </p>
                          </div>

                          <div className="mt-6 flex items-center justify-between gap-3 border-t border-border/60 pt-4">
                            <div className="flex min-w-0 items-center gap-2.5">
                              <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full bg-brand-cyan-soft ring-1 ring-border">
                                <Image
                                  src={article.author.avatar}
                                  alt={article.author.name}
                                  fill
                                  sizes="32px"
                                  className="object-cover object-top"
                                />
                              </span>
                              <div className="min-w-0 leading-tight">
                                <p className="truncate text-xs font-semibold text-ink">
                                  {article.author.name}
                                </p>
                                <p className="truncate text-[11px] text-ink-subtle">
                                  {article.author.credentials}
                                </p>
                              </div>
                            </div>

                            <Link
                              href={`/blog/${article.slug}`}
                              className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-brand-primary transition-colors group-hover:text-brand-primary-hover"
                            >
                              <span>Read article</span>
                              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                            </Link>
                          </div>
                        </div>
                      </article>
                    </ScrollReveal>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
