"use client";

import { MapPin, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { CLINIC_INFO, NAV_LINKS } from "@/shared/config/clinic";
import { cn } from "@/shared/lib/utils";
import { StethoscopeButton } from "@/shared/ui/button";

/** Sticky clinic header with desktop navigation, phone link, and mobile drawer. */
export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
        <BrandLogo />

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-brand-cyan-soft text-brand-primary font-semibold"
                    : "text-ink-muted hover:bg-surface-subtle hover:text-brand-primary",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={CLINIC_INFO.phoneHref}
            className="hidden items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-brand-primary xl:inline-flex"
          >
            <Phone className="h-4 w-4 text-brand-primary" strokeWidth={2} />
            <span className="tabular-nums">{CLINIC_INFO.phoneDisplay}</span>
          </a>

          <StethoscopeButton size="sm" href="/book">
            Book an Appointment
          </StethoscopeButton>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <StethoscopeButton size="sm" href="/book">
            Book
          </StethoscopeButton>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-ink transition-colors hover:bg-surface-subtle"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="fixed inset-x-0 top-18 bottom-0 z-50 flex flex-col justify-between overflow-y-auto border-t border-border bg-white px-6 py-6 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpenPath(null)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium transition-colors",
                    isActive
                      ? "bg-brand-cyan-soft text-brand-primary font-semibold"
                      : "text-ink hover:bg-surface-subtle",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 space-y-4 border-t border-border pt-6">
            <StethoscopeButton
              href="/book"
              onClick={() => setOpenPath(null)}
              className="w-full justify-center"
            >
              Book an Appointment
            </StethoscopeButton>

            <div className="flex flex-col gap-2.5 text-sm text-ink-subtle">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 font-medium text-ink transition-colors hover:text-brand-primary"
              >
                <Phone className="h-4 w-4 text-brand-primary" />
                <span className="tabular-nums">{CLINIC_INFO.phoneDisplay}</span>
              </a>
              <p className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-brand-primary" />
                <span>{CLINIC_INFO.cityState} · Telehealth across 8 states</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
