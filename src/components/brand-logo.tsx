import Image from "next/image";
import Link from "next/link";
import { CLINIC_INFO } from "@/shared/config/clinic";
import { cn } from "@/shared/lib/utils";

interface BrandLogoProps {
  theme?: "light" | "dark";
  className?: string;
}

/** Official Shining Stars Psychiatry & Wellness Clinic logo lockup. */
export function BrandLogo({ theme = "light", className }: BrandLogoProps) {
  const isDark = theme === "dark";

  return (
    <Link
      href="/"
      aria-label={`${CLINIC_INFO.name} — Home`}
      className={cn(
        "inline-flex items-center rounded-xl transition-opacity duration-200 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2",
        isDark && "focus-visible:ring-white focus-visible:ring-offset-footer",
        className,
      )}
    >
      <Image
        src="/images/brand-logo-original.png"
        alt="Shining Stars Healthcare Services — Psychiatry & Wellness Clinic"
        width={2847}
        height={644}
        priority={!isDark}
        className={cn(
          "w-auto object-contain",
          isDark ? "h-10 brightness-110 sm:h-11" : "h-9 sm:h-11",
        )}
      />
    </Link>
  );
}
