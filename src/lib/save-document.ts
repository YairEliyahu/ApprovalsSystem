import { randomUUID } from "crypto";
import {
  isDocumentTitle,
  mimeForKind,
  normalizedFile,
  normalizeTitle,
  sniffKind,
  type UploadKind,
} from "@/lib/document-file";
import { getPrisma } from "@/lib/prisma";
import {
  copyObject,
  deleteObject,
  documentKey,
  maxUploadBytes,
  objectSize,
  readObject,
  writeObject,
} from "@/lib/storage";

const idPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isDocumentId(value: string) {
  return idPattern.test(value);
}

export async function beginDocumentUpload(_userId: string, kind: UploadKind, byteSize: number) {
  if (!Number.isInteger(byteSize) || byteSize < 1 || byteSize > maxUploadBytes) {
    return { ok: false as const, code: "size" as const };
  }
  const documentId = randomUUID();
  return { ok: true as const, documentId, contentType: mimeForKind(kind) };
}

export async function finishDocumentUpload(input: {
  userId: string;
  documentId: string;
  title: string;
  expiresAt: Date | null;
  kind: UploadKind;
  replacesDocumentId?: string;
  folderId?: string | null;
}) {
  if (!isDocumentId(input.documentId)) return { ok: false as const, code: "invalid" as const };
  if (!isDocumentTitle(input.title)) return { ok: false as const, code: "title" as const };
  if (input.replacesDocumentId && !isDocumentId(input.replacesDocumentId)) {
    return { ok: false as const, code: "invalid" as const };
  }
  if (input.replacesDocumentId === input.documentId) return { ok: false as const, code: "invalid" as const };

  const folder = input.folderId
    ? await getPrisma().folder.findFirst({ where: { id: input.folderId, userId: input.userId }, select: { id: true } })
    : null;
  if (input.folderId && !folder) return { ok: false as const, code: "missing" as const };

  const originalKey = documentKey(input.userId, input.documentId, "documents", "original");
  const normalizedKey = documentKey(input.userId, input.documentId, "documents", "normalized");
  const size = await objectSize(originalKey);
  if (size === null || size < 1 || size > maxUploadBytes) return { ok: false as const, code: "missing" as const };

  const existing = await getPrisma().document.findUnique({ where: { id: input.documentId } });
  if (existing) return { ok: false as const, code: "exists" as const };

  const previous = input.replacesDocumentId
    ? await getPrisma().document.findFirst({
        where: { id: input.replacesDocumentId, userId: input.userId, archivedAt: null },
      })
    : null;
  if (input.replacesDocumentId && !previous) return { ok: false as const, code: "missing" as const };

  const original = await readObject(originalKey);
  const sniffed = sniffKind(original);
  if (!sniffed || sniffed !== input.kind) return { ok: false as const, code: "type" as const };

  let normalized: { body: Buffer; mimeType: string; pageCount: number };
  try {
    normalized = await normalizedFile(original, sniffed);
  } catch {
    return { ok: false as const, code: "type" as const };
  }

  await writeObject(normalizedKey, normalized.body, normalized.mimeType);

  const historyOriginal = previous ? documentKey(input.userId, previous.id, "history", "original") : null;
  const historyNormalized = previous ? documentKey(input.userId, previous.id, "history", "normalized") : null;
  const copied: string[] = [];

  try {
    if (previous && historyOriginal && historyNormalized) {
      await copyObject(previous.originalKey, historyOriginal);
      copied.push(historyOriginal);
      if (previous.normalizedKey !== previous.originalKey) {
        await copyObject(previous.normalizedKey, historyNormalized);
        copied.push(historyNormalized);
      }
    }

    const document = await getPrisma().$transaction(async (tx) => {
      const created = await tx.document.create({
        data: {
          id: input.documentId,
          userId: input.userId,
          title: normalizeTitle(input.title),
          expiresAt: input.expiresAt,
          originalKey,
          normalizedKey,
          mimeType: normalized.mimeType,
          pageCount: normalized.pageCount,
          folderId: folder?.id ?? null,
        },
      });

      if (previous && historyOriginal && historyNormalized) {
        const archived = await tx.document.updateMany({
          where: { id: previous.id, userId: input.userId, archivedAt: null },
          data: {
            archivedAt: new Date(),
            replacedById: created.id,
            originalKey: historyOriginal,
            normalizedKey: previous.normalizedKey === previous.originalKey ? historyOriginal : historyNormalized,
          },
        });
        if (archived.count !== 1) throw new Error("archive failed");
      }

      return created;
    });

    if (previous) {
      await deleteObject(previous.originalKey).catch(() => undefined);
      if (previous.normalizedKey !== previous.originalKey) {
        await deleteObject(previous.normalizedKey).catch(() => undefined);
      }
    }

    return { ok: true as const, document };
  } catch (error) {
    await deleteObject(normalizedKey).catch(() => undefined);
    const previousStillCurrent = previous
      ? await getPrisma().document.findFirst({ where: { id: previous.id, userId: input.userId, archivedAt: null } })
      : null;
    if (previousStillCurrent) {
      await Promise.all(copied.map((key) => deleteObject(key).catch(() => undefined)));
    }
    if (error instanceof Error && error.message === "archive failed") {
      return { ok: false as const, code: "missing" as const };
    }
    throw error;
  }
}
