import {
  DeleteObjectCommand,
  GetObjectCommand,
  HeadObjectCommand,
  PutBucketCorsCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export const maxUploadBytes = 20 * 1024 * 1024;

export function storageConfigured() {
  return Boolean(
    process.env.AWS_REGION &&
      process.env.AWS_ACCESS_KEY_ID &&
      process.env.AWS_SECRET_ACCESS_KEY &&
      process.env.S3_BUCKET,
  );
}

function bucket() {
  const name = process.env.S3_BUCKET;
  if (!name || !process.env.AWS_REGION) throw new Error("S3 is not configured");
  return name;
}

let client: S3Client | undefined;

function s3() {
  if (!client) {
    client = new S3Client({
      region: process.env.AWS_REGION,
      requestChecksumCalculation: "WHEN_REQUIRED",
      responseChecksumValidation: "WHEN_REQUIRED",
    });
  }
  return client;
}

export type DocumentArea = "documents" | "history";
export type DocumentFileKind = "original" | "normalized";

export function documentKey(userId: string, documentId: string, area: DocumentArea, kind: DocumentFileKind) {
  return `users/${userId}/${area}/${documentId}/${kind}`;
}

function uploadOrigins() {
  const app = (process.env.APP_URL || "http://localhost:3000").replace(/\/$/, "");
  return [...new Set([app, "http://localhost:3000", "https://approvalssystem.vercel.app"])];
}

let corsReady: Promise<void> | undefined;

export function ensureUploadCors() {
  if (!corsReady) {
    corsReady = s3()
      .send(
        new PutBucketCorsCommand({
          Bucket: bucket(),
          CORSConfiguration: {
            CORSRules: [
              {
                AllowedOrigins: uploadOrigins(),
                AllowedMethods: ["PUT", "GET", "HEAD"],
                AllowedHeaders: ["content-type", "content-length"],
                ExposeHeaders: ["ETag"],
                MaxAgeSeconds: 3600,
              },
            ],
          },
        }),
      )
      .then(() => undefined)
      .catch((error) => {
        corsReady = undefined;
        throw error;
      });
  }
  return corsReady;
}

export async function presignUpload(key: string, contentType: string) {
  return getSignedUrl(
    s3(),
    new PutObjectCommand({
      Bucket: bucket(),
      Key: key,
      ContentType: contentType,
    }),
    {
      expiresIn: 300,
      signableHeaders: new Set(["content-type"]),
    },
  );
}

export async function presignView(key: string, fileName: string) {
  const url = await getSignedUrl(
    s3(),
    new GetObjectCommand({
      Bucket: bucket(),
      Key: key,
      ResponseContentDisposition: `inline; filename*=UTF-8''${encodeURIComponent(fileName)}`,
    }),
    { expiresIn: 300 },
  );
  return url;
}

export async function objectSize(key: string) {
  try {
    const head = await s3().send(new HeadObjectCommand({ Bucket: bucket(), Key: key }));
    return head.ContentLength ?? 0;
  } catch (error) {
    if (errorName(error) === "NotFound" || errorName(error) === "NoSuchKey") return null;
    const status = errorStatus(error);
    // בלי s3:ListBucket, אובייקט שלא קיים מחזיר 403 ולא 404.
    if (status === 404 || status === 403) return null;
    throw error;
  }
}

export async function readObject(key: string, range?: string) {
  const result = await s3().send(new GetObjectCommand({ Bucket: bucket(), Key: key, Range: range }));
  const bytes = await result.Body?.transformToByteArray();
  if (!bytes) throw new Error("empty object");
  return Buffer.from(bytes);
}

export async function writeObject(key: string, body: Buffer, contentType: string) {
  await s3().send(
    new PutObjectCommand({
      Bucket: bucket(),
      Key: key,
      Body: body,
      ContentType: contentType,
    }),
  );
}

export async function copyObject(fromKey: string, toKey: string) {
  if (fromKey === toKey) return;
  const head = await s3().send(new HeadObjectCommand({ Bucket: bucket(), Key: fromKey }));
  const body = await readObject(fromKey);
  await writeObject(toKey, body, head.ContentType || "application/octet-stream");
}

export async function deleteObject(key: string) {
  await s3().send(new DeleteObjectCommand({ Bucket: bucket(), Key: key }));
}

function errorName(error: unknown) {
  return error && typeof error === "object" && "name" in error ? String(error.name) : "";
}

function errorStatus(error: unknown) {
  if (!error || typeof error !== "object" || !("$metadata" in error)) return 0;
  const metadata = error.$metadata;
  if (!metadata || typeof metadata !== "object" || !("httpStatusCode" in metadata)) return 0;
  return Number(metadata.httpStatusCode);
}
