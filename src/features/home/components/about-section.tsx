import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { CLINIC_INFO } from "@/shared/config/clinic";
import { Button } from "@/shared/ui/button";
import {
  FloatingBadgeReveal,
  PortraitReveal,
} from "@/shared/ui/portrait-reveal";

const CREDENTIALS = [
  "DNP",
  "PMHNP-BC",
  "FNP",
  "MSN & BSN",
  "New Mexico State University",
  "Texas Tech University",
  "Purdue Global University",
] as const;

/** Warm clinician introduction linking clinical training with empathetic care. */
export function AboutSection() {
  return (
    <section className="border-y border-border/60 bg-surface-warm py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md overflow-visible lg:max-w-none">
            <PortraitReveal>
              <div className="relative overflow-hidden rounded-[2rem] border border-brand-primary/10 bg-gradient-to-b from-brand-cyan-soft/75 via-[#f4f9fc] to-brand-plum-soft/45 pt-6 shadow-[0_24px_56px_-28px_rgba(10,77,104,0.2)]">
                <div className="relative aspect-[4/4.5] w-full">
                  <Image
                    src="/images/dr-grace-amah-labcoat.png"
                    alt="Dr. Grace Amah in clinical white coat — Psychiatric Mental Health and Family Nurse Practitioner"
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
              Meet {CLINIC_INFO.providerName}
            </h2>

            <p className="mt-2 text-sm font-medium text-brand-primary">
              {CLINIC_INFO.providerCredentials} · Psychiatric Mental Health &amp;
              Family Nurse Practitioner
            </p>

            <div className="mt-5 space-y-4 text-[15px] leading-[1.75] text-ink-muted sm:text-base">
              <p>
                With over a decade of clinical nursing and advanced practice
                experience across primary care, emergency medicine, and inpatient
                and outpatient mental health settings, I bring both medical depth
                and genuine compassion to every patient relationship.
              </p>
              <p>
                My approach blends evidence-based psychiatric and medical care
                with unhurried listening—helping you feel heard, respected, and
                supported with a care plan tailored to your life.
              </p>
            </div>

            <ul className="mt-7 flex flex-wrap gap-2">
              {CREDENTIALS.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-medium text-ink-muted"
                >
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Button variant="outline" size="md" href="/about">
                <span>Read My Full Story</span>
                <ArrowRight className="h-4 w-4" />
              </Button>

              <Button variant="link" href="/book">
                Schedule an evaluation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
