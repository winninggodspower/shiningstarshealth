import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import {
  formatReadableDate,
  getBookableService,
} from "@/features/booking/lib/booking-config";
import { validateBookingInput } from "@/features/booking/lib/validation";
import { CLINIC_INFO } from "@/shared/config/clinic";
import {
  getClinicRecipientEmail,
  isEmailConfigured,
  sendTransactionalEmail,
} from "@/shared/lib/email";

function generateReferenceId(): string {
  return `SSH-${randomBytes(3).toString("hex").toUpperCase()}`;
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid booking request payload." },
      { status: 400 },
    );
  }

  if (
    typeof body === "object" &&
    body !== null &&
    typeof (body as Record<string, unknown>).website === "string" &&
    ((body as Record<string, unknown>).website as string).trim().length > 0
  ) {
    return NextResponse.json({
      ok: true,
      referenceId: generateReferenceId(),
    });
  }

  const validation = validateBookingInput(body);
  if (!validation.valid) {
    return NextResponse.json(
      { ok: false, errors: validation.errors },
      { status: 400 },
    );
  }

  const data = validation.data;
  const service = getBookableService(data.serviceSlug);
  const referenceId = generateReferenceId();

  if (!isEmailConfigured()) {
    return NextResponse.json({ ok: true, referenceId, mode: "preview" });
  }

  const clinicEmail = getClinicRecipientEmail();
  const durationMinutes =
    data.visitType === "initial"
      ? (service?.initialMinutes ?? 60)
      : (service?.followUpMinutes ?? 30);

  const serviceTitle = service?.title ?? data.serviceSlug;
  const visitLabel =
    data.visitType === "initial" ? "Initial Evaluation" : "Follow-Up Visit";
  const formatLabel =
    data.careMode === "in-person"
      ? "In-Person (Houston, TX)"
      : `Telehealth (${data.stateCode})`;
  const formattedDate = formatReadableDate(data.date);

  const clinicText = [
    `New Appointment Request (${referenceId}) — ${CLINIC_INFO.name}`,
    "",
    `Service: ${serviceTitle} (${durationMinutes} min)`,
    `Visit Type: ${visitLabel}`,
    `Care Format: ${formatLabel}`,
    `Preferred Date: ${formattedDate}`,
    `Preferred Time: ${data.timeSlot} (Central Time · CST/CDT)`,
    `Coverage / Payment: ${data.paymentPreference}`,
    "",
    `Patient Name: ${data.firstName} ${data.lastName}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    "",
    `Optional Notes: ${data.notes || "None provided"}`,
  ].join("\n");

  const clinicSent = await sendTransactionalEmail({
    to: clinicEmail,
    toName: CLINIC_INFO.name,
    replyTo: data.email,
    replyToName: `${data.firstName} ${data.lastName}`,
    subject: `[Appointment Request ${referenceId}] ${serviceTitle} — ${data.firstName} ${data.lastName}`,
    text: clinicText,
  });

  if (!clinicSent) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to submit your appointment request right now. Please call us directly.",
      },
      { status: 502 },
    );
  }

  const customerText = [
    `Hi ${data.firstName},`,
    "",
    `Thank you for requesting an appointment with ${CLINIC_INFO.name}. We have received your request and will reply shortly to finalize your visit time, intake forms, and payment or insurance verification.`,
    "",
    `Reference ID: ${referenceId}`,
    `Provider: ${CLINIC_INFO.providerName}, ${CLINIC_INFO.providerCredentials}`,
    `Service: ${serviceTitle} (${durationMinutes} min · ${visitLabel})`,
    `Care Format: ${formatLabel}`,
    `Requested Date & Time: ${formattedDate} at ${data.timeSlot} (Central Time · CST/CDT)`,
    `Coverage Preference: ${data.paymentPreference}`,
    "",
    "Payment & Confirmation:",
    "No payment was collected online. Any applicable visit fee, copay, or payment instructions will be shared directly by email once your appointment is confirmed.",
    "",
    `Need to make a change or ask a question? Reply directly to this email (${clinicEmail}) or call/text ${CLINIC_INFO.phoneDisplay} (Mon – Fri, 9:00 AM – 5:00 PM CST).`,
    "",
    "Emergency Notice: If you are experiencing a medical or mental health emergency, please call 911 or call/text 988 for the Suicide & Crisis Lifeline.",
    "",
    `Warm regards,`,
    `${CLINIC_INFO.name}`,
    `${CLINIC_INFO.cityState}`,
  ].join("\n");

  const acknowledgmentSent = await sendTransactionalEmail({
    to: data.email,
    toName: `${data.firstName} ${data.lastName}`,
    replyTo: clinicEmail,
    replyToName: CLINIC_INFO.name,
    subject: `Appointment Request Received (${referenceId}) — ${CLINIC_INFO.name}`,
    text: customerText,
  });

  return NextResponse.json({
    ok: true,
    referenceId,
    mode: "sent",
    acknowledgmentSent,
  });
}
