import { Clock, Globe, Mail, MapPin, Phone } from "lucide-react";
import { CLINIC_INFO } from "@/shared/config/clinic";
import { StethoscopeButton } from "@/shared/ui/button";

/** Direct clinic contact details, office hours with CST timezone, and quick booking CTA. */
export function ContactInfo() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-border/80 bg-white p-6 sm:p-7">
        <h2 className="font-display text-xl font-medium text-ink">
          Direct Contact
        </h2>

        <ul className="mt-5 space-y-5 text-sm">
          <li className="flex items-start gap-3.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-cyan-soft text-brand-primary">
              <Phone className="h-4 w-4" strokeWidth={2} />
            </span>
            <div>
              <p className="text-xs font-medium text-ink-subtle">Phone</p>
              <a
                href={CLINIC_INFO.phoneHref}
                className="mt-0.5 block font-semibold text-ink tabular-nums transition-colors hover:text-brand-primary"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>
              <p className="mt-0.5 text-xs text-ink-subtle">
                Call or text during business hours
              </p>
            </div>
          </li>

          <li className="flex items-start gap-3.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-cyan-soft text-brand-primary">
              <Mail className="h-4 w-4" strokeWidth={2} />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium text-ink-subtle">Email</p>
              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="mt-0.5 block break-all font-semibold text-ink transition-colors hover:text-brand-primary"
              >
                {CLINIC_INFO.email}
              </a>
              <p className="mt-0.5 text-xs text-ink-subtle">
                For general enquiries and questions
              </p>
            </div>
          </li>

          <li className="flex items-start gap-3.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-plum-soft text-brand-plum">
              <MapPin className="h-4 w-4" strokeWidth={2} />
            </span>
            <div>
              <p className="text-xs font-medium text-ink-subtle">Location</p>
              <p className="mt-0.5 font-semibold text-ink">
                {CLINIC_INFO.cityState}
              </p>
              <p className="mt-0.5 text-xs text-ink-subtle">
                In-person &amp; telehealth available
              </p>
            </div>
          </li>

          <li className="flex items-start gap-3.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-magenta-soft text-brand-magenta">
              <Globe className="h-4 w-4" strokeWidth={2} />
            </span>
            <div>
              <p className="text-xs font-medium text-ink-subtle">
                Telehealth States (8 Covered)
              </p>
              <p className="mt-0.5 text-xs leading-relaxed font-medium text-ink-muted">
                {CLINIC_INFO.telehealthStates.map((s) => s.code).join(", ")}
              </p>
            </div>
          </li>
        </ul>
      </div>

      <div className="rounded-3xl border border-border/80 bg-white p-6 sm:p-7">
        <div className="flex items-center gap-2.5">
          <Clock className="h-4 w-4 text-brand-primary" strokeWidth={2} />
          <h2 className="font-display text-xl font-medium text-ink">
            Office Hours
          </h2>
        </div>

        <dl className="mt-4 divide-y divide-border/70 text-sm">
          {CLINIC_INFO.hours.map((row) => (
            <div
              key={row.days}
              className="flex items-center justify-between gap-4 py-3 first:pt-1 last:pb-1"
            >
              <dt className="font-medium text-ink-muted">{row.days}</dt>
              <dd className="flex items-center gap-2 text-ink tabular-nums">
                {row.hours === "By Appointment" && (
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 ring-1 ring-emerald-200">
                    Limited
                  </span>
                )}
                <span
                  className={
                    row.hours === "Closed"
                      ? "text-ink-subtle"
                      : "font-medium text-ink"
                  }
                >
                  {row.hours}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="rounded-3xl border border-brand-primary/15 bg-gradient-to-br from-brand-cyan-soft/55 via-white to-brand-plum-soft/40 p-6 sm:p-7">
        <h2 className="font-display text-xl font-medium text-ink">
          Ready to schedule directly?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          Skip the back-and-forth and choose your preferred visit type and time
          online.
        </p>
        <div className="mt-5">
          <StethoscopeButton size="sm" href="/book">
            Book an Appointment
          </StethoscopeButton>
        </div>
      </div>
    </div>
  );
}
