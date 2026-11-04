"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type TextSize = 0 | 1 | 2;

type A11yPrefs = {
  text: TextSize;
  contrast: boolean;
  links: boolean;
};

const storageKey = "ys-a11y";
const hiddenKey = "ys-a11y-widget";
const defaultPrefs: A11yPrefs = { text: 0, contrast: false, links: false };

function readPrefs(): A11yPrefs {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return defaultPrefs;
    const parsed = JSON.parse(raw) as Partial<A11yPrefs>;
    const text = parsed.text === 1 || parsed.text === 2 ? parsed.text : 0;
    return { text, contrast: Boolean(parsed.contrast), links: Boolean(parsed.links) };
  } catch {
    return defaultPrefs;
  }
}

function applyPrefs(prefs: A11yPrefs) {
  const root = document.documentElement;
  root.classList.remove("a11y-text-1", "a11y-text-2", "a11y-contrast", "a11y-links");
  if (prefs.text === 1) root.classList.add("a11y-text-1");
  if (prefs.text === 2) root.classList.add("a11y-text-2");
  if (prefs.contrast) root.classList.add("a11y-contrast");
  if (prefs.links) root.classList.add("a11y-links");
}

export function AccessibilityWidget() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<A11yPrefs>(defaultPrefs);

  useLayoutEffect(() => {
    const next = readPrefs();
    applyPrefs(next);
    let storedHidden = false;
    try {
      storedHidden = localStorage.getItem(hiddenKey) === "0";
    } catch {
      storedHidden = false;
    }
    // אחרי ההידרציה: האחסון המקומי לא קיים בשרת, אז מציגים את הכפתור רק עכשיו.
    /* eslint-disable react-hooks/set-state-in-effect */
    setPrefs(next);
    setHidden(storedHidden);
    setReady(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    function onPointer(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  function save(next: A11yPrefs) {
    setPrefs(next);
    applyPrefs(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // ההעדפה נשארת לטאב הזה אם האחסון חסום.
    }
  }

  if (!ready) return null;

  if (hidden) {
    return (
      <div data-a11y-widget="" dir="ltr" ref={rootRef}>
        <button
          type="button"
          onClick={() => {
            try {
              localStorage.removeItem(hiddenKey);
            } catch {
              // השחזור נשאר מקומי גם בלי אחסון.
            }
            setHidden(false);
          }}
          aria-label="הצגת כפתור הנגישות"
          className="fixed bottom-6 left-0 z-[90] flex h-10 w-6 items-center justify-center rounded-r-full bg-[#003399] text-white shadow-lg hover:bg-[#002870]"
        >
          <Chevron dir="right" />
        </button>
      </div>
    );
  }

  return (
    <div data-a11y-widget="" dir="ltr" ref={rootRef} className="fixed bottom-4 left-4 z-[90]">
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="a11y-panel"
          onClick={() => setOpen((current) => !current)}
          className="flex size-12 items-center justify-center rounded-full bg-[#003399] text-white shadow-lg hover:bg-[#002870]"
        >
          <PersonIcon />
          <span className="sr-only">{open ? "סגירת תפריט הנגישות" : "פתיחת תפריט הנגישות"}</span>
        </button>
        <button
          type="button"
          aria-label="הסתרת כפתור הנגישות"
          onClick={() => {
            setOpen(false);
            try {
              localStorage.setItem(hiddenKey, "0");
            } catch {
              // ההסתרה נשארת עד הרענון אם האחסון חסום.
            }
            setHidden(true);
          }}
          className="flex size-7 items-center justify-center rounded-full bg-white text-[#003399] shadow-md hover:bg-slate-50"
        >
          <Chevron dir="left" />
        </button>
      </div>
      {open ? (
        <div
          id="a11y-panel"
          role="dialog"
          aria-label="הגדרות נגישות"
          dir="rtl"
          className="absolute bottom-16 left-0 w-64 rounded-2xl bg-white p-4 text-gray-800 shadow-2xl"
        >
          <h2 className="text-base font-bold">נגישות</h2>
          <p className="mt-1 text-xs leading-5 text-gray-500">השינוי נשמר בדפדפן הזה בלבד.</p>
          <div className="mt-4 grid grid-cols-3 gap-1">
            {(
              [
                [0, "רגיל"],
                [1, "גדול"],
                [2, "גדול יותר"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={prefs.text === value}
                onClick={() => save({ ...prefs, text: value })}
                className={cn(
                  "rounded-lg px-1 py-2 text-xs font-medium",
                  prefs.text === value ? "bg-[#003399] text-white" : "bg-slate-100 text-gray-700",
                )}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="mt-3 grid gap-2">
            <Toggle
              label="ניגודיות גבוהה"
              pressed={prefs.contrast}
              onClick={() => save({ ...prefs, contrast: !prefs.contrast })}
            />
            <Toggle
              label="הדגשת קישורים"
              pressed={prefs.links}
              onClick={() => save({ ...prefs, links: !prefs.links })}
            />
          </div>
          <div className="mt-4 flex items-center justify-between gap-3 text-sm">
            <button type="button" onClick={() => save(defaultPrefs)} className="font-medium text-gray-600 hover:text-gray-900">
              איפוס
            </button>
            <Link href="/accessibility" onClick={() => setOpen(false)} className="font-medium text-[#003399] hover:underline">
              הצהרת נגישות
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Toggle({ label, pressed, onClick }: { label: string; pressed: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2 text-start text-sm"
    >
      <span>{label}</span>
      <span className={pressed ? "font-semibold text-[#003399]" : "text-gray-400"}>{pressed ? "פעיל" : "כבוי"}</span>
    </button>
  );
}

function PersonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="5.5" r="2.2" />
      <path d="M12 9.2v4.2" strokeLinecap="round" />
      <path d="M8.2 21.2 12 13.4l3.8 7.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 11.2h10" strokeLinecap="round" />
    </svg>
  );
}

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d={dir === "left" ? "M12 5 7 10l5 5" : "M8 5l5 5-5 5"} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
