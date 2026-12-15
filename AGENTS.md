<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Product Overview

Shining Stars Healthcare Services (`shiningstarshealth.com`) is a modern psychiatric mental health and general wellness practice led by Dr. Grace Amah, DNP, PMHNP-BC, FNP, MSN.

The website serves patients seeking compassionate, evidence-based medical and psychiatric care—both in-person in Houston, Texas and via telehealth across 8+ US states (TX, NY, NM, MA, CA, WA, CO, CT). Visitors can learn about clinical services and treated conditions, review Dr. Amah's credentials and clinical background, read patient education articles, reach out securely with inquiries, and book appointments online.

The platform is built from scratch with Next.js (App Router) and TypeScript to deliver a clean, clinical, accessible, and human-centered healthcare experience with fast performance, trustworthy visual hierarchy, and streamlined appointment scheduling.

# Core Features

- Clinical practice landing experience with immediate trust signals and clear booking CTAs
- Comprehensive medical & psychiatric service catalog (ADHD Testing, Weight Loss Management, Vitamin Infusion, Primary Care, Psychiatry Services, Genetic Testing, Anxiety & Depression) and treated-conditions guide
- Provider biography, board certifications, education, and clinical experience timeline
- Multi-state telehealth coverage overview and interactive FAQs
- Streamlined online appointment booking and payment integration (replacing Wix Bookings)
- Health & mental wellness blog / patient education articles (MDX or lightweight headless CMS)
- Validated, HIPAA-conscious contact & inquiry workflow (replacing Wix CRM / Velo forms)
- Accessible, responsive desktop and mobile experience with proper SEO metadata, dynamic sitemap, and legal/compliance pages (Privacy Policy, Terms of Use, Crisis/988 notice)

# Scalable Folder Structure

Use a feature-first structure.

```text
src/
  app/                    # Next.js routes, layouts, metadata, sitemap, route handlers
  features/
    booking/              # Example feature (API/actions, UI, hooks, data/types)
      api/
      components/
      hooks/
      types/
    services/             # Service catalog, conditions, telehealth coverage, FAQs
    blog/                 # Blog listing, article rendering, MDX/CMS loader
    contact/              # Contact form, validation, email/inquiry route handling
    about/                # Clinician profile, credentials, education, timeline
  shared/
    ui/                   # Reusable UI primitives (shadcn/ui, buttons, cards, badges, accordions)
    lib/                  # Generic helpers (formatting, validation, SEO metadata, utils)
    config/               # Site-wide constants (clinic info, navigation, states, hours)
  components/             # Global layout components (Header, MobileNav, Footer, CrisisBanner)
```

## Scaling Rules (short)

- Keep route files in `src/app` thin; move domain UI and business logic into `src/features/*`.
- If code is reused across features, move it to `src/shared/*`.
- Keep global chrome (navigation, footer, page shells) in `src/components/*`.
- Prefer small feature-scoped data modules, Server Actions/Route Handlers, and TypeScript types.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
