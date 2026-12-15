import { NextResponse } from "next/server";
import { validateContactInput } from "@/features/contact/lib/validation";
import { CLINIC_INFO } from "@/shared/config/clinic";
import {
  getClinicRecipientEmail,
  isEmailConfigured,
  sendTransactionalEmail,
} from "@/shared/lib/email";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 },
    );
  }

  if (
    typeof body === "object" &&
    body !== null &&
    typeof (body as Record<string, unknown>).website === "string" &&
    ((body as Record<string, unknown>).website as string).trim().length > 0
  ) {
    return NextResponse.json({ ok: true });
  }

  const validation = validateContactInput(body);
  if (!validation.valid) {
    return NextResponse.json(
      { ok: false, errors: validation.errors },
      { status: 400 },
    );
  }

  const { firstName, lastName, email, phone, subject, message } =
    validation.data;

  if (!isEmailConfigured()) {
    return NextResponse.json({ ok: true, mode: "preview" });
  }

  const clinicEmail = getClinicRecipientEmail();

  const clinicText = [
    `New website inquiry — ${CLINIC_INFO.name}`,
    "",
    `Name: ${firstName} ${lastName}`,
    `Email: ${email}`,
    `Phone: ${phone || "Not provided"}`,
    `Topic: ${subject}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const clinicSent = await sendTransactionalEmail({
    to: clinicEmail,
    toName: CLINIC_INFO.name,
    replyTo: email,
    replyToName: `${firstName} ${lastName}`,
    subject: `[Clinic Inquiry] ${subject} — ${firstName} ${lastName}`,
    text: clinicText,
  });

  if (!clinicSent) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to deliver your message right now. Please call us or email directly.",
      },
      { status: 502 },
    );
  }

  const visitorText = [
    `Hi ${firstName},`,
    "",
    `Thank you for contacting ${CLINIC_INFO.name}. We have received your inquiry regarding "${subject}" and typically respond within 1–2 business days.`,
    "",
    `If you need to add details or follow up, simply reply directly to this email (${clinicEmail}) or call/text ${CLINIC_INFO.phoneDisplay} (Mon – Fri, 9:00 AM – 5:00 PM CST).`,
    "",
    "Emergency Notice: If you are experiencing a medical or mental health emergency, please call 911 or call/text 988 for the Suicide & Crisis Lifeline.",
    "",
    "Warm regards,",
    CLINIC_INFO.name,
    CLINIC_INFO.cityState,
  ].join("\n");

  const acknowledgmentSent = await sendTransactionalEmail({
    to: email,
    toName: `${firstName} ${lastName}`,
    replyTo: clinicEmail,
    replyToName: CLINIC_INFO.name,
    subject: `We received your message — ${CLINIC_INFO.name}`,
    text: visitorText,
  });

  return NextResponse.json({
    ok: true,
    mode: "sent",
    acknowledgmentSent,
  });
}
