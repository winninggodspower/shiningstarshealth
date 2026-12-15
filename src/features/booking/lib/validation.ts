import {
  getBookableService,
  getClinicTodayISO,
  getTimeSlotsForISO,
  isBookableISO,
  PAYMENT_PREFERENCES,
  type CareMode,
  type PaymentPreference,
  type VisitType,
} from "@/features/booking/lib/booking-config";
import { CLINIC_INFO } from "@/shared/config/clinic";

export interface BookingRequestInput {
  serviceSlug: string;
  visitType: VisitType;
  careMode: CareMode;
  stateCode: string;
  date: string;
  timeSlot: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  paymentPreference: string;
  notes: string;
  acknowledged: boolean;
  website?: string;
}

export type BookingFieldErrors = Partial<
  Record<keyof Omit<BookingRequestInput, "website">, string>
>;

export type BookingValidationResult =
  | { valid: true; data: Omit<BookingRequestInput, "website"> }
  | { valid: false; errors: BookingFieldErrors };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VALID_STATE_CODES = new Set<string>(
  CLINIC_INFO.telehealthStates.map((s) => s.code),
);

function sanitizeText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/** Shared client and server validation for appointment booking requests. */
export function validateBookingInput(raw: unknown): BookingValidationResult {
  if (typeof raw !== "object" || raw === null) {
    return {
      valid: false,
      errors: { serviceSlug: "Please complete the booking steps before submitting." },
    };
  }

  const record = raw as Record<string, unknown>;
  const serviceSlug = sanitizeText(record.serviceSlug);
  const visitType = sanitizeText(record.visitType) as VisitType;
  let careMode = sanitizeText(record.careMode) as CareMode;
  const stateCode = sanitizeText(record.stateCode).toUpperCase();
  const date = sanitizeText(record.date);
  const timeSlot = sanitizeText(record.timeSlot);
  const firstName = sanitizeText(record.firstName);
  const lastName = sanitizeText(record.lastName);
  const email = sanitizeText(record.email);
  const phone = sanitizeText(record.phone);
  const paymentPreference = sanitizeText(record.paymentPreference);
  const notes = sanitizeText(record.notes);
  const acknowledged = record.acknowledged === true;

  const errors: BookingFieldErrors = {};

  const service = getBookableService(serviceSlug);
  if (!service) {
    errors.serviceSlug = "Please select a clinical service.";
  }

  if (visitType !== "initial" && visitType !== "followup") {
    errors.visitType = "Please select a visit type.";
  }

  if (careMode !== "in-person" && careMode !== "telehealth") {
    errors.careMode = "Please choose in-person or telehealth.";
  } else if (service?.inPersonOnly && careMode === "telehealth") {
    careMode = "in-person";
  }

  if (careMode === "telehealth" && !VALID_STATE_CODES.has(stateCode)) {
    errors.stateCode = "Please select one of our 8 licensed telehealth states.";
  }

  const todayIso = getClinicTodayISO();
  if (!date || !isBookableISO(date, todayIso)) {
    errors.date = "Please choose an available appointment date (Mon – Sat).";
  } else {
    const validSlots = getTimeSlotsForISO(date);
    if (!validSlots.includes(timeSlot)) {
      errors.timeSlot = "Please choose an available appointment time slot.";
    }
  }

  if (!firstName) {
    errors.firstName = "Please enter your first name.";
  } else if (firstName.length > 80) {
    errors.firstName = "First name must be 80 characters or fewer.";
  }

  if (!lastName) {
    errors.lastName = "Please enter your last name.";
  } else if (lastName.length > 80) {
    errors.lastName = "Last name must be 80 characters or fewer.";
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(email) || email.length > 160) {
    errors.email = "Please enter a valid email address.";
  }

  const phoneDigits = phone.replace(/\D/g, "");
  if (!phone) {
    errors.phone = "Please enter a phone number for appointment updates.";
  } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!PAYMENT_PREFERENCES.includes(paymentPreference as PaymentPreference)) {
    errors.paymentPreference = "Please choose a coverage or payment option.";
  }

  if (notes.length > 1000) {
    errors.notes = "Notes must be 1,000 characters or fewer.";
  }

  if (!acknowledged) {
    errors.acknowledged =
      "Please confirm our privacy and cancellation terms to continue.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: {
      serviceSlug,
      visitType,
      careMode,
      stateCode: careMode === "in-person" ? "TX" : stateCode,
      date,
      timeSlot,
      firstName,
      lastName,
      email,
      phone,
      paymentPreference,
      notes,
      acknowledged,
    },
  };
}
