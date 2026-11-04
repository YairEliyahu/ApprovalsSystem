import { sendMail } from "@/lib/mail";
import { getPrisma } from "@/lib/prisma";
import { reminderMessage } from "@/lib/reminder-mail";

function calendarDay(date: Date, timeZone: string) {
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
}

function addDays(isoDay: string, days: number) {
  const [year, month, day] = isoDay.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function daysBetween(from: string, to: string) {
  const start = Date.parse(`${from}T00:00:00Z`);
  const end = Date.parse(`${to}T00:00:00Z`);
  return Math.round((end - start) / 86_400_000);
}

export async function sendDueReminders(now = new Date()) {
  const today = calendarDay(now, "Asia/Jerusalem");
  const prisma = getPrisma();
  const documents = await prisma.document.findMany({
    where: { archivedAt: null },
    select: {
      id: true,
      title: true,
      expiresAt: true,
      user: { select: { email: true, defaultReminderLeadDays: true } },
      reminderLogs: { where: { channel: "EMAIL" }, select: { remindOn: true } },
    },
  });

  let sent = 0;
  for (const document of documents) {
    if (!document.expiresAt) continue;
    const expiry = document.expiresAt.toISOString().slice(0, 10);
    const lead = document.user.defaultReminderLeadDays;
    const opens = addDays(expiry, -lead);
    if (today < opens || today >= expiry) continue;
    if (document.reminderLogs.some((log) => log.remindOn.toISOString().slice(0, 10) === expiry)) continue;

    const remindOn = new Date(`${expiry}T00:00:00.000Z`);
    try {
      await prisma.reminderLog.create({
        data: { documentId: document.id, channel: "EMAIL", sentTo: document.user.email, remindOn },
      });
    } catch (error) {
      if (typeof error === "object" && error !== null && "code" in error && error.code === "P2002") continue;
      throw error;
    }

    const message = reminderMessage(document.title, expiry.split("-").reverse().join("."), daysBetween(today, expiry));
    const result = await sendMail({ to: document.user.email, ...message });
    if (!result.ok) {
      await prisma.reminderLog.deleteMany({ where: { documentId: document.id, channel: "EMAIL", remindOn } });
      continue;
    }
    sent += 1;
  }

  return { sent };
}
