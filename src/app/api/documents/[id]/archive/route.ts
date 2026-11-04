import { isDocumentId } from "@/lib/save-document";
import { getPrisma } from "@/lib/prisma";
import { revokeSharesForDocument } from "@/lib/share";
import { currentUser } from "@/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await currentUser();
  if (!user) return Response.json({ code: "auth" }, { status: 401 });

  const { id } = await params;
  if (!isDocumentId(id)) return Response.json({ code: "invalid" }, { status: 400 });

  const document = await getPrisma().document.findFirst({
    where: { id, userId: user.id },
    select: { id: true, archivedAt: true },
  });
  if (!document) return Response.json({ code: "missing" }, { status: 404 });
  if (document.archivedAt) return Response.json({ ok: true });

  await revokeSharesForDocument(user.id, document.id);
  await getPrisma().document.update({
    where: { id: document.id },
    data: { archivedAt: new Date() },
  });

  return Response.json({ ok: true });
}
