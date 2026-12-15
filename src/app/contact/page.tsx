import type { Metadata } from "next";
import { ContactForm } from "@/features/contact/components/contact-form";
import { ContactInfo } from "@/features/contact/components/contact-info";
import { LocationSection } from "@/features/contact/components/location-section";
import { CLINIC_INFO } from "@/shared/config/clinic";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${CLINIC_INFO.name} by phone (${CLINIC_INFO.phoneDisplay}), email, or online inquiry for appointments, primary care, wellness services, or telehealth across 8 states.`,
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-cyan-soft/45 via-white to-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl">
            <h1 className="font-display text-[2rem] font-normal leading-[1.2] tracking-[-0.015em] text-ink sm:text-[2.625rem] lg:text-[2.875rem]">
              Get in touch
            </h1>
            <p className="mt-4 text-[15px] leading-[1.75] text-ink-muted sm:text-base">
              Have a question about our services, insurance, or scheduling an
              appointment? Reach out below and we&apos;ll respond within 1–2
              business days.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-10 pb-20 sm:py-12 sm:pb-24">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-10 lg:px-8">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
          <div className="lg:col-span-5">
            <ContactInfo />
          </div>
        </div>
      </section>

      <LocationSection />
    </>
  );
}
