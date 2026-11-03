import { isEmail, normalizeEmail } from "@/lib/account";
import { normalizeResetLocale, requestPasswordReset } from "@/lib/password-reset";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? normalizeEmail(body.email) : "";
  if (!isEmail(email)) return Response.json({ code: "email" }, { status: 400 });

  const result = await requestPasswordReset(email, normalizeResetLocale(body?.locale));
  if (!result.ok) {
    return Response.json({ code: result.code }, { status: result.code === "missing" ? 404 : 502 });
  }
  return Response.json({ ok: true });
}
