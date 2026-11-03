import { isEmail, normalizeEmail } from "./account";

const resendUrl = "https://api.resend.com/emails";

export type MailMessage = {
  to: string;
  subject: string;
  text: string;
  html: string;
};

export type MailFailure = "not_configured" | "invalid_message" | "rejected";

export type MailResult =
  | { ok: true; id: string }
  | { ok: false; code: MailFailure };

export function isMailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.MAIL_FROM);
}

export async function sendMail(message: MailMessage): Promise<MailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM?.trim();
  if (!apiKey || !from) {
    return { ok: false, code: "not_configured" };
  }

  const to = normalizeEmail(message.to);
  const subject = message.subject.trim();
  const text = message.text.trim();
  const html = message.html.trim();
  if (!isEmail(to) || !subject || subject.length > 200 || !text || !html) {
    return { ok: false, code: "invalid_message" };
  }

  let response: Response;
  try {
    response = await fetch(resendUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject,
        text,
        html,
      }),
    });
  } catch {
    return { ok: false, code: "rejected" };
  }

  if (!response.ok) {
    return { ok: false, code: "rejected" };
  }

  const body = (await response.json()) as { id?: unknown };
  if (typeof body.id !== "string" || !body.id) {
    return { ok: false, code: "rejected" };
  }

  return { ok: true, id: body.id };
}
