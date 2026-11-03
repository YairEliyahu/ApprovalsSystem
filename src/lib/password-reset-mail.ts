import { direction, type Locale } from "@/i18n/locale";

const copy = {
  he: {
    brand: "מערכת אישורים",
    subject: "קוד לאיפוס הסיסמה",
    title: "קוד לאיפוס הסיסמה",
    body: "הקוד תקף ל-10 דקות. אם לא ביקשת איפוס, אפשר להתעלם מהמייל.",
  },
  ar: {
    brand: "نظام التصاريح",
    subject: "رمز إعادة تعيين كلمة المرور",
    title: "رمز إعادة تعيين كلمة المرور",
    body: "الرمز صالح لمدة 10 دقائق. إذا لم تطلب إعادة التعيين، يمكنك تجاهل هذه الرسالة.",
  },
  en: {
    brand: "Approvals",
    subject: "Your password reset code",
    title: "Your password reset code",
    body: "This code is valid for 10 minutes. If you didn't ask to reset your password, you can ignore this email.",
  },
} as const;

export function passwordResetMessage(locale: Locale, code: string) {
  const text = copy[locale];
  const dir = direction(locale);
  const align = dir === "rtl" ? "right" : "left";
  const digits = code
    .split("")
    .map(
      (digit) =>
        `<td style="padding:0 4px;"><div style="width:44px;height:52px;line-height:52px;border:1px solid #c7d2fe;border-radius:12px;background:#f8fafc;text-align:center;font-size:28px;font-weight:700;color:#312e81;">${digit}</div></td>`,
    )
    .join("");

  const html = `<!DOCTYPE html>
<html lang="${locale}" dir="${dir}">
<body style="margin:0;background:#eef2ff;padding:24px;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:#ffffff;border-radius:16px;">
          <tr>
            <td style="padding:32px 28px;text-align:${align};">
              <p style="margin:0 0 8px;font-size:13px;font-weight:700;color:#4f46e5;">${text.brand}</p>
              <h1 style="margin:0 0 12px;font-size:22px;line-height:1.3;color:#1f2937;">${text.title}</h1>
              <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:#4b5563;">${text.body}</p>
              <table role="presentation" dir="ltr" align="center" cellpadding="0" cellspacing="0" style="margin:0 auto;">
                <tr>${digits}</tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return {
    subject: text.subject,
    text: `${text.title}: ${code}\n${text.body}`,
    html,
  };
}
