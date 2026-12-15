import {
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { StethoscopeButton } from "@/shared/ui/button";

interface BookingStep {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  tone: string;
}

const STEPS: BookingStep[] = [
  {
    number: "01",
    title: "Choose a service",
    description:
      "Select the psychiatric evaluation, ADHD testing, or general wellness consultation that fits your goals.",
    icon: ClipboardList,
    tone: "bg-brand-cyan-soft text-brand-primary",
  },
  {
    number: "02",
    title: "Pick a date & time",
    description:
      "Find an appointment window that works around your week — in person in Houston or online via telehealth.",
    icon: CalendarDays,
    tone: "bg-brand-plum-soft text-brand-plum",
  },
  {
    number: "03",
    title: "Confirm your visit",
    description:
      "Complete your scheduling smoothly in just a few clicks and receive clear preparation steps before we meet.",
    icon: CheckCircle2,
    tone: "bg-brand-magenta-soft text-brand-magenta",
  },
];

/** Clear 3-step onboarding progression showing how easy it is to book care. */
export function BookingStepsSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-[1.875rem] font-normal leading-[1.2] tracking-[-0.015em] text-ink sm:text-[2.375rem]">
            Getting started is simple
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-muted sm:text-base">
            I&apos;ve made it as straightforward as possible to access the care
            you need — no long waitlists, no complicated forms.
          </p>
        </div>

        <div className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-7 left-[16%] right-[16%] hidden h-px bg-border md:block"
          />

          {STEPS.map(({ number, title, description, icon: Icon, tone }) => (
            <div
              key={number}
              className="relative flex flex-col items-center text-center"
            >
              <div
                className={cn(
                  "relative z-10 flex h-14 w-14 items-center justify-center rounded-full ring-8 ring-white",
                  tone,
                )}
              >
                <Icon className="h-6 w-6" strokeWidth={1.85} />
              </div>

              <span className="mt-4 text-xs font-semibold tracking-wider text-ink-subtle tabular-nums">
                Step {number}
              </span>

              <h3 className="mt-1.5 text-lg font-semibold text-ink">{title}</h3>

              <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-muted">
                {description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <StethoscopeButton href="/book">
            Book My Appointment
          </StethoscopeButton>
          <p className="text-xs text-ink-subtle">
            Telehealth across 8 US states · In-person appointments in Houston, TX
          </p>
        </div>
      </div>
    </section>
  );
}
