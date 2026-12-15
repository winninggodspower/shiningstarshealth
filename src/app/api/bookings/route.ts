import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import {
  formatReadableDate,
  getBookableService,
} from "@/features/booking/lib/booking-config";
import { validateBookingInput } from "@/features/booking/lib/validation";
import { CLINIC_INFO } from "@/shared/config/clinic";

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

  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    return NextResponse.json({ ok: true, referenceId, mode: "preview" });
  }

  const recipient = process.env.CONTACT_TO_EMAIL ?? CLINIC_INFO.email;
  const sender =
    process.env.CONTACT_FROM_EMAIL ??
    "Shining Stars Healthcare <onboarding@resend.dev>";

  const durationMinutes =
    data.visitType === "initial"
      ? (service?.initialMinutes ?? 60)
      : (service?.followUpMinutes ?? 30);

  const textBody = [
    `New Appointment Request (${referenceId}) — ${CLINIC_INFO.name}`,
    "",
    `Service: ${service?.title ?? data.serviceSlug} (${durationMinutes} min)`,
    `Visit Type: ${data.visitType === "initial" ? "Initial Evaluation" : "Follow-Up Visit"}`,
    `Care Mode: ${data.careMode === "in-person" ? "In-Person (Houston, TX)" : `Telehealth (${data.stateCode})`}`,
    `Preferred Date: ${formatReadableDate(data.date)}`,
    `Preferred Time: ${data.timeSlot} (Central Time · CST/CDT)`,
    `Coverage / Payment: ${data.paymentPreference}`,
    "",
    `Patient Name: ${data.firstName} ${data.lastName}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    "",
    `Optional Notes: ${data.notes || "None provided"}`,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: data.email,
        subject: `[Appointment Request ${referenceId}] ${service?.title ?? data.serviceSlug} — ${data.firstName} ${data.lastName}`,
        text: textBody,
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to submit your appointment request right now. Please call us directly.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, referenceId, mode: "sent" });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to submit your appointment request right now. Please call us directly.",
      },
      { status: 502 },
    );
  }
}
