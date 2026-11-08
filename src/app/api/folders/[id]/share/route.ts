import { isFolderId } from "@/lib/folder";
import { presentFolderShare, revokeFolderShare } from "@/lib/share";
import { currentUser } from "@/lib/session";
import { storageConfigured } from "@/lib/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await currentUser();
  if (!user) return Response.json({ code: "auth" }, { status: 401 });
  if (!storageConfigured()) return Response.json({ code: "storage" }, { status: 503 });

  const { id } = await params;
  if (!isFolderId(id)) return Response.json({ code: "invalid" }, { status: 400 });

  try {
    const result = await presentFolderShare(user.id, id);
    if (!result.ok) return Response.json({ code: result.code }, { status: result.code === "missing" ? 404 : 502 });
    return Response.json({ id: result.id, url: result.url, svg: result.svg, count: result.count });
  } catch {
    return Response.json({ code: "failed" }, { status: 502 });
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await currentUser();
  if (!user) return Response.json({ code: "auth" }, { status: 401 });

  const { id } = await params;
  if (!isFolderId(id)) return Response.json({ code: "invalid" }, { status: 400 });

  const revoked = await revokeFolderShare(user.id, id);
  if (!revoked) return Response.json({ code: "missing" }, { status: 404 });
  return Response.json({ ok: true });
}
