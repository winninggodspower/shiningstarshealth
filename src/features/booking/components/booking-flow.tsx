"use client";

import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Loader2,
  MapPin,
  ShieldAlert,
  Video,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { BookingSummary } from "@/features/booking/components/booking-summary";
import { CalEmbed } from "@/features/booking/components/cal-embed";
import {
  BOOKABLE_SERVICES,
  formatReadableDate,
  getBookableService,
  getMonthGrid,
  getTimeSlotsForISO,
  parseISODateParts,
  PAYMENT_PREFERENCES,
  type CareMode,
  type VisitType,
} from "@/features/booking/lib/booking-config";
import {
  validateBookingInput,
  type BookingFieldErrors,
  type BookingRequestInput,
} from "@/features/booking/lib/validation";
import { CLINIC_INFO } from "@/shared/config/clinic";
import { cn } from "@/shared/lib/utils";
import { Button, StethoscopeButton } from "@/shared/ui/button";

interface BookingFlowProps {
  initialServiceSlug?: string;
  todayIso: string;
  calInitialUrl?: string;
  calFollowUpUrl?: string;
}

const WEEKDAY_HEADERS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const INPUT_BASE =
  "mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-subtle/80 transition-colors focus:border-brand-primary focus:outline-none";

const STEP_LABELS = [
  { step: 1 as const, label: "Service & Format" },
  { step: 2 as const, label: "Date & Time" },
  { step: 3 as const, label: "Details & Confirm" },
];

