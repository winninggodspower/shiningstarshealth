import { CLINIC_INFO } from "@/shared/config/clinic";

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export const SERVICE_FAQS: ServiceFaqItem[] = [
  {
    question: "How do I book an appointment?",
    answer:
      "Click any Book an Appointment button on the site to choose your service, select a date and time that works for you, and confirm your visit online.",
  },
  {
    question: "Do you accept insurance?",
    answer: `Please reach out to us at ${CLINIC_INFO.email} or call ${CLINIC_INFO.phoneDisplay} to confirm current insurance coverage, self-pay rates, or superbill options for your plan.`,
  },
  {
    question: "Are telehealth sessions available in my state?",
    answer: `Telehealth appointments are available for patients located in Texas, New York, New Mexico, Massachusetts, California, Washington, Colorado, and Connecticut. If you live elsewhere, feel free to contact us about upcoming availability.`,
  },
  {
    question: "What should I expect at my first appointment?",
    answer:
      "Your first visit is a comprehensive clinical evaluation where we review your medical and personal history, current symptoms, and goals—then build a thoughtful, individualized care plan together.",
  },
  {
    question: "Do you offer both in-person and telehealth appointments?",
    answer:
      "Yes. In-person appointments are available in Houston, Texas, and secure telehealth visits are offered across all eight licensed states.",
  },
  {
    question: "How long are appointments?",
    answer:
      "Initial evaluations typically last 60 minutes to allow unhurried conversation, while follow-up appointments are generally 30 minutes.",
  },
];
