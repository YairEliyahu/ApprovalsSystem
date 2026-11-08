"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { SideFolder } from "@/components/ui/side-folder";
import { useLocale } from "@/components/locale-provider";
import { dictionary } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locale";
import type { DocumentStatus } from "@/lib/document-status";
import { earliestDay, earliestMonth, expiryYearStart, isFutureExpiry, israelToday } from "@/lib/expiry";
import { cn } from "@/lib/utils";

export type DocumentRow = {
  id: string;
  title: string;
  expiresAt: string | null;
  archivedAt: string | null;
  folderId: string | null;
  status: DocumentStatus;
};

export type FolderRow = {
  id: string;
  name: string;
  hasCode: boolean;
};

const photoAccept = "image/jpeg,image/png,image/heic,image/heif,.jpg,.jpeg,.png,.heic,.heif";
const pdfAccept = "application/pdf,.pdf";

const approvedTypes: Record<string, string> = {
  "image/jpeg": "jpeg",
  "image/jpg": "jpeg",
  "image/png": "png",
  "image/heic": "heic",
  "image/heif": "heic",
  "application/pdf": "pdf",
};

const approvedExtensions: Record<string, string> = {
  jpg: "jpeg",
  jpeg: "jpeg",
  png: "png",
  heic: "heic",
  heif: "heic",
  pdf: "pdf",
};

function approvedUpload(file: File) {
  const declared = approvedTypes[file.type.toLowerCase().split(";")[0].trim()];
  const extension = approvedExtensions[file.name.toLowerCase().split(".").pop() ?? ""];
  if (declared && extension && declared !== extension) return false;
  return Boolean(declared || extension);
}

const monthNames: Record<Locale, string[]> = {
  he: ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"],
  ar: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};

function daysInMonth(month: string, year: string) {
  const monthNumber = Number(month);
  const yearNumber = Number(year);
  if (!monthNumber || !yearNumber) return 31;
  return new Date(Date.UTC(yearNumber, monthNumber, 0)).getUTCDate();
}

function expiryIso(day: string, month: string, year: string) {
  if (!day || !month || year.length !== 4) return "";
  const iso = `${year}-${month}-${day.padStart(2, "0")}`;
  const [parsedYear, parsedMonth, parsedDay] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(parsedYear, parsedMonth - 1, parsedDay));
  if (date.getUTCFullYear() !== parsedYear || date.getUTCMonth() !== parsedMonth - 1 || date.getUTCDate() !== parsedDay) {
    return "";
  }
  if (!isFutureExpiry(iso)) return "";
  return iso;
}

