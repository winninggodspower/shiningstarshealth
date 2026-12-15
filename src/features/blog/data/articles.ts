export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  coverImage: string;
  coverAlt: string;
  relatedServiceSlug: string;
  author: {
    name: string;
    credentials: string;
    avatar: string;
  };
  keyTakeaways: string[];
  sections: ArticleSection[];
}

// Starter patient-education articles ready to expand or connect to MDX/CMS when additional posts are published.
export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "preventive-primary-care-annual-wellness-guide",
    title: "Why Preventive Primary Care Is the Foundation of Long-Term Health",
    excerpt:
      "How routine screenings, blood-pressure and metabolic checks, and collaborative follow-ups catch concerns early and support whole-body wellness.",
    category: "Primary Care & Wellness",
    readTime: "5 min read",
    coverImage: "/images/services/primary-care.jpg",
    coverAlt:
      "Sunlit private primary care consultation suite with a clinical stethoscope and blood pressure cuff on an oak desk",
    relatedServiceSlug: "primary-care",
    author: {
      name: "Dr. Grace Amah",
      credentials: "DNP, PMHNP-BC, FNP",
      avatar: "/images/dr-grace-amah-labcoat.png",
    },
    keyTakeaways: [
      "Annual wellness exams establish your personal baseline before symptoms ever appear.",
      "Preventive lab screenings connect metabolic, cardiovascular, sleep, and emotional health.",
      "Coordinated primary care helps simplify referrals, medications, and sustainable habits.",
    ],
    sections: [
      {
        heading: "Looking beyond sick visits",
        paragraphs: [
          "Many people only schedule a primary care visit when something feels acutely wrong—a lingering infection, elevated blood pressure, or sudden fatigue. While prompt treatment for illness matters, preventive primary care works best when we meet before a small shift turns into a chronic concern.",
          "An unhurried wellness examination creates space to review family history, daily nutrition, sleep patterns, stress load, and routine lab markers together in one cohesive conversation.",
        ],
      },
      {
        heading: "What routine preventive screenings reveal",
        paragraphs: [
          "Simple baseline checks—such as blood pressure trends, metabolic and lipid panels, thyroid screening, and nutritional markers—give us objective clarity over how your body is adapting year to year.",
          "When subtle changes show up early, adjustments are often gentler, more practical, and easier to sustain over time.",
        ],
      },
      {
        heading: "Connecting physical health and mental wellbeing",
        paragraphs: [
          "Physical and emotional health rarely operate in separate silos. Thyroid imbalances, vitamin deficiencies, and disrupted sleep frequently mirror or worsen anxiety, low mood, and brain fog.",
          "As a dual-certified Family Nurse Practitioner and Psychiatric Mental Health Nurse Practitioner, my goal is to look at your complete health picture so nothing important gets overlooked.",
        ],
      },
    ],
  },
  {
    slug: "understanding-adult-adhd-evaluations",
    title: "What to Expect During a Comprehensive Adult ADHD Evaluation",
    excerpt:
      "How clinical history, executive-function screening, and differential diagnosis work together to bring clarity to your daily focus and routines.",
    category: "ADHD & Focus",
    readTime: "5 min read",
    coverImage: "/images/services/adhd-testing.jpg",
    coverAlt:
      "Clinician reviewing an adult ADHD evaluation on a laptop beside a stethoscope",
    relatedServiceSlug: "adhd-testing",
    author: {
      name: "Dr. Grace Amah",
      credentials: "DNP, PMHNP-BC, FNP",
      avatar: "/images/dr-grace-amah-labcoat.png",
    },
    keyTakeaways: [
      "A thorough adult ADHD evaluation looks far beyond a quick 5-minute questionnaire.",
      "We review childhood patterns, daily executive function, sleep, and overlapping stressors.",
      "Treatment plans are customized—combining practical structure with medication only when appropriate.",
    ],
    sections: [
      {
        heading: "Why adults seek clarity later in life",
        paragraphs: [
          "Seeking an adult ADHD evaluation often starts after years of feeling behind on everyday organization, time management, or sustained focus despite strong effort.",
          "Many high-achieving adults compensate quietly for years until added career, family, or academic demands overwhelm the coping strategies they built earlier in life.",
        ],
      },
      {
        heading: "Inside your 60-minute diagnostic visit",
        paragraphs: [
          "A comprehensive evaluation goes well beyond a brief checklist. During your initial 60-minute appointment, we walk through developmental history, work and academic patterns, sleep quality, medical factors, and overlapping conditions such as anxiety or mood shifts.",
          "That careful differential assessment ensures we understand what is truly driving your focus challenges before recommending next steps.",
        ],
      },
      {
        heading: "Building a practical care plan",
        paragraphs: [
          "From there, we design a clear, individualized plan—whether that includes structured behavioral routines, non-stimulant or stimulant medication management, or ongoing follow-up monitoring tailored to your goals.",
        ],
      },
    ],
  },
  {
    slug: "medication-management-anxiety-depression",
    title: "Understanding Medication Management for Anxiety and Depression",
    excerpt:
      "A calm look at how personalized psychiatric treatment plans, gentle follow-up monitoring, and whole-person support work side by side.",
    category: "Mental Health",
    readTime: "6 min read",
    coverImage: "/images/services/anxiety-depression.jpg",
    coverAlt:
      "Supportive mental health clinician listening during an anxiety and depression session",
    relatedServiceSlug: "anxiety-depression",
    author: {
      name: "Dr. Grace Amah",
      credentials: "DNP, PMHNP-BC, FNP",
      avatar: "/images/dr-grace-amah-labcoat.png",
    },
    keyTakeaways: [
      "Medication decisions are always collaborative, never rushed or one-size-fits-all.",
      "We evaluate medical history, past treatment responses, and daily routine before prescribing.",
      "Consistent 30-minute follow-ups allow measured adjustments as your needs evolve.",
    ],
    sections: [
      {
        heading: "Starting with an honest conversation",
        paragraphs: [
          "Deciding whether medication belongs in your care plan is a deeply personal choice, and it works best when every option, expected timeline, and potential side effect is explained plainly.",
          "Careful medication management begins with listening—understanding your symptoms, previous treatments, medical history, and daily schedule before recommending any prescription.",
        ],
      },
      {
        heading: "Why gradual follow-up matters",
        paragraphs: [
          "Most psychiatric medications work gradually over several weeks rather than overnight. Having predictable, attentive check-ins prevents guesswork and lets us measure genuine progress in sleep, steadiness, and daily energy.",
        ],
      },
      {
        heading: "Pairing medical care with everyday support",
        paragraphs: [
          "Ongoing 30-minute follow-ups give us space to track how you are responding, make thoughtful adjustments when needed, and coordinate care around therapy, sleep hygiene, nutrition, and stress recovery.",
        ],
      },
    ],
  },
  {
    slug: "genetic-testing-psychiatric-medication",
    title: "How Genetic Testing Can Inform Psychiatric Medication Choices",
    excerpt:
      "Exploring pharmacogenomics and when genetic insights help reduce trial-and-error prescribing for depression, anxiety, and mood care.",
    category: "Personalized Care",
    readTime: "4 min read",
    coverImage: "/images/services/genetic-testing.jpg",
    coverAlt:
      "3D DNA strand representing pharmacogenomic testing for personalized psychiatric care",
    relatedServiceSlug: "genetic-testing",
    author: {
      name: "Dr. Grace Amah",
      credentials: "DNP, PMHNP-BC, FNP",
      avatar: "/images/dr-grace-amah-labcoat.png",
    },
    keyTakeaways: [
      "Pharmacogenomic testing looks at how your body metabolizes specific medications.",
      "Testing uses a quick, painless cheek swab with results reviewed together in session.",
      "Genetic context guides clinical judgment alongside—never in place of—your full history.",
    ],
    sections: [
      {
        heading: "Why people respond differently to the same prescription",
        paragraphs: [
          "Two people with similar symptoms can respond very differently to the exact same psychiatric medication. Part of that difference comes down to inherited enzymes that govern how quickly or slowly your body clears specific compounds.",
        ],
      },
      {
        heading: "What a pharmacogenomic test measures",
        paragraphs: [
          "Pharmacogenomic testing uses a simple cheek swab to examine genetic variations linked to medication metabolism and receptor pathways—helping identify options more likely to be well tolerated at standard doses.",
        ],
      },
      {
        heading: "Combining genetic insights with clinical judgment",
        paragraphs: [
          "While genetic testing never replaces a careful psychiatric evaluation, it provides valuable context alongside your medical history—especially if you have experienced unwanted side effects or limited relief from past medications.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((article) => article.slug === slug);
}

export function getBlogCategories(): string[] {
  return Array.from(new Set(BLOG_ARTICLES.map((article) => article.category)));
}
