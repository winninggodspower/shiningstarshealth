import type { Metadata } from "next";
import { BookingFlow } from "@/features/booking/components/booking-flow";
import {
  getBookableService,
  getClinicTodayISO,
} from "@/features/booking/lib/booking-config";
import { CLINIC_INFO } from "@/shared/config/clinic";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description: `Schedule an in-person or telehealth appointment with ${CLINIC_INFO.providerName} at ${CLINIC_INFO.name} in Houston, TX or across 8 US states.`,
};

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const matched = service ? getBookableService(service) : undefined;
  const todayIso = getClinicTodayISO();
  const legacyCalUsername =
    process.env.NEXT_PUBLIC_CAL_USERNAME?.trim() || undefined;
  const calInitialUrl =
    process.env.NEXT_PUBLIC_CAL_INITIAL_URL?.trim() ||
    (legacyCalUsername ? `https://cal.com/${legacyCalUsername}` : undefined);
  const calFollowUpUrl =
    process.env.NEXT_PUBLIC_CAL_FOLLOWUP_URL?.trim() || undefined;

  return (
    <>
      <section className="bg-gradient-to-b from-brand-cyan-soft/45 via-white to-white py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl">
            <h1 className="font-display text-[2rem] font-normal leading-[1.2] tracking-[-0.015em] text-ink sm:text-[2.625rem] lg:text-[2.875rem]">
              Schedule your appointment
            </h1>
            <p className="mt-4 text-[15px] leading-[1.75] text-ink-muted sm:text-base">
              Choose your service, care format, and preferred Central Time
              window with {CLINIC_INFO.providerName}.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white pb-20 sm:pb-24">
        <BookingFlow
          initialServiceSlug={matched?.slug}
          todayIso={todayIso}
          calInitialUrl={calInitialUrl}
          calFollowUpUrl={calFollowUpUrl}
        />
      </section>
    </>
  );
}
