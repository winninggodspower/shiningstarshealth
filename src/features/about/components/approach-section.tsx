import {
  Heart,
  Monitor,
  ShieldCheck,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { ScrollReveal } from "@/shared/ui/scroll-reveal";

interface ApproachItem {
  title: string;
  description: string;
  icon: LucideIcon;
  tone: string;
}

const APPROACH_ITEMS: ApproachItem[] = [
  {
    title: "Empathetic, Patient-Centered Care",
    description:
      "I take the time to truly understand each patient — not just the symptoms, but the whole person behind them. Every care plan is built around you.",
    icon: Heart,
    tone: "bg-brand-cyan-soft text-brand-primary",
  },
  {
    title: "Convenient Telehealth Services",
    description:
      "Access quality psychiatric care from the comfort of your home. I serve patients across 8+ states, making it easier than ever to get the support you need.",
    icon: Monitor,
    tone: "bg-brand-plum-soft text-brand-plum",
  },
  {
    title: "Comprehensive Psychiatric Support",
    description:
      "From ADHD and anxiety to PTSD and schizophrenia — I provide expert evaluation and treatment for a wide range of mental health conditions.",
    icon: Stethoscope,
    tone: "bg-brand-magenta-soft text-brand-magenta",
  },
  {
    title: "Board-Certified Expertise",
    description:
      "As a PMHNP-BC with a Doctorate in Nursing Practice, I bring the highest level of clinical expertise and evidence-based practice to every patient interaction.",
    icon: ShieldCheck,
    tone: "bg-emerald-50 text-emerald-700",
  },
];

/** Centered 2x2 "Why patients choose me" section for /about with verbatim clinical copy. */
export function ApproachSection() {
  return (
    <section className="border-t border-border/70 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-display text-[1.875rem] font-normal leading-[1.2] tracking-[-0.015em] text-ink sm:text-[2.375rem]">
            Why patients choose me
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-muted sm:text-base">
            Every decision I make in my practice comes back to one thing —
            what&apos;s truly best for my patients.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-2">
          {APPROACH_ITEMS.map(({ title, description, icon: Icon, tone }, index) => (
            <ScrollReveal key={title} delayMs={index * 75}>
              <article className="group flex h-full items-start gap-4 rounded-2xl border border-border/80 bg-white p-6 shadow-[0_12px_30px_-24px_rgba(15,23,42,0.16)] transition-[border-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-brand-primary/30 hover:shadow-[0_16px_36px_-22px_rgba(11,126,163,0.2)] motion-reduce:transform-none sm:p-7">
                <span
                  className={cn(
                    "mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105",
                    tone,
                  )}
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.85} />
                </span>

                <div>
                  <h3 className="font-display text-lg font-medium leading-snug text-ink">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {description}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
