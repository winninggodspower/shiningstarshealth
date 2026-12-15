import { CLINIC_INFO } from "@/shared/config/clinic";

export interface EmailMessage {
  to: string;
  toName?: string;
  replyTo?: string;
  replyToName?: string;
  subject: string;
  text: string;
}

interface SenderIdentity {
  address: string;
  name: string;
}

function parseSender(): SenderIdentity | null {
  const raw = process.env.CONTACT_FROM_EMAIL?.trim();
  if (!raw) return null;

  const defaultName = process.env.CONTACT_FROM_NAME?.trim() || CLINIC_INFO.name;
  const match = raw.match(/^(.+?)\s*<([^>]+)>$/);

  if (match) {
    const parsedName = match[1].replace(/^["']|["']$/g, "").trim();
    const parsedAddress = match[2].trim();
    if (!parsedAddress) return null;
    return {
      address: parsedAddress,
      name: parsedName || defaultName,
    };
  }

  return {
    address: raw,
    name: defaultName,
  };
}

export function getClinicRecipientEmail(): string {
  return process.env.CONTACT_TO_EMAIL?.trim() || CLINIC_INFO.email;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function textToHtml(text: string): string {
  const paragraphs = text
    .split(/\n{2,}/)
    .map((block) => `<p style="margin:0 0 12px 0;">${escapeHtml(block).replace(/\n/g, "<br />")}</p>`)
    .join("");

  return `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;font-size:14px;line-height:1.6;color:#1f2937;">${paragraphs}</div>`;
}

export function isEmailConfigured(): boolean {
  return Boolean(process.env.ZOHO_CPAAS_API_KEY?.trim() && parseSender());
}

/** Sends a plain-text transactional email via the Zoho CPaaS (ZeptoMail) v1.1 API. */
export async function sendTransactionalEmail({
  to,
  toName,
  replyTo,
  replyToName,
  subject,
  text,
}: EmailMessage): Promise<boolean> {
  const apiKey = process.env.ZOHO_CPAAS_API_KEY?.trim();
  const sender = parseSender();
  if (!apiKey || !sender) return false;

  const endpoint =
    process.env.ZOHO_CPAAS_API_URL?.trim() ||
    "https://cpaas.zoho.com/v1.1/email";
  const bounceAddress = process.env.ZOHO_CPAAS_BOUNCE_ADDRESS?.trim() || undefined;
  const authorization = apiKey.toLowerCase().startsWith("zoho-enczapikey ")
    ? apiKey
    : `Zoho-enczapikey ${apiKey}`;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: authorization,
      },
      body: JSON.stringify({
        ...(bounceAddress ? { bounce_address: bounceAddress } : {}),
        from: sender,
        to: [
          {
            email_address: {
              address: to,
              ...(toName ? { name: toName } : {}),
            },
          },
        ],
        ...(replyTo
          ? {
              reply_to: [
                {
                  address: replyTo,
                  ...(replyToName ? { name: replyToName } : {}),
                },
              ],
            }
          : {}),
        subject,
        htmlbody: textToHtml(text),
        textbody: text,
      }),
    });

    if (!response.ok) {
      console.error(
        "[email] Zoho CPaaS error:",
        response.status,
        await response.text().catch(() => ""),
      );
      return false;
    }

    return true;
  } catch (error) {
    console.error("[email] Zoho CPaaS request failed:", error);
    return false;
  }
}
