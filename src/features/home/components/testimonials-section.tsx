import { Quote, Star } from "lucide-react";
import { cn } from "@/shared/lib/utils";

type TestimonialTone = "cyan" | "plum" | "magenta";

interface PatientTestimonial {
  name: string;
  initials: string;
  location: string;
  service: string;
  quote: string;
  tone: TestimonialTone;
}

// TODO: Replace these 3 sample patient testimonials with verified patient reviews before launch.
const PATIENT_TESTIMONIALS: PatientTestimonial[] = [
  {
    name: "Jennifer M.",
    initials: "JM",
    location: "Houston, TX",
    service: "Psychiatry & ADHD Care",
    quote:
      "Dr. Amah listened with genuine patience from our very first session. She explained every part of my evaluation clearly and helped build a treatment plan that actually fits my daily life.",
    tone: "cyan",
  },
  {
    name: "David K.",
    initials: "DK",
    location: "New York, NY",
    service: "Telehealth Psychiatry",
    quote:
      "Having consistent telehealth appointments without feeling rushed made all the difference. Scheduling was effortless, and I always feel respected and supported during follow-ups.",
    tone: "plum",
  },
  {
    name: "Amanda L.",
    initials: "AL",
    location: "Santa Fe, NM",
    service: "Anxiety & Depression Care",
    quote:
      "I used to feel overwhelmed trying to navigate mental health care on my own. Dr. Amah takes a calm, thoughtful approach that brings real clarity and steady progress.",
    tone: "magenta",
  },
];

const AVATAR_TONES: Record<TestimonialTone, string> = {
  cyan: "bg-brand-cyan-soft text-brand-primary",
  plum: "bg-brand-plum-soft text-brand-plum",
  magenta: "bg-brand-magenta-soft text-brand-magenta",
};

/** Editorial patient testimonials grid showcasing calm, personal clinical care. */
export function TestimonialsSection() {
  return (
    <section className="border-t border-border/70 bg-surface-subtle py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-[1.875rem] font-normal leading-[1.2] tracking-[-0.015em] text-ink sm:text-[2.375rem]">
            What my patients say
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-muted sm:text-base">
            Real experiences from people who chose to begin their mental health
            journey with me.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PATIENT_TESTIMONIALS.map((item) => (
            <figure
              key={item.name}
              className="flex flex-col justify-between rounded-2xl border border-border/80 bg-white p-7 shadow-[0_14px_34px_-26px_rgba(15,23,42,0.14)] sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-1"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className="h-4 w-4 fill-brand-cyan text-brand-cyan"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <Quote
                    className="h-6 w-6 text-brand-cyan/30"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>

                <blockquote className="mt-5 text-[15px] leading-[1.75] text-ink-muted">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-7 flex items-center gap-3.5 border-t border-border/60 pt-5">
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
                    AVATAR_TONES[item.tone],
                  )}
                >
                  {item.initials}
                </span>

                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink">{item.name}</p>
                  <p className="truncate text-xs text-ink-subtle">
                    {item.location} · {item.service}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-ink-subtle">
          Confidential, HIPAA-compliant care · In-person in Houston, TX &amp;
          telehealth across TX, NY, NM, MA, CA, WA, CO &amp; CT
        </p>
      </div>
    </section>
  );
}
