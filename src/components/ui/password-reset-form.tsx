"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale } from "@/components/locale-provider";
import type { SignInCopy } from "@/i18n/dictionary";
import { isEmail, isPasswordValid, normalizeEmail, passwordChecks } from "@/lib/account";
import { cn } from "@/lib/utils";

type Step = "email" | "code" | "password";

function inputClass(showState: boolean, valid: boolean) {
  const border = !showState
    ? "border-gray-200 focus:border-blue-500 focus:ring-blue-500"
    : valid
      ? "border-emerald-400 focus:border-emerald-500 focus:ring-emerald-200"
      : "border-red-300 focus:border-red-500 focus:ring-red-200";

  return `flex h-10 w-full rounded-md border bg-gray-50 px-3 py-2 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:ring-2 ${border}`;
}

export function PasswordResetForm({
  copy,
  email,
  onEmailChange,
  onCancel,
  onComplete,
  onBusyChange,
}: {
  copy: SignInCopy;
  email: string;
  onEmailChange: (value: string) => void;
  onCancel: () => void;
  onComplete: () => void;
  onBusyChange: (message: string | null) => void;
}) {
  const { locale } = useLocale();
  const [step, setStep] = useState<Step>("email");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [emailDirty, setEmailDirty] = useState(false);
  const [codeDirty, setCodeDirty] = useState(false);
  const [passwordDirty, setPasswordDirty] = useState(false);
  const [confirmDirty, setConfirmDirty] = useState(false);
  const [registered, setRegistered] = useState<boolean | null>(null);
  const checks = passwordChecks(password);
  const emailValid = isEmail(email);
  const emailReady = emailValid && registered === true;

  useEffect(() => {
    if (step !== "email" || !isEmail(email)) return;

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch("/api/auth/check-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: normalizeEmail(email) }),
          signal: controller.signal,
        });
        const result = (await response.json()) as { available?: boolean; valid?: boolean };
        if (result.valid) setRegistered(result.available === false);
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "AbortError")) {
          setRegistered(null);
        }
      }
    }, 400);

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [email, step]);
  const codeValid = /^\d{6}$/.test(code);
  const passwordValid = isPasswordValid(password);
  const confirmValid = confirm.length > 0 && confirm === password;

  async function hold(started: number) {
    const remaining = 700 - (Date.now() - started);
    if (remaining > 0) await new Promise((resolve) => window.setTimeout(resolve, remaining));
  }

  async function submitEmail(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setEmailDirty(true);
    setError("");
    if (!emailReady) return;

    setSubmitting(true);
    onBusyChange(copy.resetSending);
    const started = Date.now();
    try {
      const response = await fetch("/api/auth/forgot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: normalizeEmail(email), locale }),
      });
      const result = (await response.json().catch(() => null)) as { code?: string } | null;
      if (result?.code === "email") {
        setError(copy.emailInvalid);
        return;
      }
      if (result?.code === "missing") {
        setRegistered(false);
        setEmailDirty(true);
        return;
      }
      if (!response.ok) {
        setError(copy.resetMailFailed);
        return;
      }
      setStep("code");
    } catch {
      setError(copy.resetMailFailed);
    } finally {
      await hold(started);
      onBusyChange(null);
      setSubmitting(false);
    }
  }

  async function submitCode(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCodeDirty(true);
    setError("");
    if (!codeValid) return;

    setSubmitting(true);
    onBusyChange(copy.resetChecking);
    const started = Date.now();
    try {
      const response = await fetch("/api/auth/reset/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: normalizeEmail(email), code }),
      });
      if (!response.ok) {
        setError(copy.resetCodeInvalid);
        return;
      }
      setStep("password");
    } catch {
      setError(copy.resetFailed);
    } finally {
      await hold(started);
      onBusyChange(null);
      setSubmitting(false);
    }
  }

  async function submitPassword(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPasswordDirty(true);
    setConfirmDirty(true);
    setError("");
    if (!passwordValid || !confirmValid) return;

    setSubmitting(true);
    onBusyChange(copy.saving);
    const started = Date.now();
    try {
      const response = await fetch("/api/auth/reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: normalizeEmail(email), code, password }),
      });
      const result = (await response.json().catch(() => null)) as { code?: string } | null;
      if (result?.code === "password") {
        setError(copy.resetFailed);
        return;
      }
      if (!response.ok) {
        setError(copy.resetCodeInvalid);
        return;
      }
      onComplete();
    } catch {
      setError(copy.resetFailed);
    } finally {
      await hold(started);
      onBusyChange(null);
      setSubmitting(false);
    }
  }

  const subtitle = step === "email" ? copy.resetEmailHint : step === "code" ? copy.resetSent : copy.resetCodeHint;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <h1 className="mb-1 text-2xl font-bold text-gray-800 md:text-3xl">{copy.resetTitle}</h1>
      <p className="mb-8 text-gray-500">{subtitle}</p>

      {step === "email" ? (
        <form className="space-y-4" onSubmit={submitEmail}>
          <div>
            <label htmlFor="reset-email" className="mb-1 block text-sm font-medium text-gray-700">
              {copy.email} <span className="text-blue-500">*</span>
            </label>
            <input
              id="reset-email"
              type="email"
              value={email}
              onChange={(event) => {
                onEmailChange(event.target.value);
                setRegistered(null);
              }}
              onBlur={() => setEmailDirty(true)}
              placeholder={copy.emailPlaceholder}
              autoComplete="email"
              className={inputClass((emailDirty || registered === false) && (!emailValid || registered !== null), emailReady)}
            />
            {emailDirty && !emailValid ? (
              <p className="mt-1 text-xs text-red-600">{copy.emailInvalid}</p>
            ) : registered === false ? (
              <p className="mt-1 text-xs text-red-600">{copy.emailNotRegistered}</p>
            ) : null}
          </div>
          <Submit error={error} label={copy.resetSend} disabled={!emailReady || submitting} />
        </form>
      ) : null}

      {step === "code" ? (
        <form className="space-y-4" onSubmit={submitCode}>
          <div>
            <label htmlFor="reset-code" className="mb-1 block text-sm font-medium text-gray-700">
              {copy.resetCode} <span className="text-blue-500">*</span>
            </label>
            <input
              id="reset-code"
              inputMode="numeric"
              autoComplete="one-time-code"
              dir="ltr"
              value={code}
              onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))}
              onBlur={() => setCodeDirty(true)}
              className={cn(inputClass(codeDirty, codeValid), "text-center tracking-[0.4em]")}
            />
            <p className="mt-1 text-xs text-gray-500">{copy.resetCodeHint}</p>
          </div>
          <Submit error={error} label={copy.resetContinue} disabled={!codeValid || submitting} />
        </form>
      ) : null}

      {step === "password" ? (
        <form className="space-y-4" onSubmit={submitPassword}>
          <div>
            <label htmlFor="reset-password" className="mb-1 block text-sm font-medium text-gray-700">
              {copy.resetNewPassword} <span className="text-blue-500">*</span>
            </label>
            <div className="relative">
              <input
                id="reset-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                onBlur={() => setPasswordDirty(true)}
                placeholder={copy.passwordPlaceholder}
                autoComplete="new-password"
                className={cn(inputClass(passwordDirty, passwordValid), "pe-10")}
              />
              <button
                type="button"
                className="absolute inset-y-0 end-0 flex items-center pe-3 text-gray-500 hover:text-gray-700"
                aria-label={showPassword ? copy.hidePassword : copy.showPassword}
                onClick={() => setShowPassword((current) => !current)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {password.length > 0 || passwordDirty ? (
              <ul className="mt-2 grid gap-1 text-xs">
                {(
                  [
                    ["length", checks.length, copy.passwordRules.length],
                    ["english", checks.english, copy.passwordRules.english],
                    ["uppercase", checks.uppercase, copy.passwordRules.uppercase],
                    ["number", checks.number, copy.passwordRules.number],
                    ["special", checks.special, copy.passwordRules.special],
                  ] as const
                ).map(([key, passed, label]) => (
                  <li key={key} className={passed ? "text-emerald-600" : "text-gray-500"}>
                    {passed ? "✓" : "•"} {label}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div>
            <label htmlFor="reset-confirm" className="mb-1 block text-sm font-medium text-gray-700">
              {copy.resetConfirm} <span className="text-blue-500">*</span>
            </label>
            <input
              id="reset-confirm"
              type={showPassword ? "text" : "password"}
              value={confirm}
              onChange={(event) => setConfirm(event.target.value)}
              onBlur={() => setConfirmDirty(true)}
              placeholder={copy.resetConfirmPlaceholder}
              autoComplete="new-password"
              className={inputClass(confirmDirty, confirmValid)}
            />
            {confirmDirty && !confirmValid ? <p className="mt-1 text-xs text-red-600">{copy.resetMismatch}</p> : null}
          </div>
          <Submit error={error} label={copy.resetSave} disabled={!passwordValid || !confirmValid || submitting} />
        </form>
      ) : null}

      <div className="mt-6 text-center">
        <button type="button" onClick={onCancel} className="text-sm text-blue-600 transition-colors hover:text-blue-700">
          {copy.resetBack}
        </button>
      </div>
    </motion.div>
  );
}

function Submit({ error, label, disabled }: { error: string; label: string; disabled: boolean }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="pt-2"
    >
      {error ? <p className="mb-2 text-xs text-red-600">{error}</p> : null}
      <button
        type="submit"
        disabled={disabled}
        className={cn(
          "relative inline-flex w-full items-center justify-center overflow-hidden rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 py-2 text-sm font-medium text-white transition-all duration-300 hover:from-blue-600 hover:to-indigo-700 disabled:cursor-not-allowed disabled:opacity-50",
          hovered && "shadow-lg shadow-blue-200",
        )}
      >
        <span className="flex items-center justify-center">
          {label}
          <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
        </span>
        <AnimatePresence>
          {hovered ? (
            <motion.span
              initial={{ left: "-100%" }}
              animate={{ left: "100%" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              className="absolute top-0 bottom-0 left-0 w-20 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              style={{ filter: "blur(8px)" }}
            />
          ) : null}
        </AnimatePresence>
      </button>
    </motion.div>
  );
}
