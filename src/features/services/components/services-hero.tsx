import { CLINICAL_SERVICES } from "@/features/services/data/services";

/** Centered /services hero with H1 and quick anchor navigation for all 7 services. */
export function ServicesHero() {
  return (
    <section className="bg-gradient-to-b from-brand-cyan-soft/45 via-white to-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <h1 className="font-display text-[2rem] font-normal leading-[1.2] tracking-[-0.015em] text-ink sm:text-[2.625rem] lg:text-[2.875rem]">
            My Services
          </h1>
          <p className="mt-4 text-[15px] leading-[1.75] text-ink-muted sm:text-base">
            I offer comprehensive medical and psychiatric care tailored to your
            unique situation and goals — in person and via telehealth.
          </p>
        </div>

        <nav
          aria-label="Jump to a clinical service"
          className="mt-8 flex flex-wrap justify-center gap-2"
        >
          {CLINICAL_SERVICES.map((service) => (
            <a
              key={service.slug}
              href={`#${service.slug}`}
              className="rounded-full border border-border bg-white px-4 py-1.5 text-xs font-medium text-ink-muted shadow-[0_2px_6px_-3px_rgba(15,23,42,0.08)] transition-colors hover:border-brand-primary/40 hover:bg-brand-cyan-soft/50 hover:text-brand-primary sm:text-[13px]"
            >
              {service.title}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
