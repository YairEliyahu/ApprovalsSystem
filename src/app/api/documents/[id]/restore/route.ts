import { isDocumentId } from "@/lib/save-document";
import { getPrisma } from "@/lib/prisma";
import { currentUser } from "@/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await currentUser();
  if (!user) return Response.json({ code: "auth" }, { status: 401 });

  const { id } = await params;
  if (!isDocumentId(id)) return Response.json({ code: "invalid" }, { status: 400 });

  const restored = await getPrisma().document.updateMany({
    where: { id, userId: user.id, archivedAt: { not: null } },
    data: { archivedAt: null },
  });
  if (restored.count !== 1) return Response.json({ code: "missing" }, { status: 404 });

  return Response.json({ ok: true });
}
