"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import type { SignInCopy } from "@/i18n/dictionary";
import { isFullName, normalizeName, normalizePhone } from "@/lib/account";
import { cn } from "@/lib/utils";

function inputClass(showState: boolean, valid: boolean) {
  const border = !showState
    ? "border-gray-200 focus:border-blue-500 focus:ring-blue-500"
    : valid
      ? "border-emerald-400 focus:border-emerald-500 focus:ring-emerald-200"
      : "border-red-300 focus:border-red-500 focus:ring-red-200";

  return `flex h-10 w-full rounded-md border bg-gray-50 px-3 py-2 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:ring-2 ${border}`;
}

export function GoogleProfileForm({
  copy,
  initialName,
  onComplete,
  onBusyChange,
}: {
  copy: SignInCopy;
  initialName: string;
  onComplete: (user: { name: string; email: string; needsProfile: boolean }) => void;
  onBusyChange: (message: string | null) => void;
}) {
  const [name, setName] = useState(initialName);
  const [phone, setPhone] = useState("");
  const [nameDirty, setNameDirty] = useState(false);
  const [phoneDirty, setPhoneDirty] = useState(false);
  const [error, setError] = useState("");
  const nameValid = isFullName(name);
  const phoneValid = normalizePhone(phone) !== null;

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNameDirty(true);
    setPhoneDirty(true);
    setError("");
    if (!nameValid || !phoneValid) return;

    onBusyChange(copy.saving);
    const started = Date.now();
    try {
      const response = await fetch("/api/auth/google/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: normalizeName(name), phone }),
      });
      const result = (await response.json().catch(() => null)) as {
        field?: string;
        user?: { name: string; email: string; needsProfile: boolean };
      } | null;
      if (result?.user) {
        onComplete(result.user);
        return;
      }
      setError(result?.field === "phone" ? copy.phoneInvalid : copy.nameInvalid);
    } catch {
      setError(copy.signInFailed);
    } finally {
      const remaining = 700 - (Date.now() - started);
      if (remaining > 0) await new Promise((resolve) => window.setTimeout(resolve, remaining));
      onBusyChange(null);
    }
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <h1 className="mb-1 text-2xl font-bold text-gray-800 md:text-3xl">{copy.googleProfileTitle}</h1>
      <p className="mb-8 text-gray-500">{copy.googleProfileHint}</p>
      <form className="space-y-4" onSubmit={submit}>
        <div>
          <label htmlFor="google-name" className="mb-1 block text-sm font-medium text-gray-700">
            {copy.fullName} <span className="text-blue-500">*</span>
          </label>
          <input
            id="google-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            onBlur={() => setNameDirty(true)}
            placeholder={copy.fullNamePlaceholder}
            autoComplete="name"
            className={inputClass(nameDirty || name.trim().length > 0, nameValid)}
          />
          {(nameDirty || name.trim().length > 0) && !nameValid ? (
            <p className="mt-1 text-xs text-red-600">{copy.nameInvalid}</p>
          ) : null}
        </div>
        <div>
          <label htmlFor="google-phone" className="mb-1 block text-sm font-medium text-gray-700">
            {copy.phone} <span className="text-blue-500">*</span>
          </label>
          <input
            id="google-phone"
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            onBlur={() => setPhoneDirty(true)}
            placeholder={copy.phonePlaceholder}
            autoComplete="tel"
            dir="ltr"
            className={cn(inputClass(phoneDirty, phoneValid), "text-start")}
          />
          {phoneDirty && !phoneValid ? <p className="mt-1 text-xs text-red-600">{copy.phoneInvalid}</p> : null}
        </div>
        {error ? <p className="text-xs text-red-600">{error}</p> : null}
        <button
          type="submit"
          disabled={!nameValid || !phoneValid}
          className="inline-flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 py-2 text-sm font-medium text-white transition-all duration-300 hover:from-blue-600 hover:to-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {copy.googleContinue}
          <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
        </button>
      </form>
    </motion.div>
  );
}
