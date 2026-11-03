export type PasswordChecks = {
  length: boolean;
  english: boolean;
  uppercase: boolean;
  number: boolean;
  special: boolean;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const namePartPattern = /^[\p{L}][\p{L}'-]{1,}$/u;

export function normalizeName(value: string) {
  return value.trim().replace(/\s+/g, " ");
}

export function profileNeedsDetails(user: { name: string; phone: string | null }) {
  return !user.phone || !isFullName(user.name);
}

export function isFullName(value: string) {
  const parts = normalizeName(value).split(" ");
  return parts.length >= 2 && parts.every((part) => namePartPattern.test(part));
}

export function normalizeEmail(value: string) {
  return value.trim().toLowerCase();
}

export function isEmail(value: string) {
  const email = normalizeEmail(value);
  return email.length <= 254 && emailPattern.test(email);
}

export function normalizePhone(value: string) {
  const compact = value.replace(/[\s()-]/g, "");
  if (/^05\d{8}$/.test(compact)) return `+972${compact.slice(1)}`;
  if (/^5\d{8}$/.test(compact)) return `+972${compact}`;
  if (/^\+9725\d{8}$/.test(compact)) return compact;
  if (/^9725\d{8}$/.test(compact)) return `+${compact}`;
  return null;
}

export function passwordChecks(value: string): PasswordChecks {
  const english = value.length > 0 && /^[\x21-\x7E]+$/.test(value);
  return {
    length: value.length >= 8,
    english,
    uppercase: /[A-Z]/.test(value),
    number: /\d/.test(value),
    special: english && /[^A-Za-z0-9]/.test(value),
  };
}

export function isPasswordValid(value: string) {
  return Object.values(passwordChecks(value)).every(Boolean);
}
