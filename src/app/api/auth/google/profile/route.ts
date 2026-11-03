import { isFullName, normalizeName, normalizePhone, profileNeedsDetails } from "@/lib/account";
import { getPrisma } from "@/lib/prisma";
import { currentUser } from "@/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const sessionUser = await currentUser();
  if (!sessionUser) return Response.json({ code: "auth" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? normalizeName(body.name) : "";
  const phone = typeof body?.phone === "string" ? normalizePhone(body.phone) : null;
  if (!isFullName(name)) return Response.json({ field: "name" }, { status: 400 });
  if (!phone) return Response.json({ field: "phone" }, { status: 400 });

  const user = await getPrisma().user.update({
    where: { id: sessionUser.id },
    data: { name, phone },
    select: { name: true, email: true, phone: true },
  });

  return Response.json({
    user: { name: user.name, email: user.email, needsProfile: profileNeedsDetails(user) },
  });
}
