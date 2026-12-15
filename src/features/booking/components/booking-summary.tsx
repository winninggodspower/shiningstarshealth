import {
  CalendarDays,
  Clock,
  MapPin,
  Phone,
  ShieldAlert,
  Video,
} from "lucide-react";
import Image from "next/image";
import {
  formatReadableDate,
  type BookableService,
  type CareMode,
  type VisitType,
} from "@/features/booking/lib/booking-config";
import { CLINIC_INFO } from "@/shared/config/clinic";

interface BookingSummaryProps {
  service: BookableService;
  visitType: VisitType;
  careMode: CareMode;
  stateCode: string;
  selectedDate: string;
  selectedTime: string;
  paymentPreference: string;
}

/** Sticky live appointment summary displaying Dr. Grace Amah, location, and Central Time. */
export function BookingSummary({
  service,
  visitType,
  careMode,
  stateCode,
  selectedDate,
  selectedTime,
  paymentPreference,
}: BookingSummaryProps) {
  const duration =
    visitType === "initial"
      ? service.initialMinutes
      : service.followUpMinutes;

  const stateName =
    CLINIC_INFO.telehealthStates.find((s) => s.code === stateCode)?.name ??
    stateCode;

  return (
    <aside className="space-y-5 lg:sticky lg:top-24">
      <div className="rounded-3xl border border-border/80 bg-white p-6 shadow-[0_18px_42px_-28px_rgba(15,23,42,0.14)] sm:p-7">
        <div className="flex items-center gap-3.5 border-b border-border/70 pb-5">
          <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-brand-cyan-soft ring-1 ring-border">
            <Image
              src="/images/dr-grace-amah-labcoat.png"
              alt={CLINIC_INFO.providerName}
              fill
              sizes="48px"
              className="object-cover object-top"
            />
          </span>
          <div className="min-w-0">
            <p className="font-display text-base font-medium text-ink">
              {CLINIC_INFO.providerName}
            </p>
            <p className="truncate text-xs text-ink-subtle">
              {CLINIC_INFO.providerCredentials}
            </p>
          </div>
        </div>

        <h2 className="mt-5 font-display text-lg font-medium text-ink">
          Appointment Summary
        </h2>

        <dl className="mt-4 space-y-4 text-sm">
          <div>
            <dt className="text-xs font-medium text-ink-subtle">Service</dt>
            <dd className="mt-0.5 font-semibold text-ink">{service.title}</dd>
            <dd className="mt-0.5 text-xs text-ink-muted">
              {visitType === "initial"
                ? "New Patient Evaluation"
                : "Follow-Up Visit"}{" "}
              · {duration} minutes
            </dd>
          </div>

          <div className="flex items-start gap-2.5">
            {careMode === "in-person" ? (
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                strokeWidth={2}
              />
            ) : (
              <Video
                className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                strokeWidth={2}
              />
            )}
            <div>
              <dt className="text-xs font-medium text-ink-subtle">Format</dt>
              <dd className="mt-0.5 font-medium text-ink">
                {careMode === "in-person"
                  ? "In-Person · Houston, TX"
                  : `Telehealth Video · ${stateName}`}
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <CalendarDays
              className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
              strokeWidth={2}
            />
            <div>
              <dt className="text-xs font-medium text-ink-subtle">
                Date &amp; Time
              </dt>
              <dd className="mt-0.5 font-medium text-ink">
                {selectedDate ? formatReadableDate(selectedDate) : "Select a date"}
              </dd>
              <dd className="mt-0.5 flex items-center gap-1.5 text-xs text-ink-muted">
                <Clock className="h-3.5 w-3.5 text-brand-cyan" />
                {selectedTime
                  ? `${selectedTime} Central Time (CST/CDT)`
                  : "Select a time slot"}
              </dd>
            </div>
          </div>

          {paymentPreference && (
            <div className="border-t border-border/70 pt-4">
              <dt className="text-xs font-medium text-ink-subtle">
                Coverage Preference
              </dt>
              <dd className="mt-0.5 font-medium text-ink">
                {paymentPreference}
              </dd>
            </div>
          )}
        </dl>

        <p className="mt-5 rounded-2xl bg-surface-subtle px-4 py-3 text-xs leading-relaxed text-ink-muted">
          No payment is charged online today. Final visit confirmation and
          payment instructions are sent directly to your email.
        </p>
      </div>

      <div className="rounded-2xl border border-border/80 bg-white px-5 py-4 text-xs leading-relaxed text-ink-muted">
        <p className="flex items-center gap-2 font-semibold text-ink">
          <Phone className="h-3.5 w-3.5 text-brand-primary" />
          Need help scheduling?
        </p>
        <p className="mt-1">
          Call or text{" "}
          <a
            href={CLINIC_INFO.phoneHref}
            className="font-semibold text-brand-primary tabular-nums hover:underline"
          >
            {CLINIC_INFO.phoneDisplay}
          </a>{" "}
          (Mon – Fri, 9 AM – 5 PM CST).
        </p>
        <p className="mt-2.5 flex items-start gap-2 border-t border-border/60 pt-2.5 text-[11px] text-ink-subtle">
          <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-primary" />
          <span>
            For medical or mental health emergencies, call 911 or 988 instead
            of booking online.
          </span>
        </p>
      </div>
    </aside>
  );
}
