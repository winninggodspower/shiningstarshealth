import { Clock, Mail, MapPin, Phone, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { CLINIC_INFO, NAV_LINKS, SERVICE_LINKS } from "@/shared/config/clinic";
import { Button, StethoscopeButton } from "@/shared/ui/button";

/** Full-bleed pre-footer CTA banner transitioning seamlessly into the dark clinic footer. */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B7EA3] via-[#0B88B0] to-[#096E90] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(24,172,212,0.28),transparent_65%)]"
        />

        <div className="relative mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
          <h2 className="font-display text-2xl font-normal leading-[1.22] tracking-[-0.01em] text-white sm:text-[2.25rem]">
            Ready to start your wellness journey?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-sky-50/95 sm:text-base">
            Take the first step toward better mental health. I&apos;d love to
            support you — in person or via telehealth, wherever you are.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <StethoscopeButton variant="light" href="/book">
              Book an Appointment
            </StethoscopeButton>

            <Button
              variant="outline"
              size="lg"
              href="/services"
              className="border-white/60 bg-transparent text-white hover:border-white hover:bg-white/12 hover:text-white focus-visible:ring-white focus-visible:ring-offset-[#0B7EA3]"
            >
              Explore My Services
            </Button>
          </div>
        </div>
      </section>

      <div className="bg-footer text-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.45fr_0.75fr_1fr_1.15fr]">
            <div className="space-y-4">
              <BrandLogo theme="dark" />
              <p className="max-w-xs text-sm leading-relaxed text-slate-300">
                Led by {CLINIC_INFO.providerName},{" "}
                {CLINIC_INFO.providerCredentials}. Compassionate, evidence-based
                psychiatric mental health and general wellness care.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
                Pages
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-slate-300 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/book"
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    Book an Appointment
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {SERVICE_LINKS.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={service.href}
                      className="text-slate-300 transition-colors hover:text-white"
                    >
                      {service.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
                Contact
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li>
                  <a
                    href={`mailto:${CLINIC_INFO.email}`}
                    className="inline-flex items-center gap-2.5 break-all transition-colors hover:text-white"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-brand-cyan" />
                    <span>{CLINIC_INFO.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-brand-cyan" />
                    <span className="tabular-nums">{CLINIC_INFO.phoneDisplay}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" />
                  <span>
                    {CLINIC_INFO.cityState}
                    <span className="block text-xs text-slate-400">
                      Telehealth:{" "}
                      {CLINIC_INFO.telehealthStates.map((s) => s.code).join(", ")}
                    </span>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" />
                  <span>Mon – Fri: 9:00 AM – 5:00 PM CST</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 space-y-5 border-t border-white/10 pt-7">
            <div className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" />
              <p>
                <strong className="font-semibold text-white">
                  Medical or Mental Health Emergency?
                </strong>{" "}
                If you are in crisis or experiencing thoughts of self-harm, call
                or text{" "}
                <a
                  href="tel:988"
                  className="font-semibold text-white underline underline-offset-2"
                >
                  988
                </a>{" "}
                for the Suicide &amp; Crisis Lifeline, or dial{" "}
                <a
                  href="tel:911"
                  className="font-semibold text-white underline underline-offset-2"
                >
                  911
                </a>
                .
              </p>
            </div>

            <div className="flex flex-col items-start justify-between gap-4 text-xs text-slate-400 sm:flex-row sm:items-center">
              <p>
                © {year} {CLINIC_INFO.name}. All rights reserved.
              </p>
              <div className="flex items-center gap-6">
                <Link
                  href="/privacy-policy"
                  className="transition-colors hover:text-white"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms-of-use"
                  className="transition-colors hover:text-white"
                >
                  Terms of Use
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
