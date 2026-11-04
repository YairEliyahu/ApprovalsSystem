import { randomBytes } from "crypto";
import QRCode from "qrcode";
import { appOrigin } from "@/lib/google";
import { buildBundle } from "@/lib/bundle-pdf";
import { getPrisma } from "@/lib/prisma";
import { hashSessionToken } from "@/lib/session";
import { deleteObject, readObject, writeObject } from "@/lib/storage";

const durations = new Set([15, 60, 1440]);

export function shareMinutes(value: unknown) {
  return typeof value === "number" && durations.has(value) ? value : null;
}

export function shareDocumentIds(value: unknown) {
  if (!Array.isArray(value) || value.length === 0 || value.length > 40) return null;
  const ids = value.filter((id): id is string => typeof id === "string" && id.length >= 8 && id.length <= 80);
  if (ids.length !== value.length) return null;
  return [...new Set(ids)];
}

export async function createBundleShare(userId: string, minutes: number, documentIds: string[]) {
  const prisma = getPrisma();
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { id: true, name: true } });
  if (!user) return { ok: false as const, code: "auth" as const };

  const documents = await prisma.document.findMany({
    where: { userId, archivedAt: null, id: { in: documentIds } },
    orderBy: [{ expiresAt: { sort: "asc", nulls: "last" } }, { title: "asc" }],
  });
  if (documents.length === 0) return { ok: false as const, code: "empty" as const };

  const sources = [];
  for (const document of documents) {
    const bytes = await readObject(document.normalizedKey);
    sources.push({
      title: document.title,
      expiresAt: document.expiresAt,
      mimeType: document.mimeType,
      bytes,
    });
  }

  const pdf = await buildBundle({ name: user.name, generatedAt: new Date(), documents: sources });
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + minutes * 60 * 1000);
  const share = await prisma.shareLink.create({
    data: {
      userId,
      tokenHash: hashSessionToken(token),
      expiresAt,
      items: {
        create: documents.map((document, index) => ({ documentId: document.id, sortOrder: index })),
      },
    },
  });

  const bundleKey = `shares/${share.id}/bundle.pdf`;
  try {
    await writeObject(bundleKey, pdf, "application/pdf");
    await prisma.shareLink.update({ where: { id: share.id }, data: { bundleKey } });
  } catch (error) {
    await prisma.shareLink.delete({ where: { id: share.id } }).catch(() => undefined);
    throw error;
  }

  const previous = await prisma.shareLink.findMany({
    where: { userId, revokedAt: null, id: { not: share.id } },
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
    expiresAt: expiresAt.toISOString(),
    count: documents.length,
  };
}

export async function revokeSharesForDocument(userId: string, documentId: string) {
  const prisma = getPrisma();
  const live = await prisma.shareLink.findMany({
    where: { userId, revokedAt: null, items: { some: { documentId } } },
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
    where: { userId, revokedAt: null },
    select: { id: true, bundleKey: true },
  });
  if (live.length === 0) return;
  await prisma.shareLink.updateMany({
    where: { id: { in: live.map((item) => item.id) } },
    data: { revokedAt: new Date() },
  });
  await Promise.all(live.map((item) => (item.bundleKey ? deleteObject(item.bundleKey).catch(() => undefined) : undefined)));
}

export async function liveBundleShare(token: string) {
  if (token.length < 20 || token.length > 200) return null;
  const share = await getPrisma().shareLink.findUnique({
    where: { tokenHash: hashSessionToken(token) },
    select: { id: true, expiresAt: true, revokedAt: true, bundleKey: true },
  });
  if (!share || share.revokedAt || share.expiresAt <= new Date() || !share.bundleKey) return null;
  return share;
}
