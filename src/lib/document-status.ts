export type DocumentStatus = "valid" | "expiring" | "expired";

export function documentStatus(expiresAt: Date, leadDays: number, now = new Date()): DocumentStatus {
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
