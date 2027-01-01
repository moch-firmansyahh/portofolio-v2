import { PERSONAL_INFO } from "@/data/portfolioData";

if (typeof window !== "undefined") {
  throw new Error("email.ts must only be imported on the server.");
}

const RESEND_API_URL = "https://api.resend.com/emails";
const DEFAULT_FROM_EMAIL = "Portfolio Contact <onboarding@resend.dev>";

export interface ContactEmailInput {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export interface ContactEmailResult {
  sent: boolean;
  error?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function isResendConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim());
}

/**
 * Mengirim notifikasi pesan kontak ke inbox tujuan menggunakan Resend REST API.
 * Tidak memerlukan package tambahan dan selalu aman dari HTML injection.
 */
export async function sendContactEmail({
  name,
  email,
  subject,
  message,
}: ContactEmailInput): Promise<ContactEmailResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return { sent: false, error: "RESEND_API_KEY is not configured." };
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || PERSONAL_INFO.email;
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;
  const topic = subject?.trim() || "New Contact Message";
  const emailSubject = `[Portfolio] ${topic} — ${name}`;

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeTopic = escapeHtml(topic);
  const safeMessageHtml = escapeHtml(message).replace(/\r?\n/g, "<br />");

  const textBody = [
    `New message from your portfolio contact form:`,
    ``,
    `Name    : ${name}`,
    `Email   : ${email}`,
    `Subject : ${topic}`,
    ``,
    `Message :`,
    message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #f8f9fa; padding: 24px; color: #111212;">
      <div style="max-width: 560px; margin: 0 auto; background-color: #ffffff; border: 2px solid #00c2ff; padding: 24px;">
        <div style="display: inline-block; background-color: #00c2ff; color: #111212; font-family: monospace; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; padding: 4px 10px; margin-bottom: 16px;">
          New Portfolio Message
        </div>
        <h2 style="margin: 0 0 16px; font-size: 20px; color: #111212;">${safeTopic}</h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px; font-size: 14px;">
          <tr>
            <td style="padding: 6px 0; color: #64748b; width: 84px;"><strong>From</strong></td>
            <td style="padding: 6px 0; color: #111212;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #64748b;"><strong>Email</strong></td>
            <td style="padding: 6px 0;"><a href="mailto:${safeEmail}" style="color: #0284c7; text-decoration: none;">${safeEmail}</a></td>
          </tr>
        </table>
        <div style="background-color: #f8f9fa; border-left: 3px solid #111212; padding: 14px 16px; font-size: 14px; line-height: 1.6; color: #111212;">
          ${safeMessageHtml}
        </div>
        <p style="margin: 18px 0 0; font-size: 12px; color: #64748b;">
          Hit reply in Gmail to respond directly to ${safeName} (${safeEmail}).
        </p>
      </div>
    </div>
  `;

  try {
    const response = await fetch(RESEND_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: emailSubject,
        text: textBody,
        html: htmlBody,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      console.error("Resend email delivery failed:", {
        status: response.status,
        detail: errorText.slice(0, 300),
      });
      return { sent: false, error: `Resend HTTP ${response.status}` };
    }

    return { sent: true };
  } catch (err) {
    const reason = err instanceof Error ? err.message : "Unknown error";
    console.error("Resend request error:", reason);
    return { sent: false, error: reason };
  }
}
