import { NextResponse } from "next/server";
import { validateContactInput } from "@/features/contact/lib/validation";
import { CLINIC_INFO } from "@/shared/config/clinic";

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

  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    return NextResponse.json({ ok: true, mode: "preview" });
  }

  const recipient = process.env.CONTACT_TO_EMAIL ?? CLINIC_INFO.email;
  const sender =
    process.env.CONTACT_FROM_EMAIL ??
    "Shining Stars Healthcare <onboarding@resend.dev>";

  const textBody = [
    "New website inquiry — Shining Stars Healthcare Services",
    "",
    `Name: ${firstName} ${lastName}`,
    `Email: ${email}`,
    `Phone: ${phone || "Not provided"}`,
    `Topic: ${subject}`,
    "",
    "Message:",
    message,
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
        reply_to: email,
        subject: `[Clinic Inquiry] ${subject} — ${firstName} ${lastName}`,
        text: textBody,
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to deliver your message right now. Please call us or email directly.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, mode: "sent" });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to deliver your message right now. Please call us or email directly.",
      },
      { status: 502 },
    );
  }
}
