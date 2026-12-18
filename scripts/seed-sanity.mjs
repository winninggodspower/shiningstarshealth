import { createReadStream } from "node:fs";
import path from "node:path";
import { createClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim();
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || "production";
const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION?.trim() || "2025-01-01";
const token = process.env.SANITY_API_WRITE_TOKEN?.trim();

if (!projectId || !token) {
  console.error(
    "Missing required env vars. Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN in .env before running pnpm sanity:seed.",
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token,
  useCdn: false,
});

const PUBLIC_DIR = path.join(process.cwd(), "public");

function makeKey(prefix, index) {
  return `${prefix}-${index}`;
}

function sectionsToPortableText(sections) {
  const blocks = [];
  let blockIndex = 0;

  for (const section of sections) {
    blocks.push({
      _type: "block",
      _key: makeKey("h2", blockIndex++),
      style: "h2",
      markDefs: [],
      children: [
        {
          _type: "span",
          _key: makeKey("span", blockIndex++),
          marks: [],
          text: section.heading,
        },
      ],
    });

    for (const paragraph of section.paragraphs) {
      blocks.push({
        _type: "block",
        _key: makeKey("p", blockIndex++),
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: makeKey("span", blockIndex++),
            marks: [],
            text: paragraph,
          },
        ],
      });
    }
  }

  return blocks;
}

async function uploadImage(publicRelativePath) {
  const cleanRel = publicRelativePath.replace(/^\/+/, "");
  const filePath = path.join(PUBLIC_DIR, cleanRel);
  const filename = path.basename(filePath);
  const asset = await client.assets.upload(
    "image",
    createReadStream(filePath),
    { filename },
  );
  return asset._id;
}

const CATEGORIES = [
  {
    _id: "category-primary-care-wellness",
    title: "Primary Care & Wellness",
    slug: "primary-care-wellness",
  },
  {
    _id: "category-adhd-focus",
    title: "ADHD & Focus",
    slug: "adhd-focus",
  },
  {
    _id: "category-mental-health",
    title: "Mental Health",
    slug: "mental-health",
  },
  {
    _id: "category-personalized-care",
    title: "Personalized Care",
    slug: "personalized-care",
  },
];

