import { createCipheriv, createDecipheriv, createHash, randomBytes } from "crypto";
import QRCode from "qrcode";
import { appOrigin } from "@/lib/google";
import { buildBundle } from "@/lib/bundle-pdf";
import { documentStatus } from "@/lib/document-status";
import { getPrisma } from "@/lib/prisma";
import { hashSessionToken } from "@/lib/session";
import { deleteObject, readObject, writeObject } from "@/lib/storage";

const durations = new Set([15, 60, 1440]);

function sealKey() {
  return createHash("sha256").update(process.env.SESSION_SECRET || "approvals-dev").digest();
}

export function sealShareToken(token: string) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", sealKey(), iv);
  const encrypted = Buffer.concat([cipher.update(token, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([iv, tag, encrypted]).toString("base64url");
}

export function openShareToken(sealed: string) {
  const raw = Buffer.from(sealed, "base64url");
  if (raw.length < 29) throw new Error("seal");
  const iv = raw.subarray(0, 12);
  const tag = raw.subarray(12, 28);
  const encrypted = raw.subarray(28);
  const decipher = createDecipheriv("aes-256-gcm", sealKey(), iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(encrypted), decipher.final()]).toString("utf8");
}


const permitSelect = {
  id: true,
  title: true,
  expiresAt: true,
  mimeType: true,
  normalizedKey: true,
  archivedAt: true,
  replacedById: true,
} as const;

type PermitRow = {
  id: string;
  title: string;
  expiresAt: Date | null;
  mimeType: string;
  normalizedKey: string;
  archivedAt: Date | null;
  replacedById: string | null;
};

export function shareMinutes(value: unknown) {
  return typeof value === "number" && durations.has(value) ? value : null;
}

export function permitIsOpen(expiresAt: Date | null, now = new Date()) {
  return documentStatus(expiresAt, 0, now) !== "expired";
}

export function shareDocumentIds(value: unknown) {
  if (!Array.isArray(value) || value.length === 0 || value.length > 40) return null;
  const ids = value.filter((id): id is string => typeof id === "string" && id.length >= 8 && id.length <= 80);
  if (ids.length !== value.length) return null;
  return [...new Set(ids)];
}

export async function createBundleShare(
  userId: string,
  documentIds: string[],
  lifetime: { minutes: number } | { followsPermits: true },
) {
  const prisma = getPrisma();
  const followsPermits = "followsPermits" in lifetime;
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { id: true, name: true } });
  if (!user) return { ok: false as const, code: "auth" as const };

  const documents = await prisma.document.findMany({
    where: { userId, archivedAt: null, id: { in: documentIds } },
    orderBy: [{ expiresAt: { sort: "asc", nulls: "last" } }, { title: "asc" }],
  });
  if (documents.length === 0) return { ok: false as const, code: "empty" as const };
  const included = followsPermits ? documents.filter((document) => permitIsOpen(document.expiresAt)) : documents;
  if (included.length === 0) return { ok: false as const, code: "expired" as const };

  const token = randomBytes(32).toString("base64url");
  const expiresAt = followsPermits ? null : new Date(Date.now() + lifetime.minutes * 60 * 1000);
  const share = await prisma.shareLink.create({
    data: {
      userId,
      tokenHash: hashSessionToken(token),
      expiresAt,
      followsPermits,
      items: {
        create: included.map((document, index) => ({ documentId: document.id, sortOrder: index })),
      },
    },
  });

  if (!followsPermits) {
    const sources = [];
    for (const document of included) {
      const bytes = await readObject(document.normalizedKey);
      sources.push({
        title: document.title,
        expiresAt: document.expiresAt,
        mimeType: document.mimeType,
        bytes,
      });
    }
    const pdf = await buildBundle({ name: user.name, generatedAt: new Date(), documents: sources });
    const bundleKey = `shares/${share.id}/bundle.pdf`;
    try {
      await writeObject(bundleKey, pdf, "application/pdf");
      await prisma.shareLink.update({ where: { id: share.id }, data: { bundleKey } });
    } catch (error) {
      await prisma.shareLink.delete({ where: { id: share.id } }).catch(() => undefined);
      throw error;
    }
  }

  const previous = await prisma.shareLink.findMany({
    where: { userId, revokedAt: null, folderId: null, id: { not: share.id } },
    select: { id: true, bundleKey: true },
  });
  if (previous.length > 0) {
    await prisma.shareLink.updateMany({
      where: { id: { in: previous.map((item) => item.id) } },
      data: { revokedAt: new Date() },
    });
    await Promise.all(previous.map((item) => (item.bundleKey ? deleteObject(item.bundleKey).catch(() => undefined) : undefined)));
  }

  const url = `${appOrigin()}/s/${token}`;
  const svg = await QRCode.toString(url, { type: "svg", margin: 1, color: { dark: "#111827", light: "#ffffff" } });
  return {
    ok: true as const,
    id: share.id,
    url,
    svg,
    expiresAt: expiresAt ? expiresAt.toISOString() : null,
    followsPermits,
    count: included.length,
  };
}

async function resolveSharePermits(shareId: string) {
  const prisma = getPrisma();
  const items = await prisma.shareItem.findMany({
    where: { shareLinkId: shareId },
    orderBy: { sortOrder: "asc" },
    select: { document: { select: permitSelect } },
  });
  const seen = new Set<string>();
  const current: PermitRow[] = [];
  for (const item of items) {
    let document: PermitRow | null = item.document;
    for (let hop = 0; document && document.archivedAt && document.replacedById && hop < 12; hop += 1) {
      document = await prisma.document.findUnique({ where: { id: document.replacedById }, select: permitSelect });
    }
    if (!document || document.archivedAt || !permitIsOpen(document.expiresAt) || seen.has(document.id)) continue;
    seen.add(document.id);
    current.push(document);
  }
  return current;
}

