import { Clock, ShieldCheck, Video } from "lucide-react";
import Image from "next/image";
import { CLINIC_INFO } from "@/shared/config/clinic";
import { cn } from "@/shared/lib/utils";
import { StethoscopeButton } from "@/shared/ui/button";
import {
  FloatingBadgeReveal,
  PortraitReveal,
} from "@/shared/ui/portrait-reveal";

/** Two-column overview of 8-state telehealth coverage paired with warm telehealth photography. */
export function TelehealthSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <div className="max-w-xl">
            <h2 className="font-display text-[1.875rem] font-normal leading-[1.2] tracking-[-0.015em] text-ink sm:text-[2.375rem]">
              Care from anywhere
            </h2>
            <p className="mt-4 text-[15px] leading-[1.75] text-ink-muted sm:text-base">
              Whether you prefer to meet in person in Houston, Texas or connect
              from home through secure video visits, you receive the same
              unhurried, evidence-based clinical attention across eight licensed
              US states.
            </p>

            <div className="mt-7">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                Licensed in 8 US States
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {CLINIC_INFO.telehealthStates.map((state) => {
                  const isTexas = state.code === "TX";

                  return (
                    <li
                      key={state.code}
                      className={cn(
                        "rounded-full border px-3.5 py-1.5 text-xs font-medium sm:text-[13px]",
                        isTexas
                          ? "border-brand-primary/25 bg-brand-cyan-soft/75 font-semibold text-brand-primary-dark"
                          : "border-border bg-surface-subtle text-ink-muted",
                      )}
                    >
                      {isTexas ? `${state.name} · In-Person & Video` : state.name}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-ink-subtle">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck
                  className="h-4 w-4 text-brand-primary"
                  strokeWidth={2}
                />
                HIPAA-conscious video visits
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock
                  className="h-4 w-4 text-brand-primary"
                  strokeWidth={2}
                />
                60-min initial · 30-min follow-up
              </span>
            </div>

            <div className="mt-8">
              <StethoscopeButton href="/book">
                Book a Telehealth Session
              </StethoscopeButton>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-lg overflow-visible lg:max-w-none">
            <PortraitReveal>
              <div className="relative aspect-[4/3.1] w-full overflow-hidden rounded-[2rem] border border-brand-primary/10 bg-surface-subtle shadow-[0_24px_60px_-28px_rgba(10,77,104,0.22)]">
                <Image
                  src="/images/services/telehealth-care.jpg"
                  alt="Patient comfortably attending a private telehealth video appointment from a bright home living room"
                  fill
                  sizes="(max-width: 1024px) 95vw, 46vw"
                  className="object-cover"
                />
              </div>
            </PortraitReveal>

            <FloatingBadgeReveal
              delay={0.18}
              className="absolute bottom-5 left-4 z-10 inline-flex items-center gap-3 rounded-2xl border border-border/80 bg-white px-4 py-3 shadow-[0_12px_32px_-10px_rgba(15,23,42,0.14)] sm:-left-5"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-cyan-soft text-brand-primary">
                <Video className="h-4 w-4" strokeWidth={2} />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-xs font-semibold text-ink">
                  Secure Video Visits
                </span>
                <span className="mt-0.5 text-[11px] text-ink-subtle">
                  Private care from home
                </span>
              </span>
            </FloatingBadgeReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
