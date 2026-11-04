import { sendDueReminders } from "@/lib/send-reminders";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ code: "auth" }, { status: 401 });
  }

  const result = await sendDueReminders();
  return Response.json(result);
}
