import {
  Award,
  Clock,
  Globe,
  Monitor,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

const TRUST_ITEMS = [
  { label: "FNP-BC Certified", icon: Award },
  { label: "PMHNP-BC Certified", icon: Stethoscope },
  { label: "Telehealth Available", icon: Monitor },
  { label: "Flexible Scheduling", icon: Clock },
  { label: "HIPAA Compliant", icon: ShieldCheck },
  { label: "8+ States Served", icon: Globe },
] as const;

/** Sleek, borderless clinical credential and access strip directly beneath the hero. */
export function TrustStrip() {
  return (
    <section
      aria-label="Clinical credentials and care access"
      className="border-y border-border/70 bg-surface-subtle"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3.5 px-4 py-5 sm:px-6 lg:justify-between lg:px-8">
        {TRUST_ITEMS.map(({ label, icon: Icon }) => (
          <div
            key={label}
            className="inline-flex items-center gap-2.5 whitespace-nowrap text-sm font-medium text-ink-muted"
          >
            <Icon
              className="h-[18px] w-[18px] shrink-0 text-brand-cyan"
              strokeWidth={1.85}
            />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
