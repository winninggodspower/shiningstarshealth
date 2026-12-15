import { Video } from "lucide-react";
import Image from "next/image";
import { CLINIC_INFO } from "@/shared/config/clinic";
import { Button, StethoscopeButton } from "@/shared/ui/button";
import {
  FloatingBadgeReveal,
  PortraitReveal,
} from "@/shared/ui/portrait-reveal";

const HERO_METRICS = [
  { value: "500", suffix: "+", label: "Patients supported" },
  { value: "8", suffix: "+", label: "States served" },
  { value: "5", suffix: "+", label: "Years of practice" },
] as const;

/** Editorial, human-centered clinical hero showcasing Dr. Grace Amah and credibility metrics. */
export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-cyan-soft/45 via-white to-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        <div className="lg:col-span-7">
          <h1 className="font-display text-[2rem] font-normal leading-[1.2] tracking-[-0.015em] text-ink sm:text-[2.625rem] lg:text-[3rem]">
            Your health{" "}
            <span className="font-medium text-brand-primary">deserves</span>{" "}
            exceptional and personal care.
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-[1.75] text-ink-muted sm:text-[17px]">
            I&apos;m{" "}
            <strong className="font-medium text-ink">
              {CLINIC_INFO.providerName}, DNP, PMHNP-BC
            </strong>
            . Healthcare is personal, and I believe every patient deserves
            thoughtful, compassionate support centered around their unique
            needs.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <StethoscopeButton href="/book">
              Book an Appointment
            </StethoscopeButton>

            <Button variant="outline" size="lg" href="/services">
              Explore My Services
            </Button>
          </div>

          <div className="mt-10 max-w-lg border-t border-border/80 pt-7">
            <dl className="grid grid-cols-3 divide-x divide-border/75">
              {HERO_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="pl-5 pr-4 first:pl-0 last:pr-0 sm:pl-6 sm:pr-6"
                >
                  <dd className="font-display text-[1.75rem] font-normal leading-none tracking-[-0.01em] text-brand-primary tabular-nums sm:text-[2rem]">
                    {metric.value}
                    <span className="font-normal text-brand-cyan">
                      {metric.suffix}
                    </span>
                  </dd>
                  <dt className="mt-2 text-xs font-medium text-ink-subtle sm:text-[13px]">
                    {metric.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md overflow-visible lg:max-w-none">
            <PortraitReveal immediate>
              <div className="relative overflow-hidden rounded-[2rem] border border-brand-primary/10 bg-gradient-to-br from-brand-cyan-soft/85 via-white to-brand-plum-soft/85 pt-6 shadow-[0_24px_60px_-28px_rgba(10,77,104,0.22)]">
                <div className="relative aspect-[4/4.7] w-full">
                  <Image
                    src="/images/dr-grace-amah-hero.png"
                    alt="Dr. Grace Amah, DNP, PMHNP-BC, FNP, MSN — Psychiatric Mental Health and Family Nurse Practitioner"
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 42vw"
                    className="object-contain object-bottom"
                  />
                </div>
              </div>
            </PortraitReveal>

            <FloatingBadgeReveal
              immediate
              delay={0.18}
              className="absolute bottom-5 left-4 z-10 inline-flex items-center gap-3 rounded-2xl border border-border/80 bg-white px-4 py-3 shadow-[0_12px_32px_-10px_rgba(15,23,42,0.14)] sm:-left-6"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-cyan-soft text-brand-primary">
                <Video className="h-4 w-4" strokeWidth={2} />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-xs font-semibold text-ink">
                  In-Person &amp; Telehealth
                </span>
                <span className="mt-0.5 text-[11px] text-ink-subtle">
                  Houston, TX · 8 US States
                </span>
              </span>
            </FloatingBadgeReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
