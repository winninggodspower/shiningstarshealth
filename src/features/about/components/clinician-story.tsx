import Image from "next/image";
import { CLINICIAN_CREDENTIALS } from "@/features/about/data/clinician";
import { CLINIC_INFO } from "@/shared/config/clinic";
import { Button, StethoscopeButton } from "@/shared/ui/button";
import {
  FloatingBadgeReveal,
  PortraitReveal,
} from "@/shared/ui/portrait-reveal";

/** Dr. Grace Amah's clinical story, dual board certifications, and academic roots. */
export function ClinicianStory() {
  return (
    <section className="border-y border-border/60 bg-surface-warm py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md overflow-visible lg:max-w-none">
            <PortraitReveal>
              <div className="relative overflow-hidden rounded-[2rem] border border-brand-primary/10 bg-gradient-to-b from-brand-plum-soft/45 via-white to-brand-cyan-soft/55 pt-6 shadow-[0_24px_56px_-28px_rgba(10,77,104,0.2)]">
                <div className="relative aspect-[4/4.5] w-full">
                  <Image
                    src="/images/dr-grace-amah-story.png"
                    alt="Portrait of Dr. Grace Amah, DNP, PMHNP-BC, FNP, MSN"
                    fill
                    sizes="(max-width: 1024px) 90vw, 40vw"
                    className="object-contain object-bottom"
                  />
                </div>
              </div>
            </PortraitReveal>

            <FloatingBadgeReveal
              delay={0.18}
              className="absolute bottom-5 right-4 z-10 rounded-2xl border border-border/80 bg-white px-4 py-3 shadow-[0_12px_30px_-10px_rgba(15,23,42,0.12)] sm:-right-4"
            >
              <p className="text-[11px] font-medium text-ink-subtle">
                Board Certified
              </p>
              <p className="mt-0.5 text-xs font-semibold text-brand-primary">
                PMHNP-BC · FNP
              </p>
            </FloatingBadgeReveal>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="max-w-xl">
            <h2 className="font-display text-[1.875rem] font-normal leading-[1.2] tracking-[-0.015em] text-ink sm:text-[2.375rem]">
              Grace Amah
            </h2>

            <p className="mt-2 text-sm font-medium text-brand-primary">
              {CLINIC_INFO.providerCredentials} · Psychiatric Mental Health &amp;
              Family Nurse Practitioner
            </p>

            <div className="mt-5 space-y-4 text-[15px] leading-[1.75] text-ink-muted sm:text-base">
              <p>
                My path in healthcare began at the bedside—serving patients in
                community wellness clinics, acute neuropsychiatric hospitals,
                and primary care settings across Texas and New Mexico.
              </p>
              <p>
                Seeing firsthand how closely physical health and mental wellbeing
                are connected inspired me to earn dual advanced-practice
                training as both a Family Nurse Practitioner and a Psychiatric
                Mental Health Nurse Practitioner, culminating in my Doctor of
                Nursing Practice preparation.
              </p>
              <p>
                At Shining Stars Healthcare Services, I take time to understand
                your complete health picture so every treatment plan feels clear,
                practical, and built around your dignity.
              </p>
            </div>

            <ul className="mt-7 flex flex-wrap gap-2">
              {CLINICIAN_CREDENTIALS.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-medium text-ink-muted"
                >
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <StethoscopeButton href="/book">
                Book an Appointment
              </StethoscopeButton>

              <Button variant="outline" size="lg" href="/services">
                Explore My Services
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
