"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "@/components/locale-provider";
import { dictionary } from "@/i18n/dictionary";
import type { DocumentStatus } from "@/lib/document-status";

export type SharePermit = {
  id: string;
  title: string;
  expiresAt: string | null;
  status: DocumentStatus;
};

const storageKey = "approvals-share";
const choices = ["permits", 15, 60, 1440] as const;
type ShareDuration = (typeof choices)[number];

type StoredShare = {
  id: string;
  url: string;
  svg: string;
  expiresAt: string | null;
  followsPermits: boolean;
  count: number;
};

function readStored() {
  try {
    const saved = localStorage.getItem(storageKey);
    const raw = saved ?? sessionStorage.getItem(storageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredShare;
    if (!parsed?.id || !parsed.url || !parsed.svg) return null;
    const followsPermits = parsed.followsPermits === true;
    if (!followsPermits && (!parsed.expiresAt || new Date(parsed.expiresAt).getTime() <= Date.now())) return null;
    const next = { ...parsed, followsPermits, expiresAt: followsPermits ? null : parsed.expiresAt };
    if (!saved) {
      localStorage.setItem(storageKey, JSON.stringify(next));
      sessionStorage.removeItem(storageKey);
    }
    return next;
  } catch {
    return null;
  }
}

function writeStored(next: StoredShare | null) {
  try {
    if (next) localStorage.setItem(storageKey, JSON.stringify(next));
    else localStorage.removeItem(storageKey);
    sessionStorage.removeItem(storageKey);
  } catch {
    return;
  }
}

export function ShareBoard({ permits, liveId }: { permits: SharePermit[]; liveId: string | null }) {
  const { locale } = useLocale();
  const copy = dictionary[locale];
  const router = useRouter();
  const [share, setShare] = useState<StoredShare | null>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [minutes, setMinutes] = useState<ShareDuration>("permits");
  const [selected, setSelected] = useState<string[]>(() => permits.map((permit) => permit.id));
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const apply = () => {
      const stored = readStored();
      setShare((current) => {
        if (current && current.id !== liveId) return current;
        return stored && stored.id === liveId ? stored : null;
      });
    };
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(apply);
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(apply, 0);
    return () => window.clearTimeout(id);
  }, [liveId]);

  useEffect(() => {
    const node = frame.current;
    if (!node || !share) return;
    node.innerHTML = share.svg.replace(/<\?xml[^>]*>/, "");
  }, [share]);

  useEffect(() => {
    if (!busy) return;
    function block(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", block);
    return () => window.removeEventListener("beforeunload", block);
  }, [busy]);

  function togglePermit(id: string) {
    setSelected((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  function toggleAll() {
    setSelected((current) => (current.length === permits.length ? [] : permits.map((permit) => permit.id)));
  }

  async function createShare() {
    if (selected.length === 0) {
      setError(copy.shareNoneSelected);
      return;
    }
    setBusy(true);
    setError("");
    setCopied(false);
    try {
      const response = await fetch("/api/shares", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(
          minutes === "permits" ? { followsPermits: true, documentIds: selected } : { minutes, documentIds: selected },
        ),
      });
      const body = await response.json().catch(() => null);
      if (!response.ok || !body?.id || !body?.url || !body?.svg) {
        setError(body?.code === "expired" ? copy.shareNoneCurrent : copy.shareFailed);
        return;
      }
      const next = {
        id: body.id,
        url: body.url,
        svg: body.svg,
        expiresAt: typeof body.expiresAt === "string" ? body.expiresAt : null,
        followsPermits: body.followsPermits === true,
        count: body.count,
      };
      writeStored(next);
      setShare(next);
      router.refresh();
    } catch {
      setError(copy.shareFailed);
    } finally {
      setBusy(false);
    }
  }

  async function revokeShare() {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/shares", { method: "DELETE" });
      if (!response.ok) {
        setError(copy.shareFailed);
        return;
      }
      writeStored(null);
      setShare(null);
      router.refresh();
    } catch {
      setError(copy.shareFailed);
    } finally {
      setBusy(false);
    }
  }

  async function copyLink() {
    if (!share) return;
    await navigator.clipboard.writeText(share.url);
    setCopied(true);
  }

  const labels: Record<ShareDuration, string> = {
    permits: copy.shareWhileValid,
    15: copy.shareMinutes15,
    60: copy.shareMinutes60,
    1440: copy.shareDay,
  };
  const until =
    share?.expiresAt && !share.followsPermits
      ? new Date(share.expiresAt).toLocaleString(locale, { dateStyle: "short", timeStyle: "short" })
      : "";
  const statusLabel = {
    valid: copy.statusValid,
    expiring: copy.statusExpiring,
    expired: copy.statusExpired,
    indefinite: copy.statusIndefinite,
  };
  const statusColor = {
    valid: "text-emerald-600",
    expiring: "text-amber-600",
    expired: "text-rose-600",
    indefinite: "text-slate-500",
  };

  return (
    <section aria-busy={busy} className="flex min-h-[calc(100dvh-9.5rem)] items-center justify-center">
      <div className="w-full max-w-md rounded-[2rem] border border-white/80 bg-white px-6 py-8 text-center shadow-2xl shadow-indigo-200/70 sm:px-8">
        {share && !busy ? (
          <div className="mx-auto w-fit rounded-3xl border border-indigo-100 bg-white p-4 shadow-inner">
            <div ref={frame} role="img" aria-label={copy.shareTitle} className="size-56 [&>svg]:h-full [&>svg]:w-full" />
          </div>
        ) : (
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg shadow-indigo-200">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-8" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z" />
            </svg>
          </div>
        )}

        <h1 className="mt-5 text-2xl font-bold text-gray-800">{copy.shareTitle}</h1>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">{permits.length === 0 ? copy.shareEmpty : copy.shareLead}</p>
        {permits.length > 0 ? (
          <p className="mt-2 text-sm font-medium text-indigo-700">
            {selected.length} {copy.shareCount}
          </p>
        ) : null}

        {permits.length > 0 ? (
          <fieldset disabled={busy} className="mt-6 min-w-0 text-start">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium text-gray-700">{copy.sharePick}</span>
              <button type="button" onClick={toggleAll} className="text-sm font-medium text-indigo-600">
                {selected.length === permits.length ? copy.shareClear : copy.shareSelectAll}
              </button>
            </div>
            <ul className="mt-2 max-h-52 space-y-1 overflow-y-auto">
              {permits.map((permit) => (
                <li key={permit.id}>
                  <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-2 hover:bg-indigo-50">
                    <input
                      type="checkbox"
                      checked={selected.includes(permit.id)}
                      onChange={() => togglePermit(permit.id)}
                      className="size-4 shrink-0 accent-indigo-600"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-gray-800">{permit.title}</span>
                      <span className="block text-xs text-gray-500">
                        {permit.expiresAt ? (
                          <>
                            {copy.expiresLabel}{" "}
                            {new Date(`${permit.expiresAt}T00:00:00Z`).toLocaleDateString(locale, { timeZone: "UTC" })}
                            <span className={statusColor[permit.status]}> · {statusLabel[permit.status]}</span>
                          </>
                        ) : (
                          <span className={statusColor.indefinite}>{copy.statusIndefinite}</span>
                        )}
                      </span>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-center text-sm font-medium text-gray-700">{copy.shareDuration}</p>
            <div className="mt-3 grid grid-cols-2 gap-1 rounded-2xl bg-indigo-50 p-1">
              {choices.map((choice) => (
                <button
                  key={choice}
                  type="button"
                  onClick={() => setMinutes(choice)}
                  className={
                    minutes === choice
                      ? "min-h-11 rounded-xl bg-white text-sm font-medium text-indigo-700 shadow-sm"
                      : "min-h-11 rounded-xl text-sm font-medium text-indigo-600"
                  }
                >
                  {labels[choice]}
                </button>
              ))}
            </div>
            {minutes === "permits" ? <p className="mt-3 text-center text-xs leading-5 text-gray-500">{copy.shareWhileHint}</p> : null}
          </fieldset>
        ) : null}

        {busy ? (
          <div className="mt-6" aria-live="polite">
            <p className="text-sm font-medium text-indigo-700">{copy.shareCreating}</p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-indigo-100">
              <div className="h-full w-1/2 animate-pulse rounded-full bg-gradient-to-r from-blue-500 to-indigo-600" />
            </div>
          </div>
        ) : null}

        {share && !busy ? (
          <div className="mt-6">
            <p className="text-sm text-gray-600">{share.followsPermits ? copy.shareWhileOpen : `${copy.shareUntil} ${until}`}</p>
            <div className="mt-5 flex flex-col gap-2">
              <button
                type="button"
                onClick={copyLink}
                className="min-h-11 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 px-4 text-sm font-medium text-white"
              >
                {copied ? copy.shareCopied : copy.shareCopy}
              </button>
              <button
                type="button"
                onClick={createShare}
                disabled={selected.length === 0}
                className="min-h-11 rounded-2xl border border-indigo-200 bg-white px-4 text-sm font-medium text-indigo-700 disabled:opacity-40"
              >
                {copy.shareReplace}
              </button>
              <button type="button" onClick={revokeShare} className="min-h-11 rounded-2xl px-4 text-sm text-gray-500">
                {copy.shareRevoke}
              </button>
            </div>
          </div>
        ) : null}

        {!share && !busy && permits.length > 0 ? (
          <div className="mt-6">
            {liveId ? <p className="mb-4 text-sm leading-6 text-gray-500">{copy.shareLiveWithoutCode}</p> : null}
            {selected.length === 0 ? <p className="mb-3 text-sm text-gray-500">{copy.shareNoneSelected}</p> : null}
            <button
              type="button"
              onClick={createShare}
              disabled={selected.length === 0}
              className="min-h-11 w-full rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 px-4 text-sm font-medium text-white disabled:opacity-40"
            >
              {liveId ? copy.shareReplace : copy.shareCreate}
            </button>
          </div>
        ) : null}

        {error ? <p className="mt-4 text-sm text-rose-600">{error}</p> : null}
      </div>
    </section>
  );
}
