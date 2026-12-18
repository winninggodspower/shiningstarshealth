import { AboutSection } from "@/features/home/components/about-section";
import { BookingStepsSection } from "@/features/home/components/booking-steps-section";
import { HeroSection } from "@/features/home/components/hero-section";
import { InsightsSection } from "@/features/home/components/insights-section";
import { ServicesSection } from "@/features/home/components/services-section";
import { TestimonialsSection } from "@/features/home/components/testimonials-section";
import { TrustStrip } from "@/features/home/components/trust-strip";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <ServicesSection />
      <AboutSection />
      <BookingStepsSection />
      <TestimonialsSection />
      <InsightsSection />
    </>
  );
}
