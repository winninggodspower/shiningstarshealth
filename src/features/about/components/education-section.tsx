import { GraduationCap } from "lucide-react";
import { EDUCATION_HISTORY } from "@/features/about/data/clinician";
import { ScrollReveal } from "@/shared/ui/scroll-reveal";

/** Academic degrees and advanced nursing certifications displayed as a clean ledger. */
export function EducationSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-4">
          <h2 className="font-display text-[1.875rem] font-normal leading-[1.2] tracking-[-0.015em] text-ink sm:text-[2.25rem]">
            Education &amp; Training
          </h2>
          <p className="mt-4 text-[15px] leading-[1.75] text-ink-muted">
            Formal preparation bridging primary family medicine (FNP) and
            specialized psychiatric care (PMHNP-BC) at the doctoral level.
          </p>
        </div>

        <div className="lg:col-span-8">
          <ul className="divide-y divide-border/80 border-y border-border/80">
            {EDUCATION_HISTORY.map((entry, index) => (
              <ScrollReveal key={entry.degree} as="li" delayMs={index * 65}>
                <div className="group -mx-3 flex flex-col justify-between gap-3 rounded-xl px-3 py-5 transition-colors duration-200 hover:bg-brand-cyan-soft/35 sm:flex-row sm:items-center sm:gap-6">
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-cyan-soft text-brand-primary transition-[background-color,color,transform] duration-300 group-hover:scale-105 group-hover:bg-brand-primary group-hover:text-white">
                      <GraduationCap
                        className="h-[18px] w-[18px]"
                        strokeWidth={1.9}
                      />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold leading-snug text-ink transition-colors duration-200 group-hover:text-brand-primary-dark">
                        {entry.degree}
                      </h3>
                      <p className="mt-1 text-sm text-ink-subtle">
                        {entry.institution}
                      </p>
                    </div>
                  </div>

                  <span className="self-start rounded-full border border-border bg-surface-subtle px-3 py-1 text-xs font-semibold text-brand-primary transition-colors duration-200 group-hover:border-brand-primary/35 group-hover:bg-white sm:self-center">
                    {entry.badge}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
