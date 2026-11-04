import { isDocumentId } from "@/lib/save-document";
import { getPrisma } from "@/lib/prisma";
import { currentUser } from "@/lib/session";
import { presignView, storageConfigured } from "@/lib/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await currentUser();
  if (!user) return Response.json({ code: "auth" }, { status: 401 });
  if (!storageConfigured()) return Response.json({ code: "storage" }, { status: 503 });

  const { id } = await params;
  if (!isDocumentId(id)) return Response.json({ code: "invalid" }, { status: 400 });

  const document = await getPrisma().document.findFirst({
    where: { id, userId: user.id },
    select: { title: true, normalizedKey: true, mimeType: true },
  });
  if (!document) return Response.json({ code: "missing" }, { status: 404 });

  const extension = document.mimeType === "application/pdf" ? "pdf" : document.mimeType === "image/png" ? "png" : "jpg";
  const url = await presignView(document.normalizedKey, `${document.title}.${extension}`);
  return Response.redirect(url, 302);
}
