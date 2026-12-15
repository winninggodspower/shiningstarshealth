import { Clock, Globe, MapPin, Phone } from "lucide-react";
import { CLINIC_INFO } from "@/shared/config/clinic";

/** Responsive Houston location map and clinic coverage summary. */
export function LocationSection() {
  return (
    <section className="border-t border-border/70 bg-surface-subtle py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <h2 className="font-display text-[1.75rem] font-normal leading-[1.2] tracking-[-0.015em] text-ink sm:text-[2.125rem]">
            Our Location
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-ink-muted">
            Serving patients in person in Houston, Texas and virtually across
            eight licensed US states.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl border border-border/80 bg-white shadow-[0_16px_40px_-28px_rgba(15,23,42,0.16)]">
          <div className="h-80 w-full sm:h-96">
            <iframe
              title="Shining Stars Healthcare Services — Houston, Texas service area map"
              src="https://www.google.com/maps?q=Houston,TX&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />
          </div>

          <div className="grid gap-4 border-t border-border/70 bg-white px-6 py-4 text-xs font-medium text-ink-muted sm:grid-cols-2 lg:grid-cols-4">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-brand-primary" />
              {CLINIC_INFO.cityState}
            </span>
            <span className="inline-flex items-center gap-2">
              <Globe className="h-4 w-4 shrink-0 text-brand-primary" />
              Telehealth in 8 States
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 shrink-0 text-brand-primary" />
              Mon – Fri, 9 AM – 5 PM CST
            </span>
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-2 font-semibold text-ink tabular-nums transition-colors hover:text-brand-primary"
            >
              <Phone className="h-4 w-4 shrink-0 text-brand-primary" />
              {CLINIC_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
