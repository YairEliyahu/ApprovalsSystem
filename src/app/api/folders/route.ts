import { isFolderName, normalizeFolderName } from "@/lib/folder";
import { getPrisma } from "@/lib/prisma";
import { currentUser } from "@/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const user = await currentUser();
  if (!user) return Response.json({ code: "auth" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name : "";
  if (!isFolderName(name)) return Response.json({ code: "name" }, { status: 400 });

  const folder = await getPrisma().folder.create({
    data: { userId: user.id, name: normalizeFolderName(name) },
    select: { id: true, name: true },
  });

  return Response.json(folder);
}
