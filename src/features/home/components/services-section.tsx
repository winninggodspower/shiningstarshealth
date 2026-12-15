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
  type ClinicalService,
  type ServiceAccent,
} from "@/features/services/data/services";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";

const SERVICE_ICONS: Record<string, LucideIcon> = {
  "psychiatry-services": Brain,
  "adhd-testing": ClipboardCheck,
  "anxiety-depression": HeartPulse,
  "primary-care": Stethoscope,
  "weight-loss-management": Scale,
  "vitamin-infusion": Droplets,
  "genetic-testing": Dna,
};

const ACCENT_STYLES: Record<ServiceAccent, string> = {
  cyan: "bg-brand-cyan-soft text-brand-primary",
  plum: "bg-brand-plum-soft text-brand-plum",
  magenta: "bg-brand-magenta-soft text-brand-magenta",
};

function ServiceCard({ service }: { service: ClinicalService }) {
  const Icon = SERVICE_ICONS[service.slug] ?? Stethoscope;
  const isFeatured = Boolean(service.featured);

  if (isFeatured) {
    return (
      <article className="group grid overflow-hidden rounded-2xl border border-brand-primary/15 bg-gradient-to-br from-brand-cyan-soft/55 via-white to-brand-plum-soft/40 shadow-[0_14px_34px_-24px_rgba(11,126,163,0.28)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-brand-primary/35 md:col-span-2 md:grid-cols-12">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-subtle md:col-span-5 md:aspect-auto md:h-full md:min-h-[260px]">
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 35vw"
            className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
          />
          <span className="absolute top-3.5 left-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium text-ink-muted shadow-sm backdrop-blur-xs">
            {service.careFormat}
          </span>
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
          <div>
            <span
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-xl",
                ACCENT_STYLES[service.accent],
              )}
            >
              <Icon className="h-5 w-5" strokeWidth={1.85} />
            </span>

            <h3 className="mt-4 font-display text-2xl font-normal leading-snug text-ink sm:text-[1.625rem]">
              {service.title}
            </h3>

            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-[15px]">
              {service.description}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-4">
            <span className="text-xs font-medium text-ink-subtle">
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
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-white transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-brand-primary/35 hover:shadow-[0_16px_36px_-22px_rgba(11,126,163,0.24)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-subtle">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
        />
        <span className="absolute top-3.5 left-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium text-ink-muted shadow-sm backdrop-blur-xs">
          {service.careFormat}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center gap-2.5">
            <span
              className={cn(
                "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                ACCENT_STYLES[service.accent],
              )}
            >
              <Icon className="h-4 w-4" strokeWidth={1.9} />
            </span>
            <h3 className="text-lg font-semibold leading-snug text-ink">
              {service.title}
            </h3>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            {service.description}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-border/60 pt-4">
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
  );
}

/** Homepage overview of all 7 reconciled psychiatric and medical services. */
export function ServicesSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-[1.875rem] font-normal leading-[1.2] tracking-[-0.015em] text-ink sm:text-[2.375rem]">
              My Services
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-muted sm:text-base">
              Comprehensive medical and psychiatric care tailored to your unique
              situation and goals — in person in Houston and via telehealth.
            </p>
          </div>

          <Button variant="outline" href="/services" className="shrink-0">
            <span>View All Services</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CLINICAL_SERVICES.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}

          <div className="flex flex-col justify-between rounded-2xl border border-dashed border-brand-primary/30 bg-surface-subtle p-6 sm:p-7">
            <div>
              <h3 className="font-display text-xl font-normal text-ink">
                Not sure where to start?
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                Begin with a comprehensive 60-minute consultation and we&apos;ll
                build a personalized care plan around your goals.
              </p>
            </div>

            <div className="mt-6 pt-4">
              <Link
                href="/book"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary transition-colors hover:text-brand-primary-hover"
              >
                <span>Schedule a consultation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
