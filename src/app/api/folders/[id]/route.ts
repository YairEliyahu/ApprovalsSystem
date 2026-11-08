import { isFolderId, isFolderName, normalizeFolderName } from "@/lib/folder";
import { getPrisma } from "@/lib/prisma";
import { currentUser } from "@/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await currentUser();
  if (!user) return Response.json({ code: "auth" }, { status: 401 });

  const { id } = await params;
  if (!isFolderId(id)) return Response.json({ code: "invalid" }, { status: 400 });

  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name : "";
  if (!isFolderName(name)) return Response.json({ code: "name" }, { status: 400 });

  const renamed = await getPrisma().folder.updateMany({
    where: { id, userId: user.id },
    data: { name: normalizeFolderName(name) },
  });
  if (renamed.count !== 1) return Response.json({ code: "missing" }, { status: 404 });

  return Response.json({ id, name: normalizeFolderName(name) });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await currentUser();
  if (!user) return Response.json({ code: "auth" }, { status: 401 });

  const { id } = await params;
  if (!isFolderId(id)) return Response.json({ code: "invalid" }, { status: 400 });

  const prisma = getPrisma();
  const folder = await prisma.folder.findFirst({
    where: { id, userId: user.id },
    select: { id: true, _count: { select: { documents: true } } },
  });
  if (!folder) return Response.json({ code: "missing" }, { status: 404 });
  if (folder._count.documents > 0) return Response.json({ code: "notEmpty" }, { status: 409 });

  await prisma.folder.delete({ where: { id: folder.id } });
  return Response.json({ ok: true });
}
