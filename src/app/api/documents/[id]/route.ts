import { isDocumentId } from "@/lib/save-document";
import { getPrisma } from "@/lib/prisma";
import { revokeSharesForDocument } from "@/lib/share";
import { currentUser } from "@/lib/session";
import { deleteObject } from "@/lib/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await currentUser();
  if (!user) return Response.json({ code: "auth" }, { status: 401 });

  const { id } = await params;
  if (!isDocumentId(id)) return Response.json({ code: "invalid" }, { status: 400 });

  const body = await request.json().catch(() => null);
  const folderId = body?.folderId === null ? null : typeof body?.folderId === "string" ? body.folderId : undefined;
  if (folderId === undefined) return Response.json({ code: "invalid" }, { status: 400 });

  if (folderId) {
    const folder = await getPrisma().folder.findFirst({ where: { id: folderId, userId: user.id }, select: { id: true } });
    if (!folder) return Response.json({ code: "missing" }, { status: 404 });
  }

  const moved = await getPrisma().document.updateMany({
    where: { id, userId: user.id, archivedAt: null },
    data: { folderId },
  });
  if (moved.count !== 1) return Response.json({ code: "missing" }, { status: 404 });

  return Response.json({ ok: true });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await currentUser();
  if (!user) return Response.json({ code: "auth" }, { status: 401 });

  const { id } = await params;
  if (!isDocumentId(id)) return Response.json({ code: "invalid" }, { status: 400 });

  const document = await getPrisma().document.findFirst({
    where: { id, userId: user.id },
    select: { id: true, originalKey: true, normalizedKey: true },
  });
  if (!document) return Response.json({ code: "missing" }, { status: 404 });

  await revokeSharesForDocument(user.id, document.id);
  await Promise.all([
    deleteObject(document.originalKey).catch(() => undefined),
    document.normalizedKey === document.originalKey
      ? undefined
      : deleteObject(document.normalizedKey).catch(() => undefined),
  ]);
  await getPrisma().document.delete({ where: { id: document.id } });

  return Response.json({ ok: true });
}
