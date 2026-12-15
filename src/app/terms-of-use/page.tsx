import type { Metadata } from "next";
import Link from "next/link";
import { CLINIC_INFO } from "@/shared/config/clinic";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms and conditions for using the ${CLINIC_INFO.name} website and appointment request tools.`,
};

export default function TermsOfUsePage() {
  return (
    <article className="bg-white py-16 sm:py-22">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-[2rem] font-normal leading-[1.2] tracking-[-0.015em] text-ink sm:text-[2.625rem]">
          Terms of Use
        </h1>
        <p className="mt-3 text-sm text-ink-subtle">
          Last updated: December 2026 · {CLINIC_INFO.name}
        </p>

        <div className="mt-10 space-y-8 text-[15px] leading-[1.8] text-ink-muted sm:text-base">
          <section>
            <h2 className="font-display text-2xl font-normal text-ink">
              1. Informational Purpose &amp; No Medical Advice
            </h2>
            <p className="mt-3">
              All content on this website—including service descriptions, FAQs,
              and patient education articles—is provided for general educational
              and informational purposes only. Reading this website or
              submitting an online inquiry does not establish a
              clinician-patient relationship or constitute medical or
              psychiatric advice.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-normal text-ink">
              2. Emergency &amp; Crisis Disclaimer
            </h2>
            <p className="mt-3">
              This website and its inquiry forms are not monitored 24/7 and must
              not be used for medical or psychiatric emergencies. If you are
              experiencing a life-threatening emergency or thoughts of self-harm,
              call{" "}
              <a
                href="tel:911"
                className="font-semibold text-brand-primary underline"
              >
                911
              </a>
              , call or text{" "}
              <a
                href="tel:988"
                className="font-semibold text-brand-primary underline"
              >
                988
              </a>{" "}
              (Suicide &amp; Crisis Lifeline), or go to the nearest emergency
              department immediately.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-normal text-ink">
              3. Geographic Licensure &amp; Telehealth
            </h2>
            <p className="mt-3">
              In-person appointments are provided in {CLINIC_INFO.cityState}.
              Telehealth visits are available exclusively to patients physically
              located in states where {CLINIC_INFO.providerName} holds active
              licensure ({" "}
              {CLINIC_INFO.telehealthStates.map((s) => s.code).join(", ")}).
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-normal text-ink">
              4. Appointment Requests &amp; Cancellations
            </h2>
            <p className="mt-3">
              Submitting an online booking request indicates your preferred
              visit window and is finalized once confirmed by our clinic via
              email or phone. Please contact us promptly at{" "}
              <a
                href={CLINIC_INFO.phoneHref}
                className="font-medium text-brand-primary tabular-nums underline underline-offset-2"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>{" "}
              if you need to reschedule or cancel an appointment.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-normal text-ink">
              5. Governing Law &amp; Contact
            </h2>
            <p className="mt-3">
              These Terms of Use are governed by the laws of the State of Texas.
              For questions, please email{" "}
              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="font-medium text-brand-primary underline underline-offset-2"
              >
                {CLINIC_INFO.email}
              </a>{" "}
              or visit our{" "}
              <Link
                href="/contact"
                className="font-medium text-brand-primary underline underline-offset-2"
              >
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
