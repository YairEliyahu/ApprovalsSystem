import { parseExpiry, resolveUploadKind } from "@/lib/document-file";
import { finishDocumentUpload, isDocumentId } from "@/lib/save-document";
import { currentUser } from "@/lib/session";
import { storageConfigured } from "@/lib/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const user = await currentUser();
  if (!user) return Response.json({ code: "auth" }, { status: 401 });
  if (!storageConfigured()) return Response.json({ code: "storage" }, { status: 503 });

  const body = await request.json().catch(() => null);
  const documentId = typeof body?.documentId === "string" ? body.documentId : "";
  const title = typeof body?.title === "string" ? body.title : "";
  const expiresAt = body?.expiresAt == null || body.expiresAt === "" ? null : typeof body.expiresAt === "string" ? parseExpiry(body.expiresAt) : null;
  const expiryMissing = body?.expiresAt != null && body.expiresAt !== "" && !expiresAt;
  const fileName = typeof body?.fileName === "string" ? body.fileName : "";
  const contentType = typeof body?.contentType === "string" ? body.contentType : "";
  const replacesDocumentId = typeof body?.replacesDocumentId === "string" ? body.replacesDocumentId : undefined;
  const folderId = typeof body?.folderId === "string" && body.folderId ? body.folderId : null;
  const kind = resolveUploadKind(contentType, fileName);

  if (!isDocumentId(documentId) || expiryMissing || !kind) return Response.json({ code: "invalid" }, { status: 400 });

  try {
    const result = await finishDocumentUpload({
      userId: user.id,
      documentId,
      title,
      expiresAt,
      kind,
      replacesDocumentId,
      folderId,
    });
    if (!result.ok) return Response.json({ code: result.code }, { status: result.code === "missing" ? 404 : 400 });
    return Response.json({ id: result.document.id });
  } catch {
    return Response.json({ code: "failed" }, { status: 502 });
  }
}
