import { CLINICAL_SERVICES } from "@/features/services/data/services";

export type VisitType = "initial" | "followup";
export type CareMode = "in-person" | "telehealth";

export interface BookableService {
  slug: string;
  title: string;
  description: string;
  careFormat: string;
  supportsTelehealth: boolean;
  inPersonOnly: boolean;
  initialMinutes: number;
  followUpMinutes: number;
}

export const BOOKABLE_SERVICES: BookableService[] = CLINICAL_SERVICES.map(
  (service) => {
    const inPersonOnly =
      service.slug === "primary-care" || service.slug === "vitamin-infusion";
    return {
      slug: service.slug,
      title: service.title,
      description: service.description,
      careFormat: service.careFormat,
      supportsTelehealth: !inPersonOnly,
      inPersonOnly,
      initialMinutes: 60,
      followUpMinutes: 30,
    };
  },
);

export const WEEKDAY_TIME_SLOTS = [
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
] as const;

export const SATURDAY_TIME_SLOTS = ["9:00 AM", "10:00 AM", "11:00 AM"] as const;

export const PAYMENT_PREFERENCES = [
  "Insurance Verification",
  "Self-Pay",
  "Unsure — Discuss Before Visit",
] as const;

export type PaymentPreference = (typeof PAYMENT_PREFERENCES)[number];

export function getBookableService(slug: string): BookableService | undefined {
  return BOOKABLE_SERVICES.find((service) => service.slug === slug);
}

/** Returns today's YYYY-MM-DD string in Houston, TX local time (America/Chicago). */
export function getClinicTodayISO(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Chicago",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function parseISODateParts(
  iso: string,
): { year: number; month: number; day: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const probe = new Date(year, month, day);
  if (
    probe.getFullYear() !== year ||
    probe.getMonth() !== month ||
    probe.getDate() !== day
  ) {
    return null;
  }
  return { year, month, day };
}

export function formatDateISO(year: number, month: number, day: number): string {
  const m = String(month + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

export function formatReadableDate(iso: string): string {
  const parts = parseISODateParts(iso);
  if (!parts) return iso;
  const date = new Date(parts.year, parts.month, parts.day);
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function getDayOfWeekFromISO(iso: string): number | null {
  const parts = parseISODateParts(iso);
  if (!parts) return null;
  return new Date(parts.year, parts.month, parts.day).getDay();
}

export function getTimeSlotsForISO(iso: string): readonly string[] {
  const dow = getDayOfWeekFromISO(iso);
  if (dow === null || dow === 0) return [];
  if (dow === 6) return SATURDAY_TIME_SLOTS;
  return WEEKDAY_TIME_SLOTS;
}

export function isBookableISO(iso: string, todayIso: string): boolean {
  const dow = getDayOfWeekFromISO(iso);
  if (dow === null || dow === 0) return false;
  return iso >= todayIso;
}

export interface CalendarCell {
  iso: string;
  day: number;
  dayOfWeek: number;
  disabled: boolean;
  isSaturday: boolean;
  isToday: boolean;
}

/** Builds a 7-column Sunday-start month grid with null padding cells for leading days. */
export function getMonthGrid(
  year: number,
  month: number,
  todayIso: string,
): (CalendarCell | null)[] {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (CalendarCell | null)[] = [];

  for (let i = 0; i < firstDay; i++) {
    cells.push(null);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const iso = formatDateISO(year, month, day);
    const dayOfWeek = new Date(year, month, day).getDay();
    cells.push({
      iso,
      day,
      dayOfWeek,
      disabled: !isBookableISO(iso, todayIso),
      isSaturday: dayOfWeek === 6,
      isToday: iso === todayIso,
    });
  }

  return cells;
}