export async function findLiveShareId(userId: string) {
  const share = await getPrisma().shareLink.findFirst({
    where: { userId, revokedAt: null, folderId: null },
    orderBy: { createdAt: "desc" },
    select: { id: true, expiresAt: true, followsPermits: true, bundleKey: true },
  });
  if (!share) return null;
  if (share.followsPermits) {
    const permits = await resolveSharePermits(share.id);
    return permits.length > 0 ? share.id : null;
  }
  if (!share.bundleKey || !share.expiresAt || share.expiresAt <= new Date()) return null;
  return share.id;
}

export async function revokeSharesForDocument(userId: string, documentId: string) {
  const prisma = getPrisma();
  const live = await prisma.shareLink.findMany({
    where: { userId, revokedAt: null, followsPermits: false, items: { some: { documentId } } },
    select: { id: true, bundleKey: true },
  });
  if (live.length === 0) return;
  await prisma.shareLink.updateMany({
    where: { id: { in: live.map((item) => item.id) } },
    data: { revokedAt: new Date() },
  });
  await Promise.all(live.map((item) => (item.bundleKey ? deleteObject(item.bundleKey).catch(() => undefined) : undefined)));
}

export async function revokeBundleShares(userId: string) {
  const prisma = getPrisma();
  const live = await prisma.shareLink.findMany({
    where: { userId, revokedAt: null, folderId: null },
    select: { id: true, bundleKey: true },
  });
  if (live.length === 0) return;
  await prisma.shareLink.updateMany({
    where: { id: { in: live.map((item) => item.id) } },
    data: { revokedAt: new Date() },
  });
  await Promise.all(live.map((item) => (item.bundleKey ? deleteObject(item.bundleKey).catch(() => undefined) : undefined)));
}

async function folderOpenPermits(userId: string, folderId: string) {
  const documents = await getPrisma().document.findMany({
    where: { userId, folderId, archivedAt: null },
    orderBy: [{ expiresAt: { sort: "asc", nulls: "last" } }, { title: "asc" }],
    select: permitSelect,
  });
  return documents.filter((document) => permitIsOpen(document.expiresAt));
}

async function bundleBytes(name: string, documents: PermitRow[]) {
  const sources = [];
  for (const document of documents) {
    sources.push({
      title: document.title,
      expiresAt: document.expiresAt,
      mimeType: document.mimeType,
      bytes: await readObject(document.normalizedKey),
    });
  }
  return buildBundle({ name, generatedAt: new Date(), documents: sources });
}

async function shareCode(token: string) {
  const url = `${appOrigin()}/s/${token}`;
  const svg = await QRCode.toString(url, { type: "svg", margin: 1, color: { dark: "#111827", light: "#ffffff" } });
  return { url, svg };
}

export async function presentFolderShare(userId: string, folderId: string) {
  const prisma = getPrisma();
  const folder = await prisma.folder.findFirst({ where: { id: folderId, userId }, select: { id: true } });
  if (!folder) return { ok: false as const, code: "missing" as const };

  const live = await prisma.shareLink.findMany({
    where: { userId, folderId, revokedAt: null },
    orderBy: { createdAt: "desc" },
    select: { id: true, tokenSeal: true },
  });
  if (live.length > 1) {
    await prisma.shareLink.updateMany({
      where: { id: { in: live.slice(1).map((item) => item.id) } },
      data: { revokedAt: new Date() },
    });
  }
  let share = live[0] ?? null;

  if (!share) {
    const token = randomBytes(32).toString("base64url");
    share = await prisma.shareLink.create({
      data: {
        userId,
        folderId,
        tokenHash: hashSessionToken(token),
        tokenSeal: sealShareToken(token),
        expiresAt: null,
        followsPermits: true,
      },
      select: { id: true, tokenSeal: true },
    });
  }

  if (!share?.tokenSeal) return { ok: false as const, code: "failed" as const };
  let token: string;
  try {
    token = openShareToken(share.tokenSeal);
  } catch {
    return { ok: false as const, code: "failed" as const };
  }
  const permits = await folderOpenPermits(userId, folderId);
  const code = await shareCode(token);
  return { ok: true as const, id: share.id, url: code.url, svg: code.svg, count: permits.length };
}

export async function revokeFolderShare(userId: string, folderId: string) {
  const prisma = getPrisma();
  const folder = await prisma.folder.findFirst({ where: { id: folderId, userId }, select: { id: true } });
  if (!folder) return false;
  await prisma.shareLink.updateMany({
    where: { userId, folderId, revokedAt: null },
    data: { revokedAt: new Date() },
  });
  return true;
}

export async function openSharePdf(token: string) {
  if (token.length < 20 || token.length > 200) return null;
  const prisma = getPrisma();
  const share = await prisma.shareLink.findUnique({
    where: { tokenHash: hashSessionToken(token) },
    select: {
      id: true,
      userId: true,
      folderId: true,
      expiresAt: true,
      revokedAt: true,
      bundleKey: true,
      followsPermits: true,
      user: { select: { name: true } },
    },
  });
  if (!share || share.revokedAt) return null;

  if (share.folderId) {
    const documents = await folderOpenPermits(share.userId, share.folderId);
    if (documents.length === 0) return { id: share.id, empty: true as const };
    return { id: share.id, bytes: await bundleBytes(share.user.name, documents) };
  }

  if (share.followsPermits) {
    const documents = await resolveSharePermits(share.id);
    if (documents.length === 0) return null;
    return { id: share.id, bytes: await bundleBytes(share.user.name, documents) };
  }

  if (!share.bundleKey || !share.expiresAt || share.expiresAt <= new Date()) return null;
  return { id: share.id, bytes: await readObject(share.bundleKey) };
}
