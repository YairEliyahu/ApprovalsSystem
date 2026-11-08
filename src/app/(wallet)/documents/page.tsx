import { DocumentsBoard, type DocumentRow, type FolderRow } from "@/components/documents-board";
import { documentStatus } from "@/lib/document-status";
import { getPrisma } from "@/lib/prisma";
import { currentUser } from "@/lib/session";

export default async function DocumentsPage() {
  const user = await currentUser();
  const documents = user
    ? await getPrisma().document.findMany({
        where: { userId: user.id },
        orderBy: [{ archivedAt: "desc" }, { expiresAt: { sort: "asc", nulls: "last" } }],
      })
    : [];
  const folderRows = user
    ? await getPrisma().folder.findMany({
        where: { userId: user.id },
        orderBy: { name: "asc" },
        select: {
          id: true,
          name: true,
          shareLinks: { where: { revokedAt: null }, select: { id: true }, take: 1 },
        },
      })
    : [];
  const folders: FolderRow[] = folderRows.map((folder) => ({
    id: folder.id,
    name: folder.name,
    hasCode: folder.shareLinks.length > 0,
  }));
  const leadDays = user?.defaultReminderLeadDays ?? 30;
  const rows: DocumentRow[] = documents.map((document) => ({
    id: document.id,
    title: document.title,
    expiresAt: document.expiresAt ? document.expiresAt.toISOString().slice(0, 10) : null,
    archivedAt: document.archivedAt ? document.archivedAt.toISOString() : null,
    folderId: document.folderId,
    status: documentStatus(document.expiresAt, document.reminderLeadDays ?? leadDays),
  }));

  return (
    <DocumentsBoard
      folders={folders}
      active={rows.filter((row) => !row.archivedAt)}
      history={rows.filter((row) => row.archivedAt)}
    />
  );
}
