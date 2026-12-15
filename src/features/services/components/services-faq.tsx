"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { SERVICE_FAQS } from "@/features/services/data/faqs";
import { cn } from "@/shared/lib/utils";

/** Accessible interactive FAQ accordion for /services. */
export function ServicesFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-t border-border/70 bg-surface-subtle py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-display text-[1.875rem] font-normal leading-[1.2] tracking-[-0.015em] text-ink sm:text-[2.375rem]">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-muted sm:text-base">
            Clear answers on scheduling, insurance questions, telehealth states,
            and what to expect at your first visit.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {SERVICE_FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            const triggerId = `faq-trigger-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <div
                key={item.question}
                className={cn(
                  "overflow-hidden rounded-2xl border bg-white transition-colors duration-200",
                  isOpen
                    ? "border-brand-primary/35 shadow-[0_12px_30px_-24px_rgba(11,126,163,0.28)]"
                    : "border-border/80 hover:border-brand-primary/25",
                )}
              >
                <h3>
                  <button
                    type="button"
                    id={triggerId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-primary"
                  >
                    <span className="font-display text-lg font-medium leading-snug text-ink">
                      {item.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "h-5 w-5 shrink-0 text-brand-primary transition-transform duration-300",
                        isOpen && "rotate-180",
                      )}
                      strokeWidth={1.9}
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-border/60 px-6 pt-4 pb-5 text-sm leading-[1.75] text-ink-muted sm:text-[15px]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
