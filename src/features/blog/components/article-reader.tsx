import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PortableTextBody } from "@/features/blog/components/portable-text-body";
import {
  formatArticleDate,
  type BlogArticle,
} from "@/features/blog/types/article";
import { StethoscopeButton } from "@/shared/ui/button";

interface ArticleReaderProps {
  article: BlogArticle;
  relatedArticles: BlogArticle[];
}

/** Focused clinical read-mode layout for individual patient education guides. */
export function ArticleReader({
  article,
  relatedArticles,
}: ArticleReaderProps) {
  const publishedDate = formatArticleDate(article.publishedAt);

  return (
    <article className="bg-white">
      <div className="bg-gradient-to-b from-brand-cyan-soft/35 via-white to-white pt-10 pb-8 sm:pt-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-subtle transition-colors hover:text-brand-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to all articles</span>
          </Link>

          <div className="mt-7 flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full bg-brand-cyan-soft px-3 py-1 font-semibold text-brand-primary">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-ink-subtle">
              <Clock className="h-3.5 w-3.5 text-brand-cyan" strokeWidth={2} />
              {article.readTime}
            </span>
            {publishedDate && (
              <>
                <span aria-hidden="true" className="text-ink-subtle">
                  ·
                </span>
                <time dateTime={article.publishedAt} className="text-ink-subtle">
                  {publishedDate}
                </time>
              </>
            )}
          </div>

          <h1 className="mt-4 font-display text-[1.875rem] font-normal leading-[1.2] tracking-[-0.015em] text-ink sm:text-[2.5rem]">
            {article.title}
          </h1>

          <p className="mt-4 text-base leading-[1.75] text-ink-muted sm:text-lg">
            {article.excerpt}
          </p>

          <div className="mt-7 flex items-center gap-3.5 border-t border-border/70 pt-6">
            <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-brand-cyan-soft ring-1 ring-border">
              <Image
                src={article.author.avatar}
                alt={article.author.name}
                fill
                sizes="44px"
                className="object-cover object-top"
              />
            </span>
            <div className="leading-snug">
              <p className="text-sm font-semibold text-ink">
                {article.author.name}
              </p>
              <p className="text-xs text-ink-subtle">
                {article.author.credentials} · Shining Stars Healthcare Services
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-border/80 bg-surface-subtle shadow-[0_20px_50px_-30px_rgba(15,23,42,0.2)]">
          <Image
            src={article.coverImage}
            alt={article.coverAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {article.keyTakeaways.length > 0 && (
          <div className="rounded-2xl border border-border/80 bg-surface-subtle p-6 sm:p-7">
            <h2 className="font-display text-lg font-medium text-ink">
              Key Takeaways
            </h2>
            <ul className="mt-4 space-y-3">
              {article.keyTakeaways.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                    strokeWidth={2}
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className={article.keyTakeaways.length > 0 ? "mt-10" : undefined}>
          {article.body &&
          (!Array.isArray(article.body) || article.body.length > 0) ? (
            <PortableTextBody value={article.body} />
          ) : (
            <div className="space-y-10">
              {(article.sections ?? []).map((section) => (
                <section key={section.heading}>
                  <h2 className="font-display text-2xl font-normal leading-snug text-ink">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-[1.8] text-ink-muted sm:text-[17px]">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>

        <p className="mt-12 border-t border-border/80 pt-6 text-xs leading-relaxed text-ink-subtle">
          Medical Education Notice: This article is intended for general patient
          education only and does not substitute for an individualized medical
          or psychiatric evaluation. If you are experiencing a clinical
          emergency, please call 911 or 988.
        </p>

        <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border border-brand-primary/15 bg-gradient-to-br from-brand-cyan-soft/50 via-white to-brand-plum-soft/35 p-6 sm:flex-row sm:items-center sm:p-7">
          <div className="max-w-md">
            <h2 className="font-display text-xl font-medium text-ink">
              Want to discuss this in person or via telehealth?
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
              Schedule a visit with Dr. Grace Amah in Houston, TX or online
              across eight licensed states.
            </p>
          </div>
          <StethoscopeButton
            size="sm"
            href={
              article.relatedServiceSlug
                ? `/book?service=${article.relatedServiceSlug}`
                : "/book"
            }
            className="shrink-0"
          >
            Book an Appointment
          </StethoscopeButton>
        </div>
      </div>

      {relatedArticles.length > 0 && (
        <section className="border-t border-border/70 bg-surface-subtle py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-normal text-ink">
              More from the Patient Library
            </h2>

            <div className="mt-7 grid gap-6 md:grid-cols-2">
              {relatedArticles.map((related) => (
                <article
                  key={related.slug}
                  className="group flex flex-col justify-between rounded-2xl border border-border/80 bg-white p-6 transition-[border-color,box-shadow] duration-200 hover:border-brand-primary/35 hover:shadow-[0_14px_34px_-24px_rgba(11,126,163,0.24)]"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-ink-subtle">
                      <span className="font-semibold text-brand-primary">
                        {related.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{related.readTime}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-normal leading-snug text-ink transition-colors group-hover:text-brand-primary">
                      <Link href={`/blog/${related.slug}`}>{related.title}</Link>
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm text-ink-muted">
                      {related.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 pt-2">
                    <Link
                      href={`/blog/${related.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary hover:text-brand-primary-hover"
                    >
                      <span>Read article</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
