import type { Metadata } from "next";
import { ConditionsSection } from "@/features/services/components/conditions-section";
import { ServicesCatalog } from "@/features/services/components/services-catalog";
import { ServicesFaq } from "@/features/services/components/services-faq";
import { ServicesHero } from "@/features/services/components/services-hero";
import { TelehealthSection } from "@/features/services/components/telehealth-section";
import { CLINIC_INFO } from "@/shared/config/clinic";

export const metadata: Metadata = {
  title: "Services",
  description: `Explore primary care, weight loss management, vitamin infusion, ADHD testing, genetic testing, and psychiatric services at ${CLINIC_INFO.name} — in person in Houston, TX and via telehealth across 8 states.`,
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesCatalog />
      <ConditionsSection />
      <TelehealthSection />
      <ServicesFaq />
    </>
  );
}