/** Guided 3-step clinical appointment booking flow with live Central Time calendar. */
export function BookingFlow({
  initialServiceSlug,
  todayIso,
  calInitialUrl,
  calFollowUpUrl,
}: BookingFlowProps) {
  const hasLiveCalendar = Boolean(calInitialUrl || calFollowUpUrl);
  const steps = hasLiveCalendar
    ? [
        { step: 1 as const, label: "Service & Format" },
        { step: 2 as const, label: "Live Calendar & Confirm" },
      ]
    : STEP_LABELS;
  const defaultService =
    getBookableService(initialServiceSlug ?? "") ?? BOOKABLE_SERVICES[0];

  const todayParts = parseISODateParts(todayIso) ?? {
    year: 2026,
    month: 11,
    day: 15,
  };

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [viewYear, setViewYear] = useState<number>(todayParts.year);
  const [viewMonth, setViewMonth] = useState<number>(todayParts.month);

  const [form, setForm] = useState<BookingRequestInput>({
    serviceSlug: defaultService.slug,
    visitType: "initial",
    careMode: "in-person",
    stateCode: "TX",
    date: "",
    timeSlot: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    paymentPreference: PAYMENT_PREFERENCES[0],
    notes: "",
    acknowledged: false,
    website: "",
  });

  const [errors, setErrors] = useState<BookingFieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const selectedService =
    getBookableService(form.serviceSlug) ?? BOOKABLE_SERVICES[0];

  const activeCalUrl =
    form.visitType === "initial"
      ? calInitialUrl || calFollowUpUrl
      : calFollowUpUrl || calInitialUrl;

  const calPrefillNotes = [
    `Service: ${selectedService.title}`,
    `Visit: ${form.visitType === "initial" ? "New Patient" : "Follow-Up"}`,
    `Format: ${
      form.careMode === "in-person"
        ? "In-Person (Houston, TX)"
        : `Telehealth (${form.stateCode})`
    }`,
  ].join(" | ");
  const monthCells = getMonthGrid(viewYear, viewMonth, todayIso);
  const availableSlots = form.date ? getTimeSlotsForISO(form.date) : [];

  const isCurrentMonth =
    viewYear === todayParts.year && viewMonth === todayParts.month;

  const monthLabel = new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(new Date(viewYear, viewMonth, 1));

  function updateField<K extends keyof BookingRequestInput>(
    field: K,
    value: BookingRequestInput[K],
  ) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field !== "website") {
      const errorKey = field as keyof BookingFieldErrors;
      setErrors((prev) =>
        prev[errorKey] ? { ...prev, [errorKey]: undefined } : prev,
      );
    }
    if (serverError) setServerError(null);
  }

  function handleSelectService(slug: string) {
    const svc = getBookableService(slug);
    if (!svc) return;
    setForm((prev) => ({
      ...prev,
      serviceSlug: svc.slug,
      careMode: svc.inPersonOnly ? "in-person" : prev.careMode,
    }));
    setErrors((prev) => ({ ...prev, serviceSlug: undefined }));
  }

  function handlePrevMonth() {
    if (isCurrentMonth) return;
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  }

  function handleNextMonth() {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  }

  function handleSelectDate(iso: string) {
    const validForDay = getTimeSlotsForISO(iso);
    setForm((prev) => ({
      ...prev,
      date: iso,
      timeSlot: validForDay.includes(prev.timeSlot) ? prev.timeSlot : "",
    }));
    setErrors((prev) => ({ ...prev, date: undefined, timeSlot: undefined }));
  }

  function goToStep3() {
    const stepErrors: BookingFieldErrors = {};
    if (!form.date) {
      stepErrors.date = "Please choose an available date.";
    }
    if (!form.timeSlot) {
      stepErrors.timeSlot = "Please select a preferred time slot.";
    }
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    setStep(3);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError(null);

    const validation = validateBookingInput(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      if (validation.errors.date || validation.errors.timeSlot) {
        setStep(2);
      }
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        errors?: BookingFieldErrors;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        if (payload.errors) {
          setErrors(payload.errors);
        } else {
          setServerError(
            payload.error ??
              "Unable to submit your request right now. Please call us directly.",
          );
        }
        return;
      }

      setConfirmedRef(payload.referenceId ?? "SSH-CONFIRMED");
    } catch {
      setServerError(
        "Unable to connect right now. Please try again or call 281-406-0104.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmedRef) {
    const duration =
      form.visitType === "initial"
        ? selectedService.initialMinutes
        : selectedService.followUpMinutes;
    const stateName =
      CLINIC_INFO.telehealthStates.find((s) => s.code === form.stateCode)
        ?.name ?? form.stateCode;

    return (
      <div className="mx-auto max-w-3xl rounded-3xl border border-brand-primary/20 bg-white p-8 shadow-[0_20px_50px_-30px_rgba(11,126,163,0.28)] sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200">
            <CheckCircle2 className="h-6 w-6" strokeWidth={2} />
          </span>

          <span className="rounded-full bg-brand-cyan-soft px-4 py-1.5 text-xs font-semibold text-brand-primary tabular-nums">
            Reference: {confirmedRef}
          </span>
        </div>

        <h2 className="mt-6 font-display text-2xl font-normal text-ink sm:text-[2rem]">
          Appointment request received
        </h2>
        <p className="mt-3 text-[15px] leading-[1.75] text-ink-muted">
          Thank you,{" "}
          <strong className="font-semibold text-ink">{form.firstName}</strong>.
          We have received your request with{" "}
          <strong className="font-semibold text-ink">
            {CLINIC_INFO.providerName}
          </strong>{" "}
          and will reach out shortly via email or phone to finalize intake and
          coverage confirmation.
        </p>

        <dl className="mt-7 grid gap-4 rounded-2xl border border-border/80 bg-surface-subtle p-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium text-ink-subtle">Service</dt>
            <dd className="mt-0.5 font-semibold text-ink">
              {selectedService.title} ({duration} min)
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-ink-subtle">Format</dt>
            <dd className="mt-0.5 font-semibold text-ink">
              {form.careMode === "in-person"
                ? "In-Person · Houston, TX"
                : `Telehealth · ${stateName}`}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-ink-subtle">
              Requested Date &amp; Time
            </dt>
            <dd className="mt-0.5 font-semibold text-ink">
              {formatReadableDate(form.date)} at {form.timeSlot} CST
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-ink-subtle">
              Coverage Preference
            </dt>
            <dd className="mt-0.5 font-semibold text-ink">
              {form.paymentPreference}
            </dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button variant="primary" href="/">
            Return to Home
          </Button>
          <Button variant="outline" href="/services">
            Explore Services
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <nav aria-label="Booking progress" className="mb-8">
        <ol className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
          {steps.map((item) => {
            const isCurrent = step === item.step;
            const isDone = step > item.step;
            const canClick = item.step < step;

            return (
              <li key={item.step} className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={!canClick}
                  onClick={() => canClick && setStep(item.step)}
                  className={cn(
                    "inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:text-sm",
                    isCurrent &&
                      "border-brand-primary bg-brand-primary font-semibold text-white",
                    isDone &&
                      "border-brand-primary/30 bg-brand-cyan-soft text-brand-primary-dark hover:border-brand-primary",
                    !isCurrent &&
                      !isDone &&
                      "border-border bg-white text-ink-subtle",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-semibold tabular-nums",
                      isCurrent && "bg-white text-brand-primary",
                      isDone && "bg-brand-primary text-white",
                      !isCurrent && !isDone && "bg-surface-subtle text-ink-subtle",
                    )}
                  >
                    {isDone ? <Check className="h-3 w-3" strokeWidth={2.5} /> : item.step}
                  </span>
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
        <div className="lg:col-span-8">
          {step === 1 && (
            <div className="rounded-3xl border border-border/80 bg-white p-6 shadow-[0_18px_42px_-28px_rgba(15,23,42,0.14)] sm:p-8">
              <h2 className="font-display text-2xl font-normal text-ink">
                1. Choose your service &amp; format
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted">
                Select the care area you&apos;d like to focus on and whether
                you&apos;re scheduling an initial visit or follow-up.
              </p>

              <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {BOOKABLE_SERVICES.map((svc) => {
                  const isSelected = form.serviceSlug === svc.slug;

                  return (
                    <button
                      key={svc.slug}
                      type="button"
                      onClick={() => handleSelectService(svc.slug)}
                      className={cn(
                        "flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all",
                        isSelected
                          ? "border-brand-primary bg-brand-cyan-soft/45 ring-1 ring-brand-primary/30"
                          : "border-border/80 bg-white hover:border-brand-primary/35 hover:bg-surface-subtle/50",
                      )}
                    >
                      <div className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-ink">
                          {svc.title}
                        </span>
                        <span
                          className={cn(
                            "mt-0.5 block text-[11px] font-medium",
                            isSelected
                              ? "text-brand-primary"
                              : "text-ink-subtle",
                          )}
                        >
                          {svc.careFormat}
                        </span>
                      </div>

                      <span
                        className={cn(
                          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                          isSelected
                            ? "border-brand-primary bg-brand-primary text-white"
                            : "border-border bg-white",
                        )}
                      >
                        {isSelected && <Check className="h-3 w-3" strokeWidth={2.5} />}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 grid gap-5 border-t border-border/70 pt-5 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-medium text-ink">Visit Type</p>
                  <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                    {(
                      [
                        {
                          value: "initial" as VisitType,
                          label: "New Patient",
                          sub: `${selectedService.initialMinutes} min`,
                        },
                        {
                          value: "followup" as VisitType,
                          label: "Follow-Up",
                          sub: `${selectedService.followUpMinutes} min`,
                        },
                      ] as const
                    ).map((opt) => {
                      const active = form.visitType === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => updateField("visitType", opt.value)}
                          className={cn(
                            "rounded-xl border px-3.5 py-3 text-left transition-colors",
                            active
                              ? "border-brand-primary bg-brand-cyan-soft/50 text-ink"
                              : "border-border bg-white text-ink-muted hover:border-brand-primary/35",
                          )}
                        >
                          <span className="block text-sm font-semibold">
                            {opt.label}
                          </span>
                          <span className="mt-0.5 block text-xs text-ink-subtle">
                            {opt.sub}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-ink">Care Format</p>
                  <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => updateField("careMode", "in-person" as CareMode)}
                      className={cn(
                        "rounded-xl border px-3.5 py-3 text-left transition-colors",
                        form.careMode === "in-person"
                          ? "border-brand-primary bg-brand-cyan-soft/50 text-ink"
                          : "border-border bg-white text-ink-muted hover:border-brand-primary/35",
                      )}
                    >
                      <span className="flex items-center gap-1.5 text-sm font-semibold">
                        <MapPin className="h-3.5 w-3.5 text-brand-primary" />
                        In-Person
                      </span>
                      <span className="mt-0.5 block text-xs text-ink-subtle">
                        Houston, TX
                      </span>
                    </button>

                    <button
                      type="button"
                      disabled={selectedService.inPersonOnly}
                      onClick={() => updateField("careMode", "telehealth" as CareMode)}
                      className={cn(
                        "rounded-xl border px-3.5 py-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50",
                        form.careMode === "telehealth"
                          ? "border-brand-primary bg-brand-cyan-soft/50 text-ink"
                          : "border-border bg-white text-ink-muted hover:border-brand-primary/35",
                      )}
                    >
                      <span className="flex items-center gap-1.5 text-sm font-semibold">
                        <Video className="h-3.5 w-3.5 text-brand-primary" />
                        Telehealth
                      </span>
                      <span className="mt-0.5 block text-xs text-ink-subtle">
                        {selectedService.inPersonOnly
                          ? "In-person only"
                          : "8 US States"}
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {form.careMode === "telehealth" && !selectedService.inPersonOnly && (
                <div className="mt-5 border-t border-border/60 pt-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-ink-subtle">
                      Your state for telehealth
                    </span>
                    <span className="text-xs font-semibold text-brand-primary">
                      {CLINIC_INFO.telehealthStates.find(
                        (s) => s.code === form.stateCode,
                      )?.name ?? form.stateCode}
                    </span>
                  </div>

                  <div
                    role="group"
                    aria-label="Licensed telehealth state"
                    className="mt-2.5 flex flex-wrap gap-2"
                  >
                    {CLINIC_INFO.telehealthStates.map((state) => {
                      const isSelected = form.stateCode === state.code;
                      return (
                        <button
                          key={state.code}
                          type="button"
                          title={state.name}
                          aria-label={state.name}
                          aria-pressed={isSelected}
                          onClick={() => updateField("stateCode", state.code)}
                          className={cn(
                            "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                            isSelected
                              ? "border-brand-primary bg-brand-primary text-white shadow-xs"
                              : "border-border bg-white text-ink-muted hover:border-brand-primary/40 hover:text-brand-primary",
                          )}
                        >
                          {state.code}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="mt-6 flex justify-end border-t border-border/70 pt-5">
                <Button size="lg" onClick={() => setStep(2)}>
                  <span>Next: Choose Date &amp; Time</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="rounded-3xl border border-border/80 bg-white p-6 shadow-[0_18px_42px_-28px_rgba(15,23,42,0.14)] sm:p-8">
              {activeCalUrl ? (
                <>
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="font-display text-2xl font-normal text-ink">
                        2. Choose a live time slot
                      </h2>
                      <p className="mt-1 text-sm text-ink-muted">
                        Synced directly with{" "}
                        <strong className="font-medium text-ink">
                          {CLINIC_INFO.providerName}&apos;s calendar
                        </strong>{" "}
                        for {selectedService.title}.
                      </p>
                    </div>
                  </div>

                  <CalEmbed url={activeCalUrl} prefillNotes={calPrefillNotes} />

                  <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-5">
                    <Button variant="outline" onClick={() => setStep(1)}>
                      <ArrowLeft className="h-4 w-4" />
                      <span>Back</span>
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="font-display text-2xl font-normal text-ink">
                        2. Pick a date &amp; time
                      </h2>
                      <p className="mt-1 text-sm text-ink-muted">
                        All times are shown in{" "}
                        <strong className="font-medium text-ink">
                          Central Time (CST / CDT · Houston, TX)
                        </strong>
                        .
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-8 md:grid-cols-12">
                    <div className="md:col-span-7">
                      <div className="rounded-2xl border border-border/80 p-4 sm:p-5">
                        <div className="flex items-center justify-between">
                          <span className="font-display text-base font-medium text-ink">
                            {monthLabel}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={isCurrentMonth}
                              onClick={handlePrevMonth}
                              aria-label="Previous month"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-ink transition-colors hover:bg-surface-subtle disabled:opacity-40"
                            >
                              <ChevronLeft className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={handleNextMonth}
                              aria-label="Next month"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-ink transition-colors hover:bg-surface-subtle"
                            >
                              <ChevronRight className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-ink-subtle">
                          {WEEKDAY_HEADERS.map((d) => (
                            <span key={d} className="py-1">
                              {d}
                            </span>
                          ))}
                        </div>

                        <div className="mt-1 grid grid-cols-7 gap-1">
                          {monthCells.map((cell, index) => {
                            if (!cell) {
                              return <span key={`empty-${index}`} />;
                            }

                            const isSelected = form.date === cell.iso;

                            return (
                              <button
                                key={cell.iso}
                                type="button"
                                disabled={cell.disabled}
                                onClick={() => handleSelectDate(cell.iso)}
                                title={
                                  cell.isSaturday && !cell.disabled
                                    ? "Limited Saturday appointment availability"
                                    : undefined
                                }
                                className={cn(
                                  "relative flex h-10 items-center justify-center rounded-xl text-sm font-medium tabular-nums transition-colors",
                                  cell.disabled &&
                                    "cursor-not-allowed text-slate-300",
                                  !cell.disabled &&
                                    !isSelected &&
                                    "text-ink hover:bg-brand-cyan-soft/70 hover:text-brand-primary",
                                  isSelected &&
                                    "bg-brand-primary font-semibold text-white shadow-xs",
                                  cell.isToday &&
                                    !isSelected &&
                                    "ring-1 ring-brand-primary/40",
                                )}
                              >
                                {cell.day}
                                {cell.isSaturday &&
                                  !cell.disabled &&
                                  !isSelected && (
                                    <span
                                      aria-hidden="true"
                                      className="absolute bottom-1 h-1 w-1 rounded-full bg-emerald-500"
                                    />
                                  )}
                              </button>
                            );
                          })}
                        </div>

                        <p className="mt-3 text-[11px] text-ink-subtle">
                          Mon – Fri regular hours · Green dot indicates limited
                          Saturday availability · Closed Sunday
                        </p>
                      </div>
                      {errors.date && (
                        <p className="mt-2 text-xs text-rose-700">
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div className="md:col-span-5">
                      <p className="flex items-center gap-2 text-sm font-medium text-ink">
                        <Clock className="h-4 w-4 text-brand-primary" />
                        Available Times
                      </p>

                      {!form.date ? (
                        <div className="mt-3 flex h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface-subtle/60 px-4 text-center">
                          <CalendarDays className="h-6 w-6 text-brand-cyan" />
                          <p className="mt-2 text-sm font-medium text-ink">
                            Select a date first
                          </p>
                          <p className="mt-1 text-xs text-ink-subtle">
                            Choose an open day on the calendar to view available
                            Central Time slots.
                          </p>
                        </div>
                      ) : (
                        <div className="mt-3 grid grid-cols-2 gap-2">
                          {availableSlots.map((slot) => {
                            const isSelected = form.timeSlot === slot;
                            return (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => updateField("timeSlot", slot)}
                                className={cn(
                                  "rounded-xl border px-3 py-2.5 text-xs font-semibold tabular-nums transition-colors sm:text-[13px]",
                                  isSelected
                                    ? "border-brand-primary bg-brand-primary text-white shadow-xs"
                                    : "border-border bg-white text-ink hover:border-brand-primary/40 hover:bg-brand-cyan-soft/45",
                                )}
                              >
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {errors.timeSlot && (
                        <p className="mt-2 text-xs text-rose-700">
                          {errors.timeSlot}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-6">
                    <Button variant="outline" onClick={() => setStep(1)}>
                      <ArrowLeft className="h-4 w-4" />
                      <span>Back</span>
                    </Button>

                    <Button size="lg" onClick={goToStep3}>
                      <span>Next: Your Details</span>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </>
              )}
            </div>
          )}

          {step === 3 && (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-border/80 bg-white p-6 shadow-[0_18px_42px_-28px_rgba(15,23,42,0.14)] sm:p-8"
            >
              <h2 className="font-display text-2xl font-normal text-ink">
                3. Your contact details &amp; confirmation
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted">
                Enter your contact information so we can confirm your visit and
                send private pre-visit intake instructions.
              </p>

              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-brand-primary/20 bg-brand-cyan-soft/45 px-4 py-3 text-xs leading-relaxed text-ink-muted">
                <ShieldAlert
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                  strokeWidth={2}
                />
                <p>
                  Please avoid entering sensitive medical history here—clinical
                  intake forms are shared privately after your visit time is
                  confirmed.
                </p>
              </div>

              {serverError && (
                <div
                  role="alert"
                  className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900"
                >
                  {serverError}
                </div>
              )}

              <div aria-hidden="true" className="sr-only">
                <label htmlFor="booking-website">Website</label>
                <input
                  id="booking-website"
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
                    htmlFor="booking-first-name"
                    className="block text-sm font-medium text-ink"
                  >
                    First Name <span className="text-brand-magenta">*</span>
                  </label>
                  <input
                    id="booking-first-name"
                    type="text"
                    autoComplete="given-name"
                    required
                    value={form.firstName}
                    onChange={(e) => updateField("firstName", e.target.value)}
                    className={cn(
                      INPUT_BASE,
                      errors.firstName ? "border-rose-400" : "border-border",
                    )}
                  />
                  {errors.firstName && (
                    <p className="mt-1.5 text-xs text-rose-700">
                      {errors.firstName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-last-name"
                    className="block text-sm font-medium text-ink"
                  >
                    Last Name <span className="text-brand-magenta">*</span>
                  </label>
                  <input
                    id="booking-last-name"
                    type="text"
                    autoComplete="family-name"
                    required
                    value={form.lastName}
                    onChange={(e) => updateField("lastName", e.target.value)}
                    className={cn(
                      INPUT_BASE,
                      errors.lastName ? "border-rose-400" : "border-border",
                    )}
                  />
                  {errors.lastName && (
                    <p className="mt-1.5 text-xs text-rose-700">
                      {errors.lastName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-sm font-medium text-ink"
                  >
                    Email Address <span className="text-brand-magenta">*</span>
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className={cn(
                      INPUT_BASE,
                      errors.email ? "border-rose-400" : "border-border",
                    )}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-700">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-sm font-medium text-ink"
                  >
                    Phone Number <span className="text-brand-magenta">*</span>
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    placeholder="(281) 000-0000"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    className={cn(
                      INPUT_BASE,
                      errors.phone ? "border-rose-400" : "border-border",
                    )}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-rose-700">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="booking-payment"
                  className="block text-sm font-medium text-ink"
                >
                  Coverage / Payment Preference{" "}
                  <span className="text-brand-magenta">*</span>
                </label>
                <select
                  id="booking-payment"
                  value={form.paymentPreference}
                  onChange={(e) =>
                    updateField("paymentPreference", e.target.value)
                  }
                  className={cn(
                    INPUT_BASE,
                    errors.paymentPreference
                      ? "border-rose-400"
                      : "border-border",
                  )}
                >
                  {PAYMENT_PREFERENCES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.paymentPreference && (
                  <p className="mt-1.5 text-xs text-rose-700">
                    {errors.paymentPreference}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="booking-notes"
                  className="block text-sm font-medium text-ink"
                >
                  Brief Scheduling Notes{" "}
                  <span className="text-xs font-normal text-ink-subtle">
                    (optional)
                  </span>
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  placeholder="Preferred callback window, insurance plan name, or general scheduling questions..."
                  value={form.notes}
                  onChange={(e) => updateField("notes", e.target.value)}
                  className={cn(INPUT_BASE, "resize-y border-border")}
                />
                {errors.notes && (
                  <p className="mt-1.5 text-xs text-rose-700">{errors.notes}</p>
                )}
              </div>

              <div className="mt-5">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={form.acknowledged}
                    onChange={(e) =>
                      updateField("acknowledged", e.target.checked)
                    }
                    className="mt-0.5 h-4 w-4 rounded border-border text-brand-primary focus:ring-brand-primary"
                  />
                  <span className="text-xs leading-relaxed text-ink-muted">
                    I understand this submits an appointment request with{" "}
                    {CLINIC_INFO.name} and that urgent clinical matters require
                    calling 911 or 988.
                  </span>
                </label>
                {errors.acknowledged && (
                  <p className="mt-1.5 text-xs text-rose-700">
                    {errors.acknowledged}
                  </p>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-6">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep(2)}
                  disabled={submitting}
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back</span>
                </Button>

                {submitting ? (
                  <Button type="submit" size="lg" disabled>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Submitting Request...</span>
                  </Button>
                ) : (
                  <StethoscopeButton type="submit">
                    Confirm Appointment Request
                  </StethoscopeButton>
                )}
              </div>
            </form>
          )}
        </div>

        <div className="lg:col-span-4">
          <BookingSummary
            service={selectedService}
            visitType={form.visitType}
            careMode={form.careMode}
            stateCode={form.stateCode}
            selectedDate={form.date}
            selectedTime={form.timeSlot}
            paymentPreference={form.paymentPreference}
          />
        </div>
      </div>
    </div>
  );
}
