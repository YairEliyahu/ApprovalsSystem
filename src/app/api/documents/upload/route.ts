import { resolveUploadKind } from "@/lib/document-file";
import { beginDocumentUpload } from "@/lib/save-document";
import { currentUser } from "@/lib/session";
import { documentKey, ensureUploadCors, presignUpload, storageConfigured } from "@/lib/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const user = await currentUser();
  if (!user) return Response.json({ code: "auth" }, { status: 401 });
  if (!storageConfigured()) return Response.json({ code: "storage" }, { status: 503 });

  const body = await request.json().catch(() => null);
  const fileName = typeof body?.fileName === "string" ? body.fileName : "";
  const contentType = typeof body?.contentType === "string" ? body.contentType : "";
  const byteSize = typeof body?.byteSize === "number" ? body.byteSize : 0;
  const kind = resolveUploadKind(contentType, fileName);
  if (!kind) return Response.json({ code: "type" }, { status: 400 });

  const result = await beginDocumentUpload(user.id, kind, byteSize);
  if (!result.ok) return Response.json({ code: result.code }, { status: 400 });

  await ensureUploadCors().catch(() => undefined);
  try {
    const uploadUrl = await presignUpload(
      documentKey(user.id, result.documentId, "documents", "original"),
      result.contentType,
    );
    return Response.json({
      documentId: result.documentId,
      contentType: result.contentType,
      uploadUrl,
    });
  } catch {
    return Response.json({ code: "storage" }, { status: 503 });
  }
}
