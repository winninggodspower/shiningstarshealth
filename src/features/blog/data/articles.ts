export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  coverImage: string;
  coverAlt: string;
  author: {
    name: string;
    credentials: string;
    avatar: string;
  };
  body: string[];
}

// Starter patient-education articles ready to expand or connect to MDX/CMS when additional posts are published.
export const BLOG_ARTICLES: BlogArticle[] = [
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
    author: {
      name: "Dr. Grace Amah",
      credentials: "DNP, PMHNP-BC",
      avatar: "/images/dr-grace-amah-labcoat.png",
    },
    body: [
      "Seeking an adult ADHD evaluation often starts after years of feeling behind on everyday organization, time management, or sustained focus despite strong effort.",
      "A comprehensive psychiatric evaluation goes well beyond a brief checklist. During your initial 60-minute appointment, we review developmental history, work and academic patterns, sleep, stress, and overlapping conditions such as anxiety or mood shifts.",
      "From there, we build a clear, individualized care plan—whether that includes behavioral strategies, non-stimulant or stimulant medication management, or follow-up monitoring tailored to your goals.",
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
    author: {
      name: "Dr. Grace Amah",
      credentials: "DNP, PMHNP-BC",
      avatar: "/images/dr-grace-amah-labcoat.png",
    },
    body: [
      "Deciding whether medication belongs in your mental health plan is a personal choice, and it works best when every option, benefit, and potential side effect is explained plainly.",
      "Careful medication management begins with listening—understanding your symptoms, previous treatments, medical history, and daily schedule before recommending any prescription.",
      "Ongoing 30-minute follow-ups give us space to track how you are responding, make measured adjustments when needed, and coordinate care around sleep, nutrition, and stress recovery.",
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
    author: {
      name: "Dr. Grace Amah",
      credentials: "DNP, PMHNP-BC",
      avatar: "/images/dr-grace-amah-labcoat.png",
    },
    body: [
      "Two people with similar symptoms can respond very differently to the same psychiatric medication. Part of that difference comes down to how your body metabolizes specific compounds.",
      "Pharmacogenomic testing uses a simple cheek swab to examine genetic variations linked to medication metabolism and receptor pathways.",
      "While genetic testing never replaces clinical judgment, it offers helpful context alongside your medical history so we can select well-tolerated options with greater confidence.",
    ],
  },
];
