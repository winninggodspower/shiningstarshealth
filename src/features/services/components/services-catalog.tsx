import {
  ArrowRight,
  Brain,
  ClipboardCheck,
  Dna,
  Droplets,
  HeartPulse,
  Scale,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  CLINICAL_SERVICES,
  type ServiceAccent,
} from "@/features/services/data/services";
import { cn } from "@/shared/lib/utils";
import { StethoscopeButton } from "@/shared/ui/button";
import { ScrollReveal } from "@/shared/ui/scroll-reveal";

const SERVICE_ICONS: Record<string, LucideIcon> = {
  "primary-care": Stethoscope,
  "weight-loss-management": Scale,
  "vitamin-infusion": Droplets,
  "adhd-testing": ClipboardCheck,
  "genetic-testing": Dna,
  "psychiatry-services": Brain,
  "anxiety-depression": HeartPulse,
};

const ACCENT_STYLES: Record<ServiceAccent, string> = {
  cyan: "bg-brand-cyan-soft text-brand-primary",
  plum: "bg-brand-plum-soft text-brand-plum",
  magenta: "bg-brand-magenta-soft text-brand-magenta",
};

/** Full catalog of all 7 services with anchor targets and direct booking links. */
export function ServicesCatalog() {
  const [featuredService, ...otherServices] = CLINICAL_SERVICES;
  const FeaturedIcon = SERVICE_ICONS[featuredService.slug] ?? Stethoscope;

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <article
          id={featuredService.slug}
          className="group grid scroll-mt-28 overflow-hidden rounded-3xl border border-brand-primary/15 bg-gradient-to-br from-brand-cyan-soft/55 via-white to-brand-plum-soft/40 shadow-[0_18px_44px_-28px_rgba(11,126,163,0.28)] lg:grid-cols-12"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-subtle lg:col-span-5 lg:aspect-auto lg:min-h-[300px]">
            <Image
              src={featuredService.image}
              alt={featuredService.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
            />
            <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3.5 py-1 text-xs font-medium text-ink-muted shadow-sm backdrop-blur-xs">
              {featuredService.careFormat}
            </span>
          </div>

          <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-7">
            <div>
              <span
                className={cn(
                  "inline-flex h-11 w-11 items-center justify-center rounded-xl",
                  ACCENT_STYLES[featuredService.accent],
                )}
              >
                <FeaturedIcon className="h-5 w-5" strokeWidth={1.85} />
              </span>

              <h2 className="mt-5 font-display text-2xl font-normal leading-snug text-ink sm:text-[1.875rem]">
                {featuredService.title}
              </h2>

              <p className="mt-3 max-w-2xl text-[15px] leading-[1.75] text-ink-muted sm:text-base">
                {featuredService.description}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-5">
              <span className="text-xs font-medium text-ink-subtle sm:text-[13px]">
                {featuredService.visitLength ?? "Personalized care plan"}
              </span>

              <StethoscopeButton
                size="sm"
                href={`/book?service=${featuredService.slug}`}
              >
                Book a Session
              </StethoscopeButton>
            </div>
          </div>
        </article>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {otherServices.map((service, index) => {
            const Icon = SERVICE_ICONS[service.slug] ?? Stethoscope;

            return (
              <ScrollReveal key={service.slug} delayMs={(index % 2) * 70}>
                <article
                  id={service.slug}
                  className="group flex h-full scroll-mt-28 flex-col overflow-hidden rounded-2xl border border-border/80 bg-white transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-brand-primary/35 hover:shadow-[0_18px_38px_-22px_rgba(11,126,163,0.24)] motion-reduce:transform-none"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-subtle">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 48vw"
                      className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium text-ink-muted shadow-sm backdrop-blur-xs">
                      {service.careFormat}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                            ACCENT_STYLES[service.accent],
                          )}
                        >
                          <Icon className="h-[18px] w-[18px]" strokeWidth={1.85} />
                        </span>
                        <h3 className="font-display text-xl font-medium leading-snug text-ink">
                          {service.title}
                        </h3>
                      </div>

                      <p className="mt-3 text-sm leading-[1.7] text-ink-muted sm:text-[15px]">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-border/60 pt-4">
                      <span className="text-xs text-ink-subtle">
                        {service.visitLength ?? "Personalized care plan"}
                      </span>

                      <Link
                        href={`/book?service=${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary transition-colors hover:text-brand-primary-hover"
                      >
                        <span>Book a session</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
