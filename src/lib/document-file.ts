import convert from "heic-convert";
import { PDFDocument } from "pdf-lib";
import { isFutureExpiry } from "@/lib/expiry";

export type UploadKind = "jpeg" | "png" | "pdf" | "heic";

const contentTypes: Record<string, UploadKind> = {
  "image/jpeg": "jpeg",
  "image/jpg": "jpeg",
  "image/png": "png",
  "application/pdf": "pdf",
  "image/heic": "heic",
  "image/heif": "heic",
};

const extensions: Record<string, UploadKind> = {
  jpg: "jpeg",
  jpeg: "jpeg",
  png: "png",
  pdf: "pdf",
  heic: "heic",
  heif: "heic",
};

export function resolveUploadKind(contentType: string, fileName: string): UploadKind | null {
  const declared = contentTypes[contentType.toLowerCase().split(";")[0].trim()];
  const extension = extensions[fileName.toLowerCase().split(".").pop() ?? ""];
  if (declared && extension && declared !== extension) return null;
  return declared ?? extension ?? null;
}

export function mimeForKind(kind: UploadKind) {
  if (kind === "jpeg") return "image/jpeg";
  if (kind === "png") return "image/png";
  if (kind === "pdf") return "application/pdf";
  return "image/heic";
}

export function sniffKind(bytes: Buffer): UploadKind | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "jpeg";
  if (bytes.length >= 8 && bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
    return "png";
  }
  if (bytes.length >= 5 && bytes.subarray(0, 5).toString("ascii") === "%PDF-") return "pdf";
  if (bytes.length >= 12 && bytes.subarray(4, 8).toString("ascii") === "ftyp") {
    const brand = bytes.subarray(8, 12).toString("ascii");
    if (["heic", "heix", "heif", "mif1", "msf1", "hevc"].includes(brand)) return "heic";
  }
  return null;
}

export async function normalizedFile(bytes: Buffer, kind: UploadKind) {
  if (kind === "heic") {
    const jpeg = await convert({ buffer: bytes, format: "JPEG", quality: 0.82 });
    return { body: Buffer.from(jpeg), mimeType: "image/jpeg", pageCount: 1 };
  }
  if (kind === "pdf") {
    const pdf = await PDFDocument.load(bytes, { ignoreEncryption: true });
    return { body: bytes, mimeType: "application/pdf", pageCount: Math.max(1, pdf.getPageCount()) };
  }
  return { body: bytes, mimeType: mimeForKind(kind), pageCount: 1 };
}

const titleLimit = 80;

export function normalizeTitle(value: string) {
  return value.trim().replace(/\s+/g, " ");
}

export function isDocumentTitle(value: string) {
  const title = normalizeTitle(value);
  return title.length >= 2 && title.length <= titleLimit;
}

export function parseExpiry(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split("-").map(Number);
  if (year < 2000 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) return null;
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
  if (!isFutureExpiry(value)) return null;
  return date;
}
