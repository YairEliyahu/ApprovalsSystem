import { getPrisma } from "@/lib/prisma";
import { isEmail, normalizeEmail } from "@/lib/account";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? normalizeEmail(body.email) : "";

  if (!isEmail(email)) {
    return Response.json({ available: false, valid: false });
  }

  const existing = await getPrisma().user.findUnique({
    where: { email },
    select: { id: true },
  });

  return Response.json({ available: !existing, valid: true });
}
