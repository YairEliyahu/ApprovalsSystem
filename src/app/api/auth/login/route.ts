import bcrypt from "bcryptjs";
import { isEmail, normalizeEmail } from "@/lib/account";
import { getPrisma } from "@/lib/prisma";
import { createSession } from "@/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? normalizeEmail(body.email) : "";
  const password = typeof body?.password === "string" ? body.password : "";

  if (!isEmail(email)) return Response.json({ code: "email" }, { status: 400 });
  if (!password) return Response.json({ code: "password" }, { status: 400 });

  const user = await getPrisma().user.findUnique({ where: { email } });
  const matches = user?.passwordHash ? await bcrypt.compare(password, user.passwordHash) : false;
  if (!user || !matches) return Response.json({ code: "credentials" }, { status: 401 });

  await createSession(user.id);
  return Response.json({ name: user.name, email: user.email });
}
