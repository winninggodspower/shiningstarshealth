"use client";

import { CheckCircle2, Loader2, Send, ShieldAlert } from "lucide-react";
import { useState, type FormEvent } from "react";
import {
  CONTACT_TOPICS,
  validateContactInput,
  type ContactFieldErrors,
  type ContactFormInput,
} from "@/features/contact/lib/validation";
import { CLINIC_INFO } from "@/shared/config/clinic";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";

const INITIAL_FORM: ContactFormInput = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  acknowledged: false,
  website: "",
};

const INPUT_BASE =
  "mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-subtle/80 transition-colors focus:border-brand-primary focus:outline-none";

/** Validated, HIPAA-conscious patient/visitor contact form. */
export function ContactForm() {
  const [form, setForm] = useState<ContactFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function updateField<K extends keyof ContactFormInput>(
    field: K,
    value: ContactFormInput[K],
  ) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field !== "website") {
      const errorKey = field as keyof ContactFieldErrors;
      setErrors((prev) =>
        prev[errorKey] ? { ...prev, [errorKey]: undefined } : prev,
      );
    }
    if (serverError) {
      setServerError(null);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError(null);

    const validation = validateContactInput(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        errors?: ContactFieldErrors;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        if (payload.errors) {
          setErrors(payload.errors);
        } else {
          setServerError(
            payload.error ??
              "Something went wrong sending your message. Please call or email us directly.",
          );
        }
        return;
      }

      setSubmitted(true);
      setForm(INITIAL_FORM);
    } catch {
      setServerError(
        "Unable to connect right now. Please try again or reach us by phone or email.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-brand-primary/20 bg-gradient-to-br from-brand-cyan-soft/50 via-white to-white p-8 sm:p-10">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200">
          <CheckCircle2 className="h-6 w-6" strokeWidth={2} />
        </span>

        <h2 className="mt-5 font-display text-2xl font-normal text-ink sm:text-[1.75rem]">
          Message received
        </h2>
        <p className="mt-3 max-w-lg text-[15px] leading-[1.75] text-ink-muted">
          Thank you for reaching out to {CLINIC_INFO.name}. We typically respond
          within 1–2 business days during regular clinic hours.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button variant="primary" href="/book">
            Book an Appointment
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setSubmitted(false);
              setErrors({});
              setServerError(null);
            }}
          >
            Send another message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-border/80 bg-white p-6 shadow-[0_18px_42px_-28px_rgba(15,23,42,0.14)] sm:p-8"
    >
      <div className="flex items-start gap-3 rounded-2xl border border-brand-primary/20 bg-brand-cyan-soft/45 px-4 py-3.5 text-xs leading-relaxed text-ink-muted">
        <ShieldAlert
          className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
          strokeWidth={2}
        />
        <p>
          <strong className="font-semibold text-ink">Privacy notice:</strong>{" "}
          Please do not submit sensitive medical history, diagnoses, or urgent
          clinical concerns through this form. For emergencies, call{" "}
          <a href="tel:911" className="font-semibold text-brand-primary underline">
            911
          </a>{" "}
          or{" "}
          <a href="tel:988" className="font-semibold text-brand-primary underline">
            988
          </a>
          .
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900"
        >
          <p>{serverError}</p>
          <p className="mt-1 text-xs text-rose-800">
            Phone:{" "}
            <a href={CLINIC_INFO.phoneHref} className="font-semibold underline">
              {CLINIC_INFO.phoneDisplay}
            </a>{" "}
            · Email:{" "}
            <a
              href={`mailto:${CLINIC_INFO.email}`}
              className="font-semibold underline"
            >
              {CLINIC_INFO.email}
            </a>
          </p>
        </div>
      )}

      <div aria-hidden="true" className="sr-only">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-first-name"
            className="block text-sm font-medium text-ink"
          >
            First Name <span className="text-brand-magenta">*</span>
          </label>
          <input
            id="contact-first-name"
            name="firstName"
            type="text"
            autoComplete="given-name"
            required
            placeholder="Grace"
            value={form.firstName}
            onChange={(e) => updateField("firstName", e.target.value)}
            aria-invalid={Boolean(errors.firstName)}
            aria-describedby={
              errors.firstName ? "contact-first-name-error" : undefined
            }
            className={cn(
              INPUT_BASE,
              errors.firstName ? "border-rose-400" : "border-border",
            )}
          />
          {errors.firstName && (
            <p
              id="contact-first-name-error"
              className="mt-1.5 text-xs text-rose-700"
            >
              {errors.firstName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-last-name"
            className="block text-sm font-medium text-ink"
          >
            Last Name <span className="text-brand-magenta">*</span>
          </label>
          <input
            id="contact-last-name"
            name="lastName"
            type="text"
            autoComplete="family-name"
            required
            placeholder="Amah"
            value={form.lastName}
            onChange={(e) => updateField("lastName", e.target.value)}
            aria-invalid={Boolean(errors.lastName)}
            aria-describedby={
              errors.lastName ? "contact-last-name-error" : undefined
            }
            className={cn(
              INPUT_BASE,
              errors.lastName ? "border-rose-400" : "border-border",
            )}
          />
          {errors.lastName && (
            <p
              id="contact-last-name-error"
              className="mt-1.5 text-xs text-rose-700"
            >
              {errors.lastName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-ink"
          >
            Email Address <span className="text-brand-magenta">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={cn(
              INPUT_BASE,
              errors.email ? "border-rose-400" : "border-border",
            )}
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1.5 text-xs text-rose-700">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-medium text-ink"
          >
            Phone Number{" "}
            <span className="text-xs font-normal text-ink-subtle">
              (optional)
            </span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="(281) 000-0000"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
            className={cn(
              INPUT_BASE,
              errors.phone ? "border-rose-400" : "border-border",
            )}
          />
          {errors.phone && (
            <p id="contact-phone-error" className="mt-1.5 text-xs text-rose-700">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-subject"
          className="block text-sm font-medium text-ink"
        >
          What can we help you with? <span className="text-brand-magenta">*</span>
        </label>
        <select
          id="contact-subject"
          name="subject"
          required
          value={form.subject}
          onChange={(e) => updateField("subject", e.target.value)}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? "contact-subject-error" : undefined}
          className={cn(
            INPUT_BASE,
            !form.subject && "text-ink-subtle",
            errors.subject ? "border-rose-400" : "border-border",
          )}
        >
          <option value="" disabled>
            Select a topic
          </option>
          {CONTACT_TOPICS.map((topic) => (
            <option key={topic} value={topic} className="text-ink">
              {topic}
            </option>
          ))}
        </select>
        {errors.subject && (
          <p id="contact-subject-error" className="mt-1.5 text-xs text-rose-700">
            {errors.subject}
          </p>
        )}
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-ink"
        >
          Message <span className="text-brand-magenta">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          placeholder="Tell us briefly how we can help..."
          value={form.message}
          onChange={(e) => updateField("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={cn(
            INPUT_BASE,
            "resize-y",
            errors.message ? "border-rose-400" : "border-border",
          )}
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1.5 text-xs text-rose-700">
            {errors.message}
          </p>
        )}
      </div>

      <div className="mt-5">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={form.acknowledged}
            onChange={(e) => updateField("acknowledged", e.target.checked)}
            aria-invalid={Boolean(errors.acknowledged)}
            aria-describedby={
              errors.acknowledged ? "contact-ack-error" : undefined
            }
            className="mt-0.5 h-4 w-4 rounded border-border text-brand-primary focus:ring-brand-primary"
          />
          <span className="text-xs leading-relaxed text-ink-muted">
            I understand this form is for general inquiries only and should not
            contain confidential health records or emergency concerns.
          </span>
        </label>
        {errors.acknowledged && (
          <p id="contact-ack-error" className="mt-1.5 text-xs text-rose-700">
            {errors.acknowledged}
          </p>
        )}
      </div>

      <div className="mt-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <Button
          type="submit"
          size="lg"
          disabled={submitting}
          className="w-full sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending Message...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Send Message</span>
            </>
          )}
        </Button>

        <p className="text-xs text-ink-subtle">
          We typically respond within 1–2 business days.
        </p>
      </div>
    </form>
  );
}
