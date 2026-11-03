import bcrypt from "bcryptjs";
import { getPrisma } from "@/lib/prisma";
import {
  isEmail,
  isFullName,
  isPasswordValid,
  normalizeEmail,
  normalizeName,
  normalizePhone,
} from "@/lib/account";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? normalizeName(body.name) : "";
  const email = typeof body?.email === "string" ? normalizeEmail(body.email) : "";
  const phone = typeof body?.phone === "string" ? normalizePhone(body.phone) : null;
  const password = typeof body?.password === "string" ? body.password : "";

  if (!isFullName(name)) return Response.json({ field: "name" }, { status: 400 });
  if (!isEmail(email)) return Response.json({ field: "email" }, { status: 400 });
  if (!phone) return Response.json({ field: "phone" }, { status: 400 });
  if (!isPasswordValid(password)) return Response.json({ field: "password" }, { status: 400 });

  try {
    await getPrisma().user.create({
      data: {
        name,
        email,
        phone,
        passwordHash: await bcrypt.hash(password, 12),
      },
    });
  } catch (error) {
    if (isUniqueViolation(error)) {
      return Response.json({ field: "email", code: "taken" }, { status: 409 });
    }
    throw error;
  }

  return Response.json({ ok: true }, { status: 201 });
}

function isUniqueViolation(error: unknown) {
  return typeof error === "object" && error !== null && "code" in error && error.code === "P2002";
}
