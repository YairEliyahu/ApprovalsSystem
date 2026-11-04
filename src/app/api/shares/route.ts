import { createBundleShare, revokeBundleShares, shareDocumentIds, shareMinutes } from "@/lib/share";
import { currentUser } from "@/lib/session";
import { storageConfigured } from "@/lib/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const user = await currentUser();
  if (!user) return Response.json({ code: "auth" }, { status: 401 });
  if (!storageConfigured()) return Response.json({ code: "storage" }, { status: 503 });

  const body = await request.json().catch(() => null);
  const followsPermits = body?.followsPermits === true;
  const minutes = shareMinutes(body?.minutes);
  const documentIds = shareDocumentIds(body?.documentIds);
  if (!documentIds || (followsPermits && minutes != null) || (!followsPermits && minutes == null)) {
    return Response.json({ code: "invalid" }, { status: 400 });
  }

  try {
    const result = await createBundleShare(
      user.id,
      documentIds,
      minutes == null ? { followsPermits: true } : { minutes },
    );
    if (!result.ok) return Response.json({ code: result.code }, { status: result.code === "auth" ? 401 : 400 });
    return Response.json({
      id: result.id,
      url: result.url,
      svg: result.svg,
      expiresAt: result.expiresAt,
      followsPermits: result.followsPermits,
      count: result.count,
    });
  } catch {
    return Response.json({ code: "failed" }, { status: 502 });
  }
}

export async function DELETE() {
  const user = await currentUser();
  if (!user) return Response.json({ code: "auth" }, { status: 401 });
  await revokeBundleShares(user.id);
  return Response.json({ ok: true });
}
