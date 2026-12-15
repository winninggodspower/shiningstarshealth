import type { Metadata } from "next";
import Link from "next/link";
import { CLINIC_INFO } from "@/shared/config/clinic";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Website privacy practices and patient inquiry handling at ${CLINIC_INFO.name}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <article className="bg-white py-16 sm:py-22">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-[2rem] font-normal leading-[1.2] tracking-[-0.015em] text-ink sm:text-[2.625rem]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-ink-subtle">
          Last updated: December 2026 · {CLINIC_INFO.name}
        </p>

        <div className="mt-10 space-y-8 text-[15px] leading-[1.8] text-ink-muted sm:text-base">
          <section>
            <h2 className="font-display text-2xl font-normal text-ink">
              1. Scope of This Website Policy
            </h2>
            <p className="mt-3">
              This Privacy Policy describes how {CLINIC_INFO.name} handles
              general contact and scheduling information submitted through{" "}
              <span className="font-medium text-ink">
                shiningstarshealth.com
              </span>
              . Clinical health records and protected health information (PHI)
              are governed separately by our formal Notice of Privacy Practices
              under HIPAA once you become an established patient.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-normal text-ink">
              2. Information You Voluntarily Provide
            </h2>
            <p className="mt-3">
              When you submit a contact inquiry or appointment request online,
              we collect only the details you enter—such as your name, email
              address, phone number, preferred service, state of location, and
              brief scheduling notes—solely to respond to your inquiry or
              coordinate your visit.
            </p>
            <p className="mt-3">
              Please avoid entering detailed medical records, diagnoses, or
              urgent clinical symptoms into public website forms. Clinical
              intake is collected through private, patient-authorized channels.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-normal text-ink">
              3. How We Use and Protect Your Information
            </h2>
            <p className="mt-3">
              We do not sell, rent, or trade your personal information to third
              parties. Inquiry and booking details are used exclusively for
              patient communication, appointment coordination, and practice
              operations.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-normal text-ink">
              4. External Links &amp; Scheduling Tools
            </h2>
            <p className="mt-3">
              Certain scheduling or map features may connect with trusted
              third-party providers (such as Google Maps or Cal.com when
              enabled). Those services process technical request data under
              their respective privacy policies.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-normal text-ink">
              5. Questions or Privacy Requests
            </h2>
            <p className="mt-3">
              If you have questions about this policy or wish to update or
              remove inquiry details you sent through this website, please email{" "}
              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="font-medium text-brand-primary underline underline-offset-2"
              >
                {CLINIC_INFO.email}
              </a>
              , call{" "}
              <a
                href={CLINIC_INFO.phoneHref}
                className="font-medium text-brand-primary tabular-nums underline underline-offset-2"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>
              , or visit our{" "}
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
