import { isEmail, normalizeEmail } from "@/lib/account";
import { normalizeResetCode, verifyResetCode } from "@/lib/password-reset";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? normalizeEmail(body.email) : "";
  const code = typeof body?.code === "string" ? normalizeResetCode(body.code) : null;
  if (!isEmail(email) || !code) return Response.json({ code: "invalid" }, { status: 400 });

  const valid = await verifyResetCode(email, code);
  if (!valid) return Response.json({ code: "invalid" }, { status: 400 });
  return Response.json({ ok: true });
}
