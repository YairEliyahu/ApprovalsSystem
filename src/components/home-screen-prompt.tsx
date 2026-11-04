"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { installGuide } from "@/i18n/install-guide";
import { cn } from "@/lib/utils";

const addedKey = "ys-home-added";
const shownKey = "ys-home-prompt-at";
const sixHours = 6 * 60 * 60 * 1000;

type Platform = "ios" | "android";
type InstallPrompt = Event & { prompt: () => Promise<void> };

function alreadyInstalled() {
  const nav = navigator as Navigator & { standalone?: boolean };
  return window.matchMedia("(display-mode: standalone)").matches || nav.standalone === true;
}

export function HomeScreenPrompt() {
  const { locale } = useLocale();
  const copy = installGuide[locale];
  const [open, setOpen] = useState(false);
  const [platform, setPlatform] = useState<Platform>("ios");
  const [canShare, setCanShare] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<InstallPrompt | null>(null);
  const steps = platform === "ios" ? copy.ios : copy.android;

  useEffect(() => {
    function onPrompt(event: Event) {
      event.preventDefault();
      setInstallPrompt(event as InstallPrompt);
    }
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  useEffect(() => {
    let show = false;
    try {
      if (alreadyInstalled()) {
        localStorage.setItem(addedKey, "1");
      } else if (localStorage.getItem(addedKey) !== "1") {
        const last = Number(localStorage.getItem(shownKey) || 0);
        show = !last || Date.now() - last >= sixHours;
      }
    } catch {
      show = false;
    }
    if (!show) return;
    const timer = window.setTimeout(() => {
      try {
        localStorage.setItem(shownKey, String(Date.now()));
      } catch {
        // בלי אחסון ההתראה תחזור בביקור הבא.
      }
      setPlatform(/Android/i.test(navigator.userAgent) ? "android" : "ios");
      setCanShare(typeof navigator.share === "function");
      setOpen(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  if (!open) return null;

  function markAdded() {
    try {
      localStorage.setItem(addedKey, "1");
    } catch {
      // בלי אחסון ההתראה תחזור בביקור הבא.
    }
    setOpen(false);
  }

  async function openShare() {
    if (!navigator.share) return;
    try {
      await navigator.share({ title: "ApproveFlow", url: window.location.href });
    } catch {
      // המשתמש סגר את חלון השיתוף.
    }
  }

  return (
    <div className="fixed inset-x-0 bottom-6 z-[80] flex justify-center px-4" data-a11y-widget="">
      <section
        role="status"
        aria-label={copy.title}
        className="max-h-[min(32rem,calc(100dvh-6rem))] w-full max-w-md overflow-y-auto rounded-3xl border border-white/80 bg-white px-5 py-5 shadow-2xl shadow-indigo-300/70"
      >
        <h2 className="text-center text-lg font-bold text-gray-900">{copy.title}</h2>
        <p className="mx-auto mt-1 max-w-sm text-center text-sm leading-6 text-gray-500">{copy.lead}</p>
        <div role="group" aria-label={copy.title} className="mt-4 grid grid-cols-2 gap-1 rounded-2xl bg-slate-100 p-1">
          <PlatformButton active={platform === "ios"} label={copy.iosTitle} onClick={() => setPlatform("ios")}>
            <AppleMark />
          </PlatformButton>
          <PlatformButton active={platform === "android"} label={copy.androidTitle} onClick={() => setPlatform("android")}>
            <AndroidMark />
          </PlatformButton>
        </div>
        <ol className="mt-4 grid gap-2">
          {steps.map((step, index) => (
            <li key={step} className="flex items-center gap-3 rounded-2xl bg-slate-50 px-3 py-2.5">
              <StepIcon platform={platform} index={index} />
              <span className="text-sm leading-5 text-gray-700">{step}</span>
            </li>
          ))}
        </ol>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {platform === "android" && installPrompt ? (
            <button
              type="button"
              onClick={() => installPrompt.prompt().catch(() => undefined)}
              className="rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-2 text-sm font-medium text-white"
            >
              {copy.button}
            </button>
          ) : null}
          {canShare ? (
            <button
              type="button"
              onClick={openShare}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white"
            >
              <ShareMark />
              {copy.share}
            </button>
          ) : null}
          <button
            type="button"
            onClick={markAdded}
            className="rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-2 text-sm font-medium text-white"
          >
            {copy.added}
          </button>
          <button type="button" onClick={() => setOpen(false)} className="rounded-xl px-4 py-2 text-sm font-medium text-gray-500">
            {copy.later}
          </button>
        </div>
      </section>
    </div>
  );
}

function PlatformButton({
  active,
  label,
  onClick,
  children,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl text-sm font-semibold transition",
        active ? "bg-white text-gray-900 shadow-sm" : "text-gray-500",
      )}
    >
      {children}
      {label}
    </button>
  );
}

function StepIcon({ platform, index }: { platform: Platform; index: number }) {
  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-indigo-600 shadow-sm">
      {platform === "ios" ? <IosStep index={index} /> : <AndroidStep index={index} />}
    </span>
  );
}

function IosStep({ index }: { index: number }) {
  if (index === 0) return <SafariMark />;
  if (index === 1) return <ShareMark />;
  if (index === 2) return <PlusSquare />;
  return <CheckMark />;
}

function AndroidStep({ index }: { index: number }) {
  if (index === 0) return <ChromeMark />;
  if (index === 1) return <DotsMark />;
  if (index === 2) return <InstallMark />;
  return <CheckMark />;
}

function AppleMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="currentColor">
      <path d="M16.4 12.6c0-2.2 1.8-3.3 1.9-3.4-1-1.5-2.6-1.7-3.2-1.7-1.3-.1-2.6.8-3.3.8s-1.7-.8-2.8-.7c-1.5.1-2.8.9-3.5 2.2-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7s1.6.7 2.8.7 1.9-1.1 2.6-2.1c.8-1.2 1.1-2.3 1.2-2.4-.1 0-2.2-.9-2.3-3.4Zm-2.2-6.2c.6-.7 1-1.7.9-2.7-1 .1-2.1.6-2.7 1.4-.6.7-1.1 1.7-.9 2.6 1 .1 2.1-.5 2.7-1.3Z" />
    </svg>
  );
}

function AndroidMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="currentColor">
      <path d="M7.2 8.2h9.6v7.2a1.6 1.6 0 0 1-1.6 1.6h-1v2.2a.8.8 0 0 1-1.6 0V17H11v2.2a.8.8 0 0 1-1.6 0V17H8.8a1.6 1.6 0 0 1-1.6-1.6V8.2Z" />
      <path d="M8.2 7.4a3.8 3.8 0 0 1 7.6 0H8.2Z" />
      <circle cx="9.4" cy="6.3" r=".55" fill="white" />
      <circle cx="14.6" cy="6.3" r=".55" fill="white" />
      <path d="M6.2 9.2H5.2A1.2 1.2 0 0 0 4 10.4v3.4a1.2 1.2 0 0 0 2.2.7V9.2ZM18.8 9.2h-1v5.3a1.2 1.2 0 0 0 2.2-.7v-3.4a1.2 1.2 0 0 0-1.2-1.2Z" />
    </svg>
  );
}

function SafariMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="8" />
      <path d="m14.8 9.2-1.3 4.3-4.3 1.3 1.3-4.3 4.3-1.3Z" strokeLinejoin="round" />
    </svg>
  );
}

function ShareMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 16V4" strokeLinecap="round" />
      <path d="m8 8 4-4 4 4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 13.5V18a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-4.5" strokeLinecap="round" />
    </svg>
  );
}

function PlusSquare() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="5" y="5" width="14" height="14" rx="3" />
      <path d="M12 9v6M9 12h6" strokeLinecap="round" />
    </svg>
  );
}

function ChromeMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
      <path d="m12 9 6.2 2.2M9.2 13.6 12 21M8.8 10.2 4.2 13" strokeLinecap="round" />
    </svg>
  );
}

function DotsMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="currentColor">
      <circle cx="12" cy="6" r="1.4" />
      <circle cx="12" cy="12" r="1.4" />
      <circle cx="12" cy="18" r="1.4" />
    </svg>
  );
}

function InstallMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 4v10" strokeLinecap="round" />
      <path d="m8 10 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 19h14" strokeLinecap="round" />
    </svg>
  );
}

function CheckMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="m6 12.5 4 4L18 8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
