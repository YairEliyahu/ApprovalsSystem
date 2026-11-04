import { getPrisma } from "@/lib/prisma";
import { reminderLeadDays } from "@/lib/reminder";
import { currentUser } from "@/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PATCH(request: Request) {
  const user = await currentUser();
  if (!user) return Response.json({ code: "auth" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const days = reminderLeadDays(body?.reminderLeadDays);
  if (!days) return Response.json({ code: "invalid" }, { status: 400 });

  await getPrisma().user.update({
    where: { id: user.id },
    data: { defaultReminderLeadDays: days },
  });

  return Response.json({ reminderLeadDays: days });
}
