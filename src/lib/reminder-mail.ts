import { direction, type Locale } from "@/i18n/locale";

const copy = {
  he: {
    subject: (title: string) => `האישור ${title} עומד לפוג`,
    title: "אישור עומד לפוג",
    body: (title: string, expiry: string, days: number) =>
      `האישור ${title} בתוקף עד ${expiry}. נשארו ${days} ימים. אפשר לחדש אותו באזור האישורים.`,
  },
} as const;

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char);
}

export function reminderMessage(title: string, expiry: string, daysLeft: number) {
  const locale: Locale = "he";
  const text = copy.he;
  const dir = direction(locale);
  const safeTitle = escapeHtml(title);
  const body = text.body(safeTitle, expiry, daysLeft);
  const html = `<!DOCTYPE html>
<html lang="${locale}" dir="${dir}">
<body style="margin:0;background:#eef2ff;padding:24px;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:#ffffff;border-radius:16px;">
          <tr>
            <td style="padding:32px 28px;text-align:right;">
              <p style="margin:0 0 8px;font-size:13px;font-weight:700;color:#4f46e5;">Approvals</p>
              <h1 style="margin:0 0 12px;font-size:22px;line-height:1.3;color:#1f2937;">${text.title}</h1>
              <p style="margin:0;font-size:15px;line-height:1.6;color:#4b5563;">${body}</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return {
    subject: text.subject(title).slice(0, 200),
    text: text.body(title, expiry, daysLeft),
    html,
  };
}
