import { CLINIC_INFO } from "@/shared/config/clinic";

export interface EmailMessage {
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
}

export function getClinicRecipientEmail(): string {
  return process.env.CONTACT_TO_EMAIL?.trim() || CLINIC_INFO.email;
}

export function isResendConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim());
}

/** Sends a plain-text transactional email via the Resend REST API. */
export async function sendResendEmail({
  to,
  replyTo,
  subject,
  text,
}: EmailMessage): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return false;

  const from =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    `${CLINIC_INFO.name} <onboarding@resend.dev>`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        ...(replyTo ? { reply_to: replyTo } : {}),
        subject,
        text,
      }),
    });

    return response.ok;
  } catch {
    return false;
  }
}