const STARTER_POSTS = [
  {
    _id: "post-preventive-primary-care-annual-wellness-guide",
    slug: "preventive-primary-care-annual-wellness-guide",
    title: "Why Preventive Primary Care Is the Foundation of Long-Term Health",
    excerpt:
      "How routine screenings, blood-pressure and metabolic checks, and collaborative follow-ups catch concerns early and support whole-body wellness.",
    categoryId: "category-primary-care-wellness",
    featured: true,
    publishedAt: "2026-01-15T14:00:00.000Z",
    readTime: "5 min read",
    coverImagePath: "/images/services/primary-care.jpg",
    coverAlt:
      "Sunlit private primary care consultation suite with a clinical stethoscope and blood pressure cuff on an oak desk",
    relatedServiceSlug: "primary-care",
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
    _id: "post-understanding-adult-adhd-evaluations",
    slug: "understanding-adult-adhd-evaluations",
    title: "What to Expect During a Comprehensive Adult ADHD Evaluation",
    excerpt:
      "How clinical history, executive-function screening, and differential diagnosis work together to bring clarity to your daily focus and routines.",
    categoryId: "category-adhd-focus",
    featured: false,
    publishedAt: "2026-01-10T14:00:00.000Z",
    readTime: "5 min read",
    coverImagePath: "/images/services/adhd-testing.jpg",
    coverAlt:
      "Clinician reviewing an adult ADHD evaluation on a laptop beside a stethoscope",
    relatedServiceSlug: "adhd-testing",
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
    _id: "post-medication-management-anxiety-depression",
    slug: "medication-management-anxiety-depression",
    title: "Understanding Medication Management for Anxiety and Depression",
    excerpt:
      "A calm look at how personalized psychiatric treatment plans, gentle follow-up monitoring, and whole-person support work side by side.",
    categoryId: "category-mental-health",
    featured: false,
    publishedAt: "2026-01-05T14:00:00.000Z",
    readTime: "6 min read",
    coverImagePath: "/images/services/anxiety-depression.jpg",
    coverAlt:
      "Supportive mental health clinician listening during an anxiety and depression session",
    relatedServiceSlug: "anxiety-depression",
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
    _id: "post-genetic-testing-psychiatric-medication",
    slug: "genetic-testing-psychiatric-medication",
    title: "How Genetic Testing Can Inform Psychiatric Medication Choices",
    excerpt:
      "Exploring pharmacogenomics and when genetic insights help reduce trial-and-error prescribing for depression, anxiety, and mood care.",
    categoryId: "category-personalized-care",
    featured: false,
    publishedAt: "2025-12-28T14:00:00.000Z",
    readTime: "4 min read",
    coverImagePath: "/images/services/genetic-testing.jpg",
    coverAlt:
      "3D DNA double-helix visualization representing pharmacogenomic testing for personalized psychiatric care",
    relatedServiceSlug: "genetic-testing",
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

async function ensureAuthor() {
  const authorId = "author-dr-grace-amah";
  const existing = await client.getDocument(authorId);
  if (existing) {
    console.log(`Skipped author (already exists): ${authorId}`);
    return authorId;
  }

  console.log("Uploading Dr. Grace Amah avatar...");
  const avatarAssetId = await uploadImage("/images/dr-grace-amah-labcoat.png");

  await client.createIfNotExists({
    _id: authorId,
    _type: "author",
    name: "Dr. Grace Amah",
    credentials: "DNP, PMHNP-BC, FNP",
    avatar: {
      _type: "image",
      asset: { _type: "reference", _ref: avatarAssetId },
      alt: "Dr. Grace Amah, DNP, PMHNP-BC, FNP",
    },
    bio: "Dual-certified Family Nurse Practitioner and Psychiatric Mental Health Nurse Practitioner providing evidence-based care in Houston, TX and via telehealth across 8+ states.",
  });
  console.log(`Created author: ${authorId}`);
  return authorId;
}

async function ensureCategories() {
  for (const cat of CATEGORIES) {
    const existing = await client.getDocument(cat._id);
    if (existing) {
      console.log(`Skipped category (already exists): ${cat.title}`);
      continue;
    }

    await client.createIfNotExists({
      _id: cat._id,
      _type: "category",
      title: cat.title,
      slug: { _type: "slug", current: cat.slug },
    });
    console.log(`Created category: ${cat.title}`);
  }
}

async function ensurePosts(authorId) {
  for (const post of STARTER_POSTS) {
    const existing = await client.getDocument(post._id);
    if (existing) {
      console.log(`Skipped article (already exists): ${post.slug}`);
      continue;
    }

    console.log(`Uploading cover image for: ${post.slug}...`);
    const coverAssetId = await uploadImage(post.coverImagePath);

    await client.createIfNotExists({
      _id: post._id,
      _type: "post",
      title: post.title,
      slug: { _type: "slug", current: post.slug },
      excerpt: post.excerpt,
      publishedAt: post.publishedAt,
      featured: post.featured,
      readTime: post.readTime,
      relatedServiceSlug: post.relatedServiceSlug,
      keyTakeaways: post.keyTakeaways,
      category: { _type: "reference", _ref: post.categoryId },
      author: { _type: "reference", _ref: authorId },
      coverImage: {
        _type: "image",
        asset: { _type: "reference", _ref: coverAssetId },
        alt: post.coverAlt,
      },
      body: sectionsToPortableText(post.sections),
    });
    console.log(`Created article: ${post.slug}`);
  }
}

async function main() {
  console.log(`Seeding Sanity dataset "${dataset}" on project "${projectId}"...`);
  const authorId = await ensureAuthor();
  await ensureCategories();
  await ensurePosts(authorId);
  console.log("Done seeding starter blog content.");
}

main().catch((error) => {
  console.error("Failed to seed Sanity content:", error);
  process.exit(1);
});
