import {
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
  Video,
  type LucideIcon,
} from "lucide-react";
import { CLINIC_INFO } from "@/shared/config/clinic";

interface CarePillar {
  title: string;
  description: string;
  icon: LucideIcon;
}

const CARE_PILLARS: CarePillar[] = [
  {
    title: "Empathetic, Patient-Centered Care",
    description:
      "Appointments are unhurried and grounded in active listening so your goals, history, and lived experience guide every decision.",
    icon: HeartHandshake,
  },
  {
    title: "Convenient Telehealth Across 8 States",
    description:
      "Receive consistent psychiatric care from the comfort of home across TX, NY, NM, MA, CA, WA, CO, and CT — or visit in person in Houston.",
    icon: Video,
  },
  {
    title: "Comprehensive Psychiatric Support",
    description:
      "Evidence-based evaluation, medication management, and pharmacogenomic testing across ADHD, anxiety, depression, bipolar disorder, PTSD, and more.",
    icon: Stethoscope,
  },
  {
    title: "Dual Board-Certified Expertise",
    description:
      "Led by a Doctor of Nursing Practice dual-certified as both a Psychiatric Mental Health NP (PMHNP-BC) and Family Nurse Practitioner (FNP).",
    icon: ShieldCheck,
  },
];

/** Authentic clinical care pillars replacing placeholder patient testimonials. */
export function CarePillarsSection() {
  return (
    <section className="border-t border-border/70 bg-surface-subtle py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <h2 className="font-display text-[1.875rem] font-normal leading-[1.2] tracking-[-0.015em] text-ink sm:text-[2.25rem]">
            Thoughtful care built around trust
          </h2>
          <p className="mt-4 text-[15px] leading-[1.75] text-ink-muted">
            Every visit is confidential, collaborative, and grounded in whole-person
            medicine—bridging psychiatric expertise with preventive general wellness.
          </p>

          <div className="mt-7">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-subtle">
              Telehealth Licensure
            </p>
            <ul className="mt-2.5 flex flex-wrap gap-1.5">
              {CLINIC_INFO.telehealthStates.map((state) => (
                <li
                  key={state.code}
                  title={state.name}
                  className="rounded-md border border-border bg-white px-2.5 py-1 text-xs font-medium text-ink-muted"
                >
                  {state.code}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-8">
          {CARE_PILLARS.map(({ title, description, icon: Icon }) => (
            <div key={title} className="border-t border-border pt-5">
              <div className="flex items-center gap-2.5">
                <Icon
                  className="h-5 w-5 shrink-0 text-brand-primary"
                  strokeWidth={1.85}
                />
                <h3 className="text-base font-semibold text-ink">{title}</h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
