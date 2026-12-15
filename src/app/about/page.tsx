import type { Metadata } from "next";
import { ApproachSection } from "@/features/about/components/approach-section";
import { ClinicianStory } from "@/features/about/components/clinician-story";
import { EducationSection } from "@/features/about/components/education-section";
import { ExperienceTimeline } from "@/features/about/components/experience-timeline";
import { PracticeHero } from "@/features/about/components/practice-hero";
import { CLINIC_INFO } from "@/shared/config/clinic";

export const metadata: Metadata = {
  title: "About Dr. Grace Amah",
  description: `Learn about ${CLINIC_INFO.name}, led by ${CLINIC_INFO.providerName} (${CLINIC_INFO.providerCredentials}), including her education, clinical career, and approach to whole-person and psychiatric care.`,
};

export default function AboutPage() {
  return (
    <>
      <PracticeHero />
      <ClinicianStory />
      <EducationSection />
      <ExperienceTimeline />
      <ApproachSection />
    </>
  );
}
