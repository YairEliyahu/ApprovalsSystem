export type DocumentStatus = "valid" | "expiring" | "expired" | "indefinite";

export function documentStatus(expiresAt: Date | null, leadDays: number, now = new Date()): DocumentStatus {
  if (!expiresAt) return "indefinite";
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  const expiry = new Date(expiresAt);
  expiry.setHours(0, 0, 0, 0);
  if (expiry < today) return "expired";
  const limit = new Date(today);
  limit.setDate(limit.getDate() + leadDays);
  if (expiry <= limit) return "expiring";
  return "valid";
}
