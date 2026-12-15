import { TREATED_CONDITIONS } from "@/features/services/data/services";
import { ScrollReveal } from "@/shared/ui/scroll-reveal";

/** Centered overview of the 16 clinical conditions evaluated and treated. */
export function ConditionsSection() {
  return (
    <section className="border-y border-border/60 bg-surface-warm py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-display text-[1.875rem] font-normal leading-[1.2] tracking-[-0.015em] text-ink sm:text-[2.375rem]">
            Conditions I Treat
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-muted sm:text-base">
            Compassionate evaluation, ongoing medical management, and holistic
            care across a wide range of general wellness and mental health needs.
          </p>
        </div>

        <ScrollReveal>
          <ul className="mt-10 flex flex-wrap justify-center gap-2.5 sm:gap-3">
            {TREATED_CONDITIONS.map((condition) => (
              <li
                key={condition}
                className="rounded-full border border-border/90 bg-white px-4 py-2 text-sm font-medium text-ink-muted shadow-[0_2px_8px_-4px_rgba(15,23,42,0.08)] transition-colors hover:border-brand-primary/40 hover:text-brand-primary"
              >
                {condition}
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  );
}
