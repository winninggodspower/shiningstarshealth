"use client";

import {
  Activity,
  Building2,
  Globe,
  HeartPulse,
  Monitor,
  ShieldCheck,
  Stethoscope,
  Video,
  type LucideIcon,
} from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { WORK_HISTORY } from "@/features/about/data/clinician";
import { cn } from "@/shared/lib/utils";

const ROLE_ICONS: LucideIcon[] = [
  ShieldCheck,
  Monitor,
  Globe,
  Building2,
  Video,
  HeartPulse,
  Stethoscope,
  Activity,
];

const PRIOR_ICON_TONES = [
  "bg-brand-plum-soft text-brand-plum ring-1 ring-brand-plum/20",
  "bg-brand-cyan-soft text-brand-primary ring-1 ring-brand-primary/20",
  "bg-brand-magenta-soft text-brand-magenta ring-1 ring-brand-magenta/20",
] as const;

/** Centered, logo-branded career timeline with a live scroll-drawn plum-to-cyan spine. */
export function ExperienceTimeline() {
  const timelineRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section className="border-t border-border/70 bg-surface-subtle py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-[1.875rem] font-normal leading-[1.2] tracking-[-0.015em] text-ink sm:text-[2.25rem]">
            My Professional Journey
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-muted sm:text-base">
            Over a decade of clinical experience across psychiatric, primary
            care, and telehealth settings.
          </p>
        </div>

        <div ref={timelineRef} className="relative mx-auto mt-14 max-w-3xl">
          <div
            aria-hidden="true"
            className="absolute top-5 bottom-5 left-[19px] w-[2px] rounded-full bg-border/80"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY }}
            className="absolute top-5 bottom-5 left-[19px] w-[2px] origin-top rounded-full bg-gradient-to-b from-brand-plum via-brand-primary to-brand-cyan"
          />

          <ol className="space-y-6">
            {WORK_HISTORY.map((item, index) => {
              const Icon = ROLE_ICONS[index % ROLE_ICONS.length];
              const priorTone =
                PRIOR_ICON_TONES[index % PRIOR_ICON_TONES.length];

              return (
                <li
                  key={`${item.organization}-${item.period}`}
                  className="group relative flex items-start gap-5 sm:gap-6"
                >
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0.72, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 20,
                    }}
                    className={cn(
                      "relative z-10 mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-4 ring-surface-subtle transition-transform duration-300 group-hover:scale-110",
                      item.current
                        ? "bg-brand-plum text-white shadow-[0_6px_18px_-6px_rgba(128,72,152,0.55)]"
                        : priorTone,
                    )}
                  >
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                  </motion.span>

                  <motion.article
                    initial={{
                      opacity: 0,
                      x: -16,
                      y: 14,
                      filter: "blur(3px)",
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                      y: 0,
                      filter: "blur(0px)",
                    }}
                    whileHover={{ x: 6, y: -2 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                      x: { type: "spring", stiffness: 360, damping: 26 },
                      y: { type: "spring", stiffness: 360, damping: 26 },
                    }}
                    className="flex-1 rounded-2xl border border-border/80 bg-white p-5 shadow-[0_10px_28px_-22px_rgba(15,23,42,0.16)] transition-[border-color,box-shadow] duration-300 group-hover:border-brand-plum/35 group-hover:shadow-[0_18px_38px_-22px_rgba(128,72,152,0.24)] sm:p-6"
                  >
                    <h3 className="font-display text-lg font-medium leading-snug text-ink transition-colors duration-200 group-hover:text-brand-primary sm:text-[19px]">
                      {item.role}
                    </h3>

                    <p className="mt-1 text-sm font-medium text-brand-plum">
                      {item.organization} — {item.location}
                    </p>

                    <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                      {item.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 ring-1 ring-emerald-200">
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                            aria-hidden="true"
                          />
                          Current
                        </span>
                      )}

                      <span className="rounded-full bg-surface-subtle px-2.5 py-0.5 text-[11px] font-medium text-ink-muted ring-1 ring-border/80 tabular-nums">
                        {item.period}
                      </span>

                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>

                      <span className="text-xs font-medium text-ink-subtle">
                        {item.mode}
                      </span>
                    </div>
                  </motion.article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
