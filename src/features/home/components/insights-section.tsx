import { ArrowRight, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getAllArticles } from "@/features/blog/api/articles";
import { Button } from "@/shared/ui/button";

/** Editorial 3-column medical blog preview linking into the patient education library. */
export async function InsightsSection() {
  const articles = (await getAllArticles()).slice(0, 3);

  if (articles.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-border/70 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-[1.875rem] font-normal leading-[1.2] tracking-[-0.015em] text-ink sm:text-[2.375rem]">
              Insights on general and mental health
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-muted sm:text-base">
              Evidence-based guides and patient education articles from{" "}
              <strong className="font-medium text-ink">Dr. Grace Amah</strong>.
            </p>
          </div>

          <Button variant="outline" href="/blog" className="shrink-0">
            <span>Read All Articles</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-white transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-brand-primary/35 hover:shadow-[0_18px_40px_-24px_rgba(11,126,163,0.24)]"
            >
              <Link
                href={`/blog/${article.slug}`}
                className="relative block aspect-[16/10] w-full overflow-hidden bg-surface-subtle"
              >
                <Image
                  src={article.coverImage}
                  alt={article.coverAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
                />
                <span className="absolute top-3.5 left-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-brand-primary shadow-sm backdrop-blur-xs">
                  {article.category}
                </span>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-2 text-xs text-ink-subtle">
                    <Clock
                      className="h-3.5 w-3.5 text-brand-cyan"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>{article.readTime}</span>
                    <span aria-hidden="true">·</span>
                    <span>Patient Guide</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-normal leading-snug text-ink transition-colors group-hover:text-brand-primary">
                    <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                  </h3>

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
          ))}
        </div>
      </div>
    </section>
  );
}
