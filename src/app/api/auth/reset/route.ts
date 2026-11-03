import { isEmail, isPasswordValid, normalizeEmail } from "@/lib/account";
import { completePasswordReset, normalizeResetCode } from "@/lib/password-reset";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? normalizeEmail(body.email) : "";
  const code = typeof body?.code === "string" ? normalizeResetCode(body.code) : null;
  const password = typeof body?.password === "string" ? body.password : "";

  if (!isEmail(email) || !code) return Response.json({ code: "invalid" }, { status: 400 });
  if (!isPasswordValid(password)) return Response.json({ code: "password" }, { status: 400 });

  const reset = await completePasswordReset(email, code, password);
  if (!reset) return Response.json({ code: "invalid" }, { status: 400 });
  return Response.json({ ok: true });
}
