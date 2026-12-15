export const CONTACT_TOPICS = [
  "Booking an Appointment",
  "Primary Care",
  "Weight Loss Management",
  "Vitamin Infusion",
  "ADHD Testing & Treatment",
  "Genetic Testing",
  "Psychiatry & Mental Health",
  "Anxiety & Depression",
  "Telehealth Services",
  "Insurance & Payment",
  "General Enquiry",
] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export interface ContactFormInput {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  acknowledged: boolean;
  website?: string;
}

export type ContactFieldErrors = Partial<
  Record<keyof Omit<ContactFormInput, "website">, string>
>;

export type ContactValidationResult =
  | { valid: true; data: Omit<ContactFormInput, "website"> }
  | { valid: false; errors: ContactFieldErrors };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/** Shared client and server validation for patient/visitor contact inquiries. */
export function validateContactInput(raw: unknown): ContactValidationResult {
  if (typeof raw !== "object" || raw === null) {
    return {
      valid: false,
      errors: { message: "Please complete the inquiry form before submitting." },
    };
  }

  const record = raw as Record<string, unknown>;
  const firstName = sanitizeText(record.firstName);
  const lastName = sanitizeText(record.lastName);
  const email = sanitizeText(record.email);
  const phone = sanitizeText(record.phone);
  const subject = sanitizeText(record.subject);
  const message = sanitizeText(record.message);
  const acknowledged = record.acknowledged === true;

  const errors: ContactFieldErrors = {};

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

  if (phone) {
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) {
      errors.phone = "Please enter a valid phone number or leave it blank.";
    }
  }

  if (!CONTACT_TOPICS.includes(subject as ContactTopic)) {
    errors.subject = "Please choose a topic for your inquiry.";
  }

  if (!message) {
    errors.message = "Please include a brief message about how we can help.";
  } else if (message.length < 10) {
    errors.message = "Please add a few more details (at least 10 characters).";
  } else if (message.length > 2000) {
    errors.message = "Message must be 2,000 characters or fewer.";
  }

  if (!acknowledged) {
    errors.acknowledged =
      "Please confirm you understand not to include sensitive medical details or emergencies.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: {
      firstName,
      lastName,
      email,
      phone,
      subject,
      message,
      acknowledged,
    },
  };
}
