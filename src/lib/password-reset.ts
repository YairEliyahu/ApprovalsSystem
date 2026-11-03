import { createHmac, randomInt, timingSafeEqual } from "crypto";
import bcrypt from "bcryptjs";
import { isEmail, normalizeEmail } from "@/lib/account";
import { parseLocale, type Locale } from "@/i18n/locale";
import { getPrisma } from "@/lib/prisma";
import { sendMail } from "@/lib/mail";
import { passwordResetMessage } from "@/lib/password-reset-mail";

const codeTtlMs = 10 * 60 * 1000;
const resendCooldownMs = 60 * 1000;
const maxSendsPerHour = 5;
const maxAttempts = 5;

function resetSecret() {
  return process.env.SESSION_SECRET || "approvals-dev";
}

export function hashResetCode(userId: string, code: string) {
  return createHmac("sha256", resetSecret()).update(`${userId}:${code}`).digest("hex");
}

function codesMatch(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

export function normalizeResetCode(value: string) {
  const code = value.replace(/\s/g, "");
  return /^\d{6}$/.test(code) ? code : null;
}

export function normalizeResetLocale(value: unknown): Locale {
  return parseLocale(typeof value === "string" ? value : undefined);
}

type ActiveReset = {
  id: string;
  userId: string;
  codeHash: string;
  attempts: number;
};

async function activeReset(email: string): Promise<ActiveReset | null> {
  if (!isEmail(email)) return null;
  const user = await getPrisma().user.findUnique({
    where: { email },
    select: { id: true },
  });
  if (!user) return null;

  const reset = await getPrisma().passwordReset.findFirst({
    where: {
      userId: user.id,
      usedAt: null,
      expiresAt: { gt: new Date() },
    },
    orderBy: { createdAt: "desc" },
    select: { id: true, userId: true, codeHash: true, attempts: true },
  });
  if (!reset || reset.attempts >= maxAttempts) return null;
  return reset;
}

async function rejectAttempt(reset: ActiveReset) {
  const attempts = reset.attempts + 1;
  await getPrisma().passwordReset.update({
    where: { id: reset.id },
    data: {
      attempts,
      usedAt: attempts >= maxAttempts ? new Date() : null,
    },
  });
}

export async function requestPasswordReset(email: string, locale: Locale) {
  const user = await getPrisma().user.findUnique({
    where: { email },
    select: { id: true },
  });
  if (!user) return { ok: false as const, code: "missing" as const };

  const hourAgo = new Date(Date.now() - 60 * 60 * 1000);
  const recent = await getPrisma().passwordReset.findMany({
    where: { userId: user.id, createdAt: { gte: hourAgo } },
    orderBy: { createdAt: "desc" },
    select: { createdAt: true },
  });
  const latest = recent[0];
  if (recent.length >= maxSendsPerHour || (latest && Date.now() - latest.createdAt.getTime() < resendCooldownMs)) {
    return { ok: true as const };
  }

  const code = randomInt(0, 1_000_000).toString().padStart(6, "0");
  const created = await getPrisma().$transaction(async (tx) => {
    await tx.passwordReset.updateMany({
      where: { userId: user.id, usedAt: null },
      data: { usedAt: new Date() },
    });
    return tx.passwordReset.create({
      data: {
        userId: user.id,
        codeHash: hashResetCode(user.id, code),
        expiresAt: new Date(Date.now() + codeTtlMs),
      },
      select: { id: true },
    });
  });

  const sent = await sendMail({
    to: email,
    ...passwordResetMessage(locale, code),
  });
  if (!sent.ok) {
    await getPrisma().passwordReset.update({
      where: { id: created.id },
      data: { usedAt: new Date() },
    });
    return { ok: false as const, code: "mail" as const };
  }

  return { ok: true as const };
}

export async function verifyResetCode(email: string, code: string) {
  const reset = await activeReset(email);
  if (!reset || !codesMatch(reset.codeHash, hashResetCode(reset.userId, code))) {
    if (reset) await rejectAttempt(reset);
    return false;
  }
  return true;
}

export async function completePasswordReset(email: string, code: string, password: string) {
  const normalized = normalizeEmail(email);
  const reset = await activeReset(normalized);
  if (!reset || !codesMatch(reset.codeHash, hashResetCode(reset.userId, code))) {
    if (reset) await rejectAttempt(reset);
    return false;
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const consumed = await getPrisma().$transaction(async (tx) => {
    const updated = await tx.passwordReset.updateMany({
      where: { id: reset.id, usedAt: null, expiresAt: { gt: new Date() } },
      data: { usedAt: new Date() },
    });
    if (updated.count !== 1) return false;
    await tx.user.update({
      where: { id: reset.userId },
      data: { passwordHash },
    });
    await tx.session.updateMany({
      where: { userId: reset.userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
    return true;
  });

  return consumed;
}
