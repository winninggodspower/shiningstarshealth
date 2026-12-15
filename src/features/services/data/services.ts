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
    slug: "primary-care",
    title: "Primary Care",
    description:
      "Your foundation for preventative medicine, covering diagnostic screenings, illness management, routine examinations, and holistic wellbeing protocols.",
    careFormat: "In-Person · Houston, TX",
    visitLength: "Preventive exams · Screenings · Ongoing care",
    accent: "cyan",
    featured: true,
    image: "/images/services/primary-care.jpg",
    imageAlt:
      "Bright, welcoming primary care consultation suite with a clinical stethoscope and blood pressure cuff on a warm oak desk",
  },
  {
    slug: "weight-loss-management",
    title: "Weight Loss Management",
    description:
      "Evidence-based nutritional counseling, clinical parameters tracking, and custom programs built to help you sustainably reach your health metrics.",
    careFormat: "In-Person & Telehealth",
    accent: "magenta",
    image: "/images/services/weight-loss-management.jpg",
    imageAlt:
      "Active patient exercising as part of a medically guided weight management program",
  },
  {
    slug: "vitamin-infusion",
    title: "Vitamin Infusion",
    description:
      "Targeted intravenous hydration formulations designed to maximize systemic absorption, boost immune response, and elevate energy efficiency.",
    careFormat: "In-Person · Houston, TX",
    accent: "plum",
    image: "/images/services/vitamin-infusion.jpg",
    imageAlt:
      "Sunlit medical IV hydration suite with comfortable recliner chair and sterile IV infusion stand",
  },
  {
    slug: "adhd-testing",
    title: "ADHD Testing",
    description:
      "Comprehensive evaluations and clinical insights to precisely understand attentional focus, executive function, and behavioral patterns.",
    careFormat: "In-Person & Telehealth",
    accent: "cyan",
    image: "/images/services/adhd-testing.jpg",
    imageAlt:
      "Clinician conducting an ADHD and executive function assessment with laptop and stethoscope",
  },
  {
    slug: "genetic-testing",
    title: "Genetic Testing",
    description:
      "Gain insights into how your genetics may influence your mental health and medication response.",
    careFormat: "In-Person & Telehealth",
    accent: "magenta",
    image: "/images/services/genetic-testing.jpg",
    imageAlt:
      "3D DNA double-helix visualization representing pharmacogenomic genetic testing",
  },
  {
    slug: "psychiatry-services",
    title: "Psychiatry Services",
    description:
      "Compassionate evaluation, diagnosis, and medical management options providing tailored solutions for mental health balance and stability.",
    careFormat: "In-Person & Telehealth",
    visitLength: "60-min initial · 30-min follow-up",
    accent: "plum",
    image: "/images/services/psychiatry-services.jpg",
    imageAlt:
      "Calm, sunlit psychiatric consultation room with comfortable cream armchairs and warm wood accents",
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
