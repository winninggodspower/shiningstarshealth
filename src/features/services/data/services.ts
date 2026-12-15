export type ServiceAccent = "cyan" | "plum" | "magenta";

export interface ClinicalService {
  slug: string;
  title: string;
  description: string;
  careFormat: string;
  visitLength?: string;
  accent: ServiceAccent;
  featured?: boolean;
  image: string;
  imageAlt: string;
}

export const CLINICAL_SERVICES: ClinicalService[] = [
  {
    slug: "psychiatry-services",
    title: "Psychiatry Services",
    description:
      "Compassionate evaluation, diagnosis, and evidence-based medication management tailored to help you restore balance, clarity, and lasting mental wellness.",
    careFormat: "In-Person & Telehealth",
    visitLength: "60-min initial · 30-min follow-up",
    accent: "cyan",
    featured: true,
    image: "/images/services/psychiatry-services.jpg",
    imageAlt:
      "Calm, sunlit psychiatric consultation room with comfortable cream armchairs and warm wood accents",
  },
  {
    slug: "adhd-testing",
    title: "ADHD Testing",
    description:
      "Comprehensive evaluations and clinical insights to understand attentional focus, executive function, and daily behavioral patterns.",
    careFormat: "In-Person & Telehealth",
    accent: "plum",
    image: "/images/services/adhd-testing.jpg",
    imageAlt:
      "Clinician conducting an ADHD and executive function assessment with laptop and stethoscope",
  },
  {
    slug: "anxiety-depression",
    title: "Anxiety & Depression",
    description:
      "Individualized psychiatric care and therapeutic support for generalized anxiety, panic, mood disorders, and depression.",
    careFormat: "In-Person & Telehealth",
    accent: "cyan",
    image: "/images/services/anxiety-depression.jpg",
    imageAlt:
      "Patient speaking with a supportive mental health clinician during an evaluation session",
  },
  {
    slug: "primary-care",
    title: "Primary Care",
    description:
      "Preventative medicine covering diagnostic screenings, acute and chronic illness management, routine exams, and whole-body wellbeing.",
    careFormat: "In-Person · Houston, TX",
    accent: "magenta",
    image: "/images/services/primary-care.jpg",
    imageAlt:
      "Clinician in protective gloves providing attentive preventative primary care",
  },
  {
    slug: "weight-loss-management",
    title: "Weight Loss Management",
    description:
      "Evidence-based nutritional guidance, clinical parameter tracking, and personalized medical programs built for sustainable health outcomes.",
    careFormat: "In-Person & Telehealth",
    accent: "cyan",
    image: "/images/services/weight-loss-management.jpg",
    imageAlt:
      "Active patient exercising as part of a medically guided weight management program",
  },
  {
    slug: "vitamin-infusion",
    title: "Vitamin Infusion",
    description:
      "Targeted intravenous hydration formulations designed to support systemic absorption, immune resilience, and daily energy.",
    careFormat: "In-Person · Houston, TX",
    accent: "plum",
    image: "/images/services/vitamin-infusion.jpg",
    imageAlt:
      "Sunlit medical IV hydration suite with comfortable recliner chair and sterile IV infusion stand",
  },
  {
    slug: "genetic-testing",
    title: "Genetic Testing",
    description:
      "Pharmacogenomic insights into how your genetics may influence mental health treatment and individual medication response.",
    careFormat: "In-Person & Telehealth",
    accent: "magenta",
    image: "/images/services/genetic-testing.jpg",
    imageAlt:
      "3D DNA double-helix visualization representing pharmacogenomic genetic testing",
  },
];

export const TREATED_CONDITIONS = [
  "ADHD",
  "Anxiety",
  "Depression",
  "Bipolar Disorder",
  "PTSD",
  "Schizophrenia",
  "Personality Disorders",
  "Psychotic Disorders",
  "OCD",
  "Insomnia",
  "Addiction & Substance Use",
  "Trauma",
  "Panic Disorder",
  "Mood Disorders",
  "Social Anxiety",
  "Grief & Loss",
] as const;
