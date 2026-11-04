import { ShareBoard, type SharePermit } from "@/components/share-board";
import { documentStatus } from "@/lib/document-status";
import { getPrisma } from "@/lib/prisma";
import { currentUser } from "@/lib/session";

export default async function SharePage() {
  const user = await currentUser();
  const documents = user
    ? await getPrisma().document.findMany({
        where: { userId: user.id, archivedAt: null },
        orderBy: [{ expiresAt: { sort: "asc", nulls: "last" } }, { title: "asc" }],
        select: { id: true, title: true, expiresAt: true, reminderLeadDays: true },
      })
    : [];
  const leadDays = user?.defaultReminderLeadDays ?? 30;
  const permits: SharePermit[] = documents.map((document) => ({
    id: document.id,
    title: document.title,
    expiresAt: document.expiresAt ? document.expiresAt.toISOString().slice(0, 10) : null,
    status: documentStatus(document.expiresAt, document.reminderLeadDays ?? leadDays),
  }));
  const live = user
    ? await getPrisma().shareLink.findFirst({
        where: { userId: user.id, revokedAt: null, expiresAt: { gt: new Date() }, bundleKey: { not: null } },
        orderBy: { createdAt: "desc" },
        select: { id: true },
      })
    : null;

  return <ShareBoard permits={permits} liveId={live?.id ?? null} />;
}
