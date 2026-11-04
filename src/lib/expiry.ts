export type CalendarDay = { year: number; month: number; day: number };

export function israelToday(now = new Date()): CalendarDay {
  const iso = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jerusalem",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  const [year, month, day] = iso.split("-").map(Number);
  return { year, month, day };
}

function lastDayOfMonth(year: number, month: number) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

export function expiryYearStart(today: CalendarDay) {
  return today.month === 12 && today.day === lastDayOfMonth(today.year, 12) ? today.year + 1 : today.year;
}

export function earliestMonth(year: number, today: CalendarDay) {
  if (year !== today.year) return 1;
  return today.day >= lastDayOfMonth(today.year, today.month) ? today.month + 1 : today.month;
}

export function earliestDay(year: number, month: number, today: CalendarDay) {
  if (year === today.year && month === today.month) return today.day + 1;
  return 1;
}

export function isFutureExpiry(iso: string, now = new Date()) {
  const today = israelToday(now);
  const todayIso = `${today.year}-${String(today.month).padStart(2, "0")}-${String(today.day).padStart(2, "0")}`;
  return iso > todayIso;
}
