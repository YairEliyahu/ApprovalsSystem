"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "@/components/locale-provider";
import { dictionary } from "@/i18n/dictionary";
import { reminderOptions, type ReminderLeadDays } from "@/lib/reminder";
import { cn } from "@/lib/utils";

export function SettingsBoard({ days }: { days: number }) {
  const { locale } = useLocale();
  const copy = dictionary[locale];
  const router = useRouter();
  const [value, setValue] = useState(days);
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const labels: Record<ReminderLeadDays, string> = {
    7: copy.settingsDays7,
    14: copy.settingsDays14,
    30: copy.settingsDays30,
    60: copy.settingsDays60,
  };

  async function choose(next: ReminderLeadDays) {
    if (next === value || busy) return;
    const previous = value;
    setValue(next);
    setBusy(true);
    setSaved(false);
    setError("");
    try {
      const response = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ reminderLeadDays: next }),
      });
      if (!response.ok) {
        setValue(previous);
        setError(copy.settingsSaveFailed);
        return;
      }
      setSaved(true);
      router.refresh();
    } catch {
      setValue(previous);
      setError(copy.settingsSaveFailed);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="flex min-h-[calc(100dvh-9.5rem)] items-center justify-center">
      <div className="w-full max-w-md">
        <div className="rounded-[2rem] border border-white/80 bg-white px-6 py-8 shadow-2xl shadow-indigo-200/70 sm:px-8">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg shadow-indigo-200">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-8" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 9.5a6 6 0 0 1 12 0c0 4 1.5 5.5 1.5 5.5H4.5S6 13.5 6 9.5Z" strokeLinejoin="round" />
              <path d="M10 18a2 2 0 0 0 4 0" strokeLinecap="round" />
            </svg>
          </div>
          <h1 className="mt-5 text-center text-2xl font-bold text-gray-800">{copy.settingsTitle}</h1>
          <h2 className="mt-6 text-center text-base font-semibold text-gray-800">{copy.settingsReminder}</h2>
          <p className="mx-auto mt-2 max-w-sm text-center text-sm leading-6 text-gray-500">{copy.settingsReminderHint}</p>
          <div role="radiogroup" aria-label={copy.settingsReminder} className="mt-6 grid gap-2">
            {reminderOptions().map((option) => {
              const active = value === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  disabled={busy}
                  onClick={() => choose(option)}
                  className={cn(
                    "flex min-h-14 items-center justify-between gap-3 rounded-2xl px-4 text-sm font-medium transition",
                    active ? "bg-indigo-50 text-indigo-800 ring-1 ring-indigo-200" : "bg-gray-50 text-gray-700",
                  )}
                >
                  <span>{labels[option]}</span>
                  <span className={cn("relative h-7 w-12 shrink-0 rounded-full transition", active ? "bg-indigo-600" : "bg-gray-200")}>
                    <span
                      className={cn(
                        "absolute top-0.5 size-6 rounded-full bg-white shadow-sm transition-[inset-inline-start]",
                        active ? "start-5" : "start-0.5",
                      )}
                    />
                  </span>
                </button>
              );
            })}
          </div>
          {saved ? <p className="mt-4 text-center text-sm font-medium text-emerald-600">{copy.settingsSaved}</p> : null}
          {error ? <p className="mt-4 text-center text-sm text-rose-600">{error}</p> : null}
        </div>
      </div>
    </section>
  );
}
