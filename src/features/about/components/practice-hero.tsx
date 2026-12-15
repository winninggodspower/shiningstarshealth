import Image from "next/image";
import { PRACTICE_METRICS } from "@/features/about/data/clinician";
import { CLINIC_INFO } from "@/shared/config/clinic";
import { PortraitReveal } from "@/shared/ui/portrait-reveal";

/** Practice overview hero for /about with proper H1, mission summary, and metrics. */
export function PracticeHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-cyan-soft/45 via-white to-white py-16 sm:py-22">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-7">
          <div className="max-w-xl">
            <h1 className="font-display text-[2rem] font-normal leading-[1.2] tracking-[-0.015em] text-ink sm:text-[2.625rem] lg:text-[2.875rem]">
              {CLINIC_INFO.name}
            </h1>

            <div className="mt-5 space-y-4 text-[15px] leading-[1.75] text-ink-muted sm:text-base">
              <p>
                Shining Stars Healthcare Services provides accessible,
                evidence-based primary wellness and psychiatric mental health
                care—built around respectful listening and individualized
                treatment.
              </p>
              <p>
                Whether you visit us for preventative primary care, medical
                weight management, vitamin infusion therapy, or comprehensive
                psychiatric support across ADHD, anxiety, depression, bipolar
                disorder, PTSD, schizophrenia, or personality disorders, your
                care plan is tailored to your life.
              </p>
              <p>
                Appointments are available in person in Houston, Texas and via
                secure telehealth across eight US states.
              </p>
            </div>

            <div className="mt-9 border-t border-border/80 pt-6">
              <dl className="grid grid-cols-3 divide-x divide-border/75">
                {PRACTICE_METRICS.map((metric) => (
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
        </div>

        <div className="lg:col-span-5">
          <PortraitReveal immediate>
            <div className="relative mx-auto max-w-md overflow-hidden rounded-[2rem] border border-brand-primary/10 bg-gradient-to-b from-brand-cyan-soft/75 via-[#f4f9fc] to-brand-plum-soft/45 pt-6 shadow-[0_24px_56px_-28px_rgba(10,77,104,0.2)] lg:max-w-none">
              <div className="relative aspect-[4/4.5] w-full">
                <Image
                  src="/images/dr-grace-amah-labcoat.png"
                  alt="Dr. Grace Amah in clinical white coat — Founder of Shining Stars Healthcare Services"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="object-contain object-bottom"
                />
              </div>
            </div>
          </PortraitReveal>
        </div>
      </div>
    </section>
  );
}