export function DocumentsBoard({
  folders,
  active,
  history,
}: {
  folders: FolderRow[];
  active: DocumentRow[];
  history: DocumentRow[];
}) {
  const { locale } = useLocale();
  const today = israelToday();
  const firstExpiryYear = expiryYearStart(today);
  const expiryYears = Array.from({ length: today.year + 20 - firstExpiryYear + 1 }, (_, index) => String(firstExpiryYear + index));
  const copy = dictionary[locale];
  const router = useRouter();
  const [dialog, setDialog] = useState<null | "folder" | "rename" | "deleteFolder" | "upload" | "delete" | "archive" | "restore">(null);
  const [targetId, setTargetId] = useState<string | null>(null);
  const [replaces, setReplaces] = useState<DocumentRow | null>(null);
  const [title, setTitle] = useState("");
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [noExpiry, setNoExpiry] = useState(false);
  const [openFolder, setOpenFolder] = useState<string | null>(null);
  const [folderName, setFolderName] = useState("");
  const [folderChoice, setFolderChoice] = useState("");
  const [folderError, setFolderError] = useState("");
  const expiresAt = expiryIso(day, month, year);
  const [file, setFile] = useState<File | null>(null);
  const photoInput = useRef<HTMLInputElement>(null);
  const pdfInput = useRef<HTMLInputElement>(null);
  const [uploadedId, setUploadedId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const codeFrame = useRef<HTMLDivElement>(null);
  const [folderCode, setFolderCode] = useState<{ url: string; svg: string; count: number } | null>(null);
  const [codeCopied, setCodeCopied] = useState(false);
  const [knownCode, setKnownCode] = useState<Record<string, boolean>>({});
  const [menuId, setMenuId] = useState<string | null>(null);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const menuFrame = useRef<HTMLDivElement>(null);

  const shown =
    openFolder === "loose"
      ? active.filter((item) => !item.folderId)
      : active.filter((item) => item.folderId === openFolder);
  const currentFolder = folders.find((folder) => folder.id === openFolder) ?? null;
  const statusLabel = {
    valid: copy.statusValid,
    expiring: copy.statusExpiring,
    expired: copy.statusExpired,
    indefinite: copy.statusIndefinite,
  };

  function formatDate(value: string) {
    return new Date(`${value}T00:00:00Z`).toLocaleDateString(locale, { timeZone: "UTC" });
  }

  function dateLabel(document: DocumentRow) {
    if (!document.expiresAt) return copy.statusIndefinite;
    return `${copy.expiresLabel} ${formatDate(document.expiresAt)}`;
  }

  function openNew() {
    setReplaces(null);
    setTitle("");
    setDay("");
    setMonth("");
    setYear("");
    setNoExpiry(false);
    setFolderChoice(openFolder ?? "");
    setFile(null);
    setUploadedId(null);
    setError("");
    setDialog("upload");
  }

  function openRenew(document: DocumentRow) {
    setReplaces(document);
    setTitle(document.title);
    setDay("");
    setMonth("");
    setYear("");
    setNoExpiry(!document.expiresAt);
    setFolderChoice(document.folderId ?? "");
    setFile(null);
    setUploadedId(null);
    setError("");
    setDialog("upload");
  }

  function closeForm() {
    if (busy) return;
    setDialog(null);
  }

  async function createFolder(event: React.FormEvent) {
    event.preventDefault();
    if (folderName.trim().length < 2) {
      setFolderError(copy.folderInvalid);
      return;
    }
    setFolderError("");
    const response = await fetch("/api/folders", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: folderName }),
    });
    const body = await response.json().catch(() => null);
    if (!response.ok || !body?.id) {
      setFolderError(copy.folderInvalid);
      return;
    }
    setFolderName("");
    setDialog(null);
    router.refresh();
  }

  async function renameFolder(event: React.FormEvent) {
    event.preventDefault();
    if (!pickedId) return;
    if (folderName.trim().length < 2) {
      setFolderError(copy.folderInvalid);
      return;
    }
    setBusy(true);
    setFolderError("");
    const response = await fetch(`/api/folders/${pickedId}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: folderName }),
    });
    setBusy(false);
    if (!response.ok) {
      setFolderError(copy.folderRenameFailed);
      return;
    }
    setDialog(null);
    setToast(copy.folderRenamed);
    router.refresh();
  }

  async function confirmDeleteFolder() {
    if (!pickedId || busy) return;
    setBusy(true);
    setError("");
    const response = await fetch(`/api/folders/${pickedId}`, { method: "DELETE" });
    setBusy(false);
    if (!response.ok) {
      setError(response.status === 409 ? copy.folderNotEmpty : copy.folderDeleteFailed);
      return;
    }
    setDialog(null);
    setOpenFolder(null);
    setFolderCode(null);
    setPickedId(null);
    setToast(copy.folderDeleted);
    router.refresh();
  }

  function askRenameFolder(folder: FolderRow) {
    setMenuId(null);
    setPickedId(folder.id);
    setFolderName(folder.name);
    setFolderError("");
    setDialog("rename");
  }

  function askDeleteFolder(folder: FolderRow) {
    setMenuId(null);
    const occupied =
      active.some((item) => item.folderId === folder.id) || history.some((item) => item.folderId === folder.id);
    if (occupied) {
      setToast(copy.folderNotEmpty);
      return;
    }
    setPickedId(folder.id);
    setError("");
    setDialog("deleteFolder");
  }

  async function showFolderCode(folderId: string) {
    if (busy) return;
    setBusy(true);
    setError("");
    setCodeCopied(false);
    try {
      const response = await fetch(`/api/folders/${folderId}/share`, { method: "POST" });
      const body = await response.json().catch(() => null);
      if (!response.ok || typeof body?.url !== "string" || typeof body?.svg !== "string") {
        setError(copy.folderCodeFailed);
        return;
      }
      setOpenFolder(folderId);
      setFolderCode({ url: body.url, svg: body.svg, count: typeof body.count === "number" ? body.count : 0 });
      setKnownCode((current) => ({ ...current, [folderId]: true }));
      router.refresh();
    } catch {
      setError(copy.folderCodeFailed);
    } finally {
      setBusy(false);
    }
  }

  async function revokeFolderCode() {
    if (!currentFolder || busy) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`/api/folders/${currentFolder.id}/share`, { method: "DELETE" });
      if (!response.ok) {
        setError(copy.folderCodeFailed);
        return;
      }
      setFolderCode(null);
      setKnownCode((current) => ({ ...current, [currentFolder.id]: false }));
      setToast(copy.folderCodeRevoked);
      router.refresh();
    } catch {
      setError(copy.folderCodeFailed);
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (!menuId) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuId(null);
    }
    function onPointer(event: PointerEvent) {
      const node = menuFrame.current;
      if (node && event.target instanceof Node && node.contains(event.target)) return;
      setMenuId(null);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [menuId]);

  useEffect(() => {
    if (!dialog || busy) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setDialog(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dialog, busy]);

  useEffect(() => {
    const node = codeFrame.current;
    if (!node || !folderCode) return;
    node.innerHTML = folderCode.svg.replace(/<\?xml[^>]*>/, "");
  }, [folderCode]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!busy) return;
    function block(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", block);
    return () => window.removeEventListener("beforeunload", block);
  }, [busy]);

  function askDelete(id: string) {
    setTargetId(id);
    setError("");
    setDialog("delete");
  }

  function askArchive(id: string) {
    setTargetId(id);
    setError("");
    setDialog("archive");
  }

  function askRestore(id: string) {
    setTargetId(id);
    setError("");
    setDialog("restore");
  }

  async function confirmAction() {
    if (!targetId || (dialog !== "delete" && dialog !== "archive" && dialog !== "restore") || busy) return;
    setBusy(true);
    setError("");
    const path =
      dialog === "delete" ? `/api/documents/${targetId}` : dialog === "archive" ? `/api/documents/${targetId}/archive` : `/api/documents/${targetId}/restore`;
    const response = await fetch(path, { method: dialog === "delete" ? "DELETE" : "POST" });
    setBusy(false);
    if (!response.ok) {
      setError(dialog === "delete" ? copy.documentDeleteFailed : dialog === "archive" ? copy.documentArchiveFailed : copy.documentRestoreFailed);
      return;
    }
    const finished = dialog;
    setDialog(null);
    setTargetId(null);
    if (finished === "delete") setToast(copy.documentDeleted);
    if (finished === "restore") setToast(copy.documentRestored);
    router.refresh();
  }

  async function moveDocument(id: string, nextFolderId: string) {
    const response = await fetch(`/api/documents/${id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ folderId: nextFolderId || null }),
    });
    if (response.ok) router.refresh();
  }

  function chooseFile(event: React.ChangeEvent<HTMLInputElement>) {
    const next = event.target.files?.[0] ?? null;
    event.target.value = "";
    if (!next || !approvedUpload(next)) {
      setFile(null);
      setUploadedId(null);
      setError(copy.documentFileRejected);
      return;
    }
    setFile(next);
    setUploadedId(null);
    setError("");
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!title.trim() || (!noExpiry && !expiresAt) || (!file && !uploadedId)) {
      setError(copy.documentInvalid);
      return;
    }
    setBusy(true);
    setProgress(4);
    setError("");
    try {
      let documentId = uploadedId;
      if (!documentId) {
        if (!file) {
          setError(copy.documentInvalid);
          return;
        }
        const started = await fetch("/api/documents/upload", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            fileName: file.name,
            contentType: file.type,
            byteSize: file.size,
          }),
        });
        const startBody = await started.json().catch(() => null);
        if (!started.ok || !startBody?.documentId || !startBody?.uploadUrl) {
          setError(copy.documentUploadFailed);
          return;
        }
        await uploadFile(startBody.uploadUrl, startBody.contentType, file, (ratio) => {
          setProgress(Math.max(8, Math.round(ratio * 90)));
        });
        documentId = startBody.documentId as string;
        setUploadedId(documentId);
      }
      setProgress(94);

      const saved = await fetch("/api/documents", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          documentId,
          title,
          expiresAt: noExpiry ? null : expiresAt,
          fileName: file?.name ?? "permit",
          contentType: file?.type ?? "",
          replacesDocumentId: replaces?.id,
          folderId: folderChoice || null,
        }),
      });
      if (!saved.ok) {
        setError(copy.documentUploadFailed);
        return;
      }
      setProgress(100);
      setDialog(null);
      setFile(null);
      setUploadedId(null);
      router.refresh();
    } catch {
      setError(copy.documentUploadFailed);
    } finally {
      setBusy(false);
      setProgress(null);
    }
  }

  const looseCount = active.filter((item) => !item.folderId).length;
  const insideFolder = openFolder !== null;
  const folderHistory = openFolder === "loose" ? history.filter((item) => !item.folderId) : history.filter((item) => item.folderId === openFolder);

  return (
    <section>
      {toast ? (
        <p role="status" className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-gray-900 px-4 py-2 text-sm font-medium text-white shadow-lg">
          {toast}
        </p>
      ) : null}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-gray-800">{insideFolder ? (currentFolder?.name ?? copy.folderLoose) : copy.navDocuments}</h1>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              setFolderName("");
              setFolderError("");
              setDialog("folder");
            }}
            className="rounded-lg border border-indigo-200 bg-white px-4 py-2 text-sm font-medium text-indigo-700"
          >
            {copy.folderCreate}
          </button>
          <button
            type="button"
            onClick={openNew}
            className="rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-2 text-sm font-medium text-white"
          >
            {copy.documentsUpload}
          </button>
        </div>
      </div>

      {insideFolder ? (
        <div className="mt-6">
          <button
            type="button"
            onClick={() => {
              setOpenFolder(null);
              setFolderCode(null);
              setError("");
            }}
            className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-indigo-600"
          >
            <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4 rtl:rotate-180" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 4.5 6.5 10 12 15.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {copy.folderBack}
          </button>
          {currentFolder ? (
            <div className="mt-4 rounded-3xl bg-white px-4 py-4 shadow-sm">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => askRenameFolder(currentFolder)}
                  className="min-h-11 rounded-xl border border-indigo-200 bg-white px-4 text-sm font-medium text-indigo-700"
                >
                  {copy.folderRename}
                </button>
                {shown.length === 0 && folderHistory.length === 0 ? (
                  <button
                    type="button"
                    onClick={() => askDeleteFolder(currentFolder)}
                    className="min-h-11 rounded-xl px-4 text-sm font-medium text-rose-600"
                  >
                    {copy.folderDelete}
                  </button>
                ) : null}
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => showFolderCode(currentFolder.id)}
                  className="min-h-11 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-4 text-sm font-medium text-white disabled:opacity-40"
                >
                  {(knownCode[currentFolder.id] ?? currentFolder.hasCode) ? copy.folderCodeShow : copy.folderCodeCreate}
                </button>
              </div>
              <div className="mt-4">
                <h2 className="text-base font-semibold text-gray-800">{copy.folderCodeTitle}</h2>
                <p className="mt-1 text-sm leading-6 text-gray-500">{copy.folderCodeHint}</p>
              </div>
              {folderCode ? (
                <div className="mt-4">
                  <div className="mx-auto w-fit rounded-3xl border border-indigo-100 bg-white p-4">
                    <div ref={codeFrame} role="img" aria-label={copy.folderCodeTitle} className="size-56 [&>svg]:h-full [&>svg]:w-full" />
                  </div>
                  <p className="mt-3 text-sm text-gray-600">
                    {folderCode.count} {copy.folderCodeCount}
                  </p>
                  {folderCode.count === 0 ? <p className="mt-1 text-sm leading-6 text-gray-500">{copy.folderCodeEmptyNow}</p> : null}
                  <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                    <button
                      type="button"
                      onClick={async () => {
                        await navigator.clipboard.writeText(folderCode.url);
                        setCodeCopied(true);
                      }}
                      className="min-h-11 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-4 text-sm font-medium text-white"
                    >
                      {codeCopied ? copy.shareCopied : copy.shareCopy}
                    </button>
                    <button
                      type="button"
                      onClick={revokeFolderCode}
                      disabled={busy}
                      className="min-h-11 rounded-xl px-4 text-sm text-gray-500"
                    >
                      {copy.folderCodeRevoke}
                    </button>
                  </div>
                </div>
              ) : null}
              {error && dialog === null ? <p className="mt-3 text-sm text-rose-600">{error}</p> : null}
            </div>
          ) : null}
          {shown.length === 0 ? (
            <p className="mt-6 text-sm text-gray-500">{copy.folderEmpty}</p>
          ) : (
            <ul className="mt-4 grid min-w-0 gap-3">
              {shown.map((document) => (
                <DocumentCard
                  key={document.id}
                  document={document}
                  folders={folders}
                  dateLabel={dateLabel(document)}
                  statusLabel={statusLabel[document.status]}
                  viewLabel={copy.documentView}
                  archiveLabel={copy.documentArchive}
                  deleteLabel={copy.documentDelete}
                  renewLabel={copy.documentRenew}
                  moveLabel={copy.folderMove}
                  noneLabel={copy.folderNone}
                  onRenew={() => openRenew(document)}
                  onMove={(folderId) => moveDocument(document.id, folderId)}
                  onArchive={() => askArchive(document.id)}
                  onDelete={() => askDelete(document.id)}
                />
              ))}
            </ul>
          )}
          {folderHistory.length > 0 ? (
            <div className="mt-10">
              <h2 className="text-lg font-bold text-gray-800">{copy.documentsHistory}</h2>
              <p className="mt-1 text-sm text-gray-500">{copy.documentsHistoryEmpty}</p>
              <ul className="mt-3 grid min-w-0 gap-3">
                {folderHistory.map((document) => (
                  <DocumentCard
                    key={document.id}
                    document={document}
                    dateLabel={dateLabel(document)}
                    statusLabel={statusLabel[document.status]}
                    viewLabel={copy.documentView}
                    restoreLabel={copy.documentRestore}
                    deleteLabel={copy.documentDelete}
                    onRestore={() => askRestore(document.id)}
                    onDelete={() => askDelete(document.id)}
                  />
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ) : folders.length === 0 && looseCount === 0 ? (
        <p className="mt-10 text-sm text-gray-500">{copy.documentsEmpty}</p>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {folders.map((folder) => {
            const count = active.filter((item) => item.folderId === folder.id).length;
            const hasCode = knownCode[folder.id] ?? folder.hasCode;
            return (
              <div key={folder.id} className={cn("relative rounded-3xl p-3 text-start transition hover:bg-white/80", menuId === folder.id && "z-20")}>
                <button
                  type="button"
                  onClick={() => {
                    setMenuId(null);
                    setFolderCode(null);
                    setError("");
                    setOpenFolder(folder.id);
                  }}
                  className="w-full text-start"
                >
                  <SideFolder label={folder.name} />
                  <h2 className="mt-2 text-base font-semibold text-gray-800">{folder.name}</h2>
                  <p className="text-sm text-gray-500">
                    {count} {copy.folderPermits}
                  </p>
                </button>
                <div ref={menuId === folder.id ? menuFrame : undefined} className="absolute left-2 top-2 z-10">
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={menuId === folder.id}
                    aria-label={`${copy.folderMenu}, ${folder.name}`}
                    onClick={() => setMenuId((current) => (current === folder.id ? null : folder.id))}
                    className="inline-flex size-11 items-center justify-center rounded-full bg-white/95 text-gray-700 shadow-sm"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="currentColor">
                      <circle cx="12" cy="5" r="1.6" />
                      <circle cx="12" cy="12" r="1.6" />
                      <circle cx="12" cy="19" r="1.6" />
                    </svg>
                  </button>
                  {menuId === folder.id ? (
                    <div role="menu" className="absolute left-0 top-12 z-20 w-44 overflow-hidden rounded-2xl bg-white py-1 text-start shadow-xl shadow-indigo-200/80">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => askRenameFolder(folder)}
                        className="flex min-h-11 w-full items-center px-4 text-sm font-medium text-gray-800 hover:bg-indigo-50"
                      >
                        {copy.folderRename}
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => askDeleteFolder(folder)}
                        className="flex min-h-11 w-full items-center px-4 text-sm font-medium text-rose-600 hover:bg-rose-50"
                      >
                        {copy.folderDelete}
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        disabled={busy}
                        onClick={() => {
                          setMenuId(null);
                          void showFolderCode(folder.id);
                        }}
                        className="flex min-h-11 w-full items-center px-4 text-start text-sm font-medium text-indigo-700 hover:bg-indigo-50 disabled:opacity-40"
                      >
                        {hasCode ? copy.folderCodeShow : copy.folderCodeCreate}
                      </button>
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
          {looseCount > 0 ? (
            <button
              type="button"
              onClick={() => setOpenFolder("loose")}
              className="rounded-3xl p-3 text-start transition hover:bg-white/80"
            >
              <SideFolder label={copy.folderLoose} />
              <h2 className="mt-2 text-base font-semibold text-gray-800">{copy.folderLoose}</h2>
              <p className="text-sm text-gray-500">
                {looseCount} {copy.folderPermits}
              </p>
            </button>
          ) : null}
        </div>
      )}

      {dialog === "folder" || dialog === "rename" ? (
        <Dialog title={dialog === "rename" ? copy.folderRename : copy.folderCreate} locked={busy} onClose={closeForm}>
          <form onSubmit={dialog === "rename" ? renameFolder : createFolder}>
            <label className="mt-4 block text-sm font-medium text-gray-700">
              {copy.foldersTitle}
              <input
                value={folderName}
                onChange={(event) => setFolderName(event.target.value)}
                placeholder={copy.folderNamePlaceholder}
                maxLength={40}
                required
                autoFocus
                className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-gray-800 outline-none focus:border-indigo-400"
              />
            </label>
            {folderError ? <p className="mt-3 text-sm text-rose-600">{folderError}</p> : null}
            <div className="mt-5 flex gap-2">
              <button type="submit" disabled={busy} className="min-h-11 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 px-4 text-sm font-medium text-white disabled:opacity-40">
                {dialog === "rename" ? copy.folderRename : copy.folderCreate}
              </button>
              <button type="button" onClick={closeForm} className="rounded-lg px-4 py-2 text-sm text-gray-500">
                {copy.documentCancel}
              </button>
            </div>
          </form>
        </Dialog>
      ) : null}

      {dialog === "deleteFolder" ? (
        <Dialog title={copy.folderDeleteTitle} locked={busy} onClose={closeForm}>
          <p className="mt-3 text-sm leading-6 text-gray-600">{copy.folderDeleteConfirm}</p>
          {error ? <p className="mt-3 text-sm text-rose-600">{error}</p> : null}
          <div className="mt-5 flex gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={confirmDeleteFolder}
              className="min-h-11 rounded-lg bg-rose-600 px-4 text-sm font-medium text-white disabled:opacity-40"
            >
              {copy.documentDeleteYes}
            </button>
            <button type="button" onClick={closeForm} disabled={busy} className="min-h-11 rounded-lg px-4 text-sm text-gray-500">
              {copy.documentCancel}
            </button>
          </div>
        </Dialog>
      ) : null}

      {dialog === "delete" || dialog === "archive" || dialog === "restore" ? (
        <Dialog
          title={dialog === "delete" ? copy.documentDeleteTitle : dialog === "archive" ? copy.documentArchiveTitle : copy.documentRestoreTitle}
          locked={busy}
          onClose={closeForm}
        >
          <p className="mt-3 text-sm leading-6 text-gray-600">
            {dialog === "delete" ? copy.documentDeleteConfirm : dialog === "archive" ? copy.documentArchiveConfirm : copy.documentRestoreConfirm}
          </p>
          {error ? <p className="mt-3 text-sm text-rose-600">{error}</p> : null}
          <div className="mt-5 flex gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={confirmAction}
              className={cn(
                "min-h-11 rounded-lg px-4 text-sm font-medium text-white",
                dialog === "delete" ? "bg-rose-600" : "bg-gradient-to-r from-blue-500 to-indigo-600",
              )}
            >
              {dialog === "delete" ? copy.documentDeleteYes : dialog === "archive" ? copy.documentArchiveTitle : copy.documentRestore}
            </button>
            <button type="button" onClick={closeForm} disabled={busy} className="rounded-lg px-4 py-2 text-sm text-gray-500">
              {copy.documentCancel}
            </button>
          </div>
        </Dialog>
      ) : null}

      {dialog === "upload" ? (
        <Dialog title={replaces ? copy.documentsRenewTitle : copy.documentsFormTitle} locked={busy} onClose={closeForm}>
          <form onSubmit={onSubmit}>
          <fieldset disabled={busy} className="min-w-0">
          <label className="mt-4 block text-sm font-medium text-gray-700">
            {copy.documentTitleLabel}
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder={copy.documentTitlePlaceholder}
              maxLength={80}
              required
              className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-gray-800 outline-none focus:border-indigo-400"
            />
          </label>
          <label className="mt-4 flex items-center gap-2 text-sm font-medium text-gray-700">
            <input
              type="checkbox"
              checked={noExpiry}
              onChange={(event) => setNoExpiry(event.target.checked)}
              className="size-4 accent-indigo-600"
            />
            {copy.documentNoExpiry}
          </label>
          {noExpiry ? null : (
          <fieldset className="mt-4">
            <legend className="text-sm font-medium text-gray-700">{copy.documentExpiresLabel}</legend>
            <div dir="ltr" className="mt-2 grid grid-cols-3 gap-2">
              <DatePart label={copy.documentDay} value={day} onChange={setDay}>
                <option value="">—</option>
                {Array.from({ length: daysInMonth(month, year) }, (_, index) => index + 1)
                  .filter((value) => !year || !month || value >= earliestDay(Number(year), Number(month), today))
                  .map((value) => {
                    const label = String(value).padStart(2, "0");
                    return (
                      <option key={label} value={label}>
                        {label}
                      </option>
                    );
                  })}
              </DatePart>
              <DatePart
                label={copy.documentMonth}
                value={month}
                onChange={(next) => {
                  setMonth(next);
                  const yearNumber = Number(year);
                  const monthNumber = Number(next);
                  if (
                    !day ||
                    Number(day) > daysInMonth(next, year) ||
                    (yearNumber === today.year && monthNumber === today.month && Number(day) < earliestDay(yearNumber, monthNumber, today))
                  ) {
                    setDay("");
                  }
                }}
              >
                <option value="">—</option>
                {monthNames[locale].map((name, index) => {
                  const value = String(index + 1).padStart(2, "0");
                  if (year && index + 1 < earliestMonth(Number(year), today)) return null;
                  return (
                    <option key={value} value={value}>
                      {name}
                    </option>
                  );
                })}
              </DatePart>
              <DatePart
                label={copy.documentYear}
                value={year}
                onChange={(next) => {
                  setYear(next);
                  if (month && Number(month) < earliestMonth(Number(next), today)) {
                    setMonth("");
                    setDay("");
                    return;
                  }
                  const yearNumber = Number(next);
                  const monthNumber = Number(month);
                  if (
                    !day ||
                    Number(day) > daysInMonth(month, next) ||
                    (yearNumber === today.year && monthNumber === today.month && Number(day) < earliestDay(yearNumber, monthNumber, today))
                  ) {
                    setDay("");
                  }
                }}
              >
                <option value="">—</option>
                {expiryYears.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </DatePart>
            </div>
            <p className="mt-2 text-xs text-gray-500">{copy.documentExpiresFuture}</p>
          </fieldset>
          )}
          {folders.length > 0 ? (
            <label className="mt-4 block text-sm font-medium text-gray-700">
              {copy.folderMove}
              <select
                value={folderChoice}
                onChange={(event) => setFolderChoice(event.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-800 outline-none focus:border-indigo-400"
              >
                <option value="">{copy.folderNone}</option>
                {folders.map((folder) => (
                  <option key={folder.id} value={folder.id}>
                    {folder.name}
                  </option>
                ))}
              </select>
            </label>
          ) : null}
          <div className="mt-4">
            <span className="text-sm font-medium text-gray-700">{copy.documentFileLabel}</span>
            <div
              className={cn(
                "mt-1 flex flex-col items-center rounded-2xl border border-dashed px-4 py-6 text-center",
                file ? "border-indigo-300 bg-indigo-50" : "border-indigo-200 bg-gradient-to-b from-white to-indigo-50",
              )}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-8 text-indigo-400" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M14 3H7.5A2.5 2.5 0 0 0 5 5.5v13A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5V8.5L14 3Z" strokeLinejoin="round" />
                <path d="M14 3v5.5h5.5M8.5 13h7M8.5 16.5h5" strokeLinecap="round" />
              </svg>
              <span className="mt-2 max-w-full truncate text-sm font-medium text-indigo-700">{file ? file.name : copy.documentFileChoose}</span>
              <span className="mt-1 text-xs text-gray-400">{copy.documentFileHint}</span>
              <span className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => photoInput.current?.click()}
                  className="rounded-full bg-white px-4 py-1.5 text-sm font-medium text-indigo-700 shadow-sm ring-1 ring-indigo-200"
                >
                  {copy.documentFilePhoto}
                </button>
                <button
                  type="button"
                  onClick={() => pdfInput.current?.click()}
                  className="rounded-full bg-white px-4 py-1.5 text-sm font-medium text-indigo-700 shadow-sm ring-1 ring-indigo-200"
                >
                  {copy.documentFilePdf}
                </button>
              </span>
              <input ref={photoInput} type="file" accept={photoAccept} onChange={chooseFile} className="sr-only" />
              <input ref={pdfInput} type="file" accept={pdfAccept} onChange={chooseFile} className="sr-only" />
            </div>
          </div>
          {error ? <p className="mt-3 text-sm text-rose-600">{error}</p> : null}
          </fieldset>
          {progress !== null ? (
            <div className="mt-5" aria-live="polite">
              <div className="flex items-center justify-between text-sm font-medium text-indigo-700">
                <span>{copy.documentUploading}</span>
                <span>{progress}%</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-indigo-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          ) : (
            <div className="mt-5 flex gap-2">
              <button
                type="submit"
                className="rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-2 text-sm font-medium text-white"
              >
                {copy.documentSave}
              </button>
              <button type="button" onClick={closeForm} className="rounded-lg px-4 py-2 text-sm text-gray-500">
                {copy.documentCancel}
              </button>
            </div>
          )}
          </form>
        </Dialog>
      ) : null}
    </section>
  );
}

function uploadFile(url: string, contentType: string, body: File, onProgress: (ratio: number) => void) {
  return new Promise<void>((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open("PUT", url);
    request.setRequestHeader("content-type", contentType);
    request.upload.onprogress = (event) => {
      if (event.lengthComputable && event.total > 0) onProgress(event.loaded / event.total);
    };
    request.onload = () => {
      if (request.status >= 200 && request.status < 300) resolve();
      else reject(new Error("upload"));
    };
    request.onerror = () => reject(new Error("upload"));
    request.send(body);
  });
}

function Dialog({
  title,
  locked,
  onClose,
  children,
}: {
  title: string;
  locked: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
      onClick={() => {
        if (!locked) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 className="text-lg font-bold text-gray-800">{title}</h2>
        {children}
      </div>
    </div>
  );
}

function DatePart({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-center text-[11px] font-semibold tracking-[0.14em] text-indigo-400">{label}</span>
      <span className="relative block">
        <select
          aria-label={label}
          value={value}
          required
          onChange={(event) => onChange(event.target.value)}
          className="w-full appearance-none rounded-2xl border border-indigo-100 bg-gradient-to-b from-white to-indigo-50 py-2.5 pe-7 ps-2 text-center text-sm font-medium text-slate-800 shadow-[0_12px_28px_-18px_rgba(79,70,229,0.95)] outline-none transition focus:border-indigo-400 focus:shadow-[0_0_0_4px_rgba(129,140,248,0.18)]"
        >
          {children}
        </select>
        <svg
          viewBox="0 0 20 20"
          aria-hidden="true"
          className="pointer-events-none absolute end-2 top-1/2 size-4 -translate-y-1/2 text-indigo-400"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M5 7.5 10 12.5 15 7.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </label>
  );
}

function DocumentCard({
  document,
  folders = [],
  dateLabel,
  statusLabel,
  viewLabel,
  archiveLabel,
  restoreLabel,
  deleteLabel,
  renewLabel,
  moveLabel,
  noneLabel,
  onRenew,
  onMove,
  onArchive,
  onRestore,
  onDelete,
}: {
  document: DocumentRow;
  folders?: FolderRow[];
  dateLabel: string;
  statusLabel: string;
  viewLabel: string;
  archiveLabel?: string;
  restoreLabel?: string;
  deleteLabel?: string;
  renewLabel?: string;
  moveLabel?: string;
  noneLabel?: string;
  onRenew?: () => void;
  onMove?: (folderId: string) => void;
  onArchive?: () => void;
  onRestore?: () => void;
  onDelete?: () => void;
}) {
  return (
    <li className="flex min-w-0 flex-col items-stretch gap-3 rounded-2xl bg-white px-4 py-4 shadow-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="font-semibold text-gray-800">{document.title}</p>
        <p className="mt-1 text-sm text-gray-500">{dateLabel}</p>
      </div>
      <div className="flex min-w-0 flex-wrap items-center gap-2">
        <span
          className={cn(
            "rounded-full px-3 py-1 text-xs font-semibold",
            document.status === "valid" && "bg-emerald-50 text-emerald-700",
            document.status === "expiring" && "bg-amber-50 text-amber-700",
            document.status === "expired" && "bg-rose-50 text-rose-700",
            document.status === "indefinite" && "bg-slate-100 text-slate-600",
          )}
        >
          {statusLabel}
        </span>
        <a
          href={`/api/documents/${document.id}/file`}
          target="_blank"
          rel="noreferrer"
          className="rounded-lg px-3 py-1 text-sm font-medium text-indigo-600"
        >
          {viewLabel}
        </a>
        {onMove && moveLabel && noneLabel ? (
          <select
            aria-label={moveLabel}
            value={document.folderId ?? ""}
            onChange={(event) => onMove(event.target.value)}
            className="max-w-full rounded-lg border border-gray-200 bg-white px-2 py-1 text-sm text-gray-700"
          >
            <option value="">{noneLabel}</option>
            {folders.map((folder) => (
              <option key={folder.id} value={folder.id}>
                {folder.name}
              </option>
            ))}
          </select>
        ) : null}
        {onRenew && renewLabel ? (
          <button type="button" onClick={onRenew} className="rounded-lg px-3 py-1 text-sm font-medium text-gray-600">
            {renewLabel}
          </button>
        ) : null}
        {onDelete && deleteLabel ? (
          <button
            type="button"
            onClick={onDelete}
            aria-label={deleteLabel}
            className="inline-flex size-8 items-center justify-center rounded-lg text-rose-600 hover:bg-rose-50"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 7h16" strokeLinecap="round" />
              <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" strokeLinejoin="round" />
              <path d="M7 7l.8 12.2A1.5 1.5 0 0 0 9.3 20.5h5.4a1.5 1.5 0 0 0 1.5-1.3L17 7" strokeLinejoin="round" />
              <path d="M10 11v6M14 11v6" strokeLinecap="round" />
            </svg>
          </button>
        ) : null}
        {onRestore && restoreLabel ? (
          <button type="button" onClick={onRestore} className="min-h-11 rounded-lg px-3 text-sm font-medium text-indigo-700">
            {restoreLabel}
          </button>
        ) : null}
        {onArchive && archiveLabel ? (
          <button type="button" onClick={onArchive} className="min-h-11 rounded-lg px-3 text-sm font-medium text-gray-600">
            {archiveLabel}
          </button>
        ) : null}
      </div>
    </li>
  );
}
