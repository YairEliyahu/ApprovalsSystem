"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, CalendarDays, Eye, EyeOff, FileText, ShieldCheck, UserRound } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandIcon } from "@/components/brand-mark";
import { useLocale } from "@/components/locale-provider";
import { dictionary } from "@/i18n/dictionary";
import { localeLabels, locales, type Locale } from "@/i18n/locale";
import {
  isEmail,
  isFullName,
  isPasswordValid,
  normalizeEmail,
  normalizePhone,
  passwordChecks,
} from "@/lib/account";
import { GoogleProfileForm } from "@/components/ui/google-profile-form";
import { PasswordResetForm } from "@/components/ui/password-reset-form";
import { cn } from "@/lib/utils";

const localeFont: Record<Locale, string> = {
  he: "var(--font-heebo), sans-serif",
  ar: "var(--font-cairo), sans-serif",
  en: "var(--font-inter), sans-serif",
};

type Point = { x: number; y: number };
type RoutePath = { d: string; start: Point; end: Point; delay: number };

function routeBetween(from: DOMRect, to: DOMRect, stage: DOMRect, delay: number): RoutePath {
  const fromCenter = { x: from.left + from.width / 2, y: from.top + from.height / 2 };
  const toCenter = { x: to.left + to.width / 2, y: to.top + to.height / 2 };
  const dx = toCenter.x - fromCenter.x;
  const dy = toCenter.y - fromCenter.y;
  const gap = 4;
  let start: Point;
  let end: Point;
  let d: string;

  if (Math.abs(dx) >= Math.abs(dy)) {
    start = {
      x: (dx > 0 ? from.right + gap : from.left - gap) - stage.left,
      y: fromCenter.y - stage.top,
    };
    end = {
      x: (dx > 0 ? to.left - gap : to.right + gap) - stage.left,
      y: toCenter.y - stage.top,
    };
    const middleX = (start.x + end.x) / 2;
    d = `M ${start.x} ${start.y} C ${middleX} ${start.y}, ${middleX} ${end.y}, ${end.x} ${end.y}`;
  } else {
    start = {
      x: fromCenter.x - stage.left,
      y: (dy > 0 ? from.bottom + gap : from.top - gap) - stage.top,
    };
    end = {
      x: toCenter.x - stage.left,
      y: (dy > 0 ? to.top - gap : to.bottom + gap) - stage.top,
    };
    const middleY = (start.y + end.y) / 2;
    d = `M ${start.x} ${start.y} C ${start.x} ${middleY}, ${end.x} ${middleY}, ${end.x} ${end.y}`;
  }

  return { d, start, end, delay };
}

function PermitRoutes({
  stageRef,
  documentRef,
  verificationRef,
  qrRef,
  cycle,
}: {
  stageRef: React.RefObject<HTMLDivElement | null>;
  documentRef: React.RefObject<HTMLElement | null>;
  verificationRef: React.RefObject<HTMLElement | null>;
  qrRef: React.RefObject<HTMLElement | null>;
  cycle: number;
}) {
  const [geometry, setGeometry] = useState<{ width: number; height: number; paths: RoutePath[] } | null>(null);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    function measure() {
      const documentNode = documentRef.current;
      const verificationNode = verificationRef.current;
      const qrNode = qrRef.current;
      if (!stage || !documentNode || !verificationNode || !qrNode) return;

      const stageRect = stage.getBoundingClientRect();
      const documentRect = documentNode.getBoundingClientRect();
      const verificationRect = verificationNode.getBoundingClientRect();
      const qrRect = qrNode.getBoundingClientRect();

      setGeometry({
        width: stageRect.width,
        height: stageRect.height,
        paths: [
          routeBetween(documentRect, verificationRect, stageRect, 0),
          routeBetween(verificationRect, qrRect, stageRect, 2.6),
        ],
      });
    }

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(stage);
    if (documentRef.current) resizeObserver.observe(documentRef.current);
    if (verificationRef.current) resizeObserver.observe(verificationRef.current);
    if (qrRef.current) resizeObserver.observe(qrRef.current);

    const firstFrame = requestAnimationFrame(measure);
    const afterEntrance = window.setTimeout(measure, 550);

    return () => {
      resizeObserver.disconnect();
      cancelAnimationFrame(firstFrame);
      window.clearTimeout(afterEntrance);
    };
  }, [cycle, documentRef, qrRef, stageRef, verificationRef]);

  if (!geometry) return null;

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${geometry.width} ${geometry.height}`}
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible"
    >
      <defs>
        <filter id="route-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {geometry.paths.map((path, index) => (
        <g key={`${cycle}-${index}`}>
          <path d={path.d} fill="none" stroke="#bfdbfe" strokeWidth="1.5" strokeDasharray="4 5" />
          <motion.path
            d={path.d}
            fill="none"
            stroke="#2563eb"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: path.delay, duration: 2.5, ease: "easeInOut" }}
          />
          <circle cx={path.start.x} cy={path.start.y} r="3" fill="#2563eb" />
          <motion.circle
            r="4"
            fill="#3b82f6"
            filter="url(#route-glow)"
            initial={{ offsetDistance: "0%" }}
            animate={{ offsetDistance: "100%" }}
            transition={{ delay: path.delay, duration: 2.5, ease: "easeInOut" }}
            style={{ offsetPath: `path("${path.d}")` }}
          />
          <motion.circle
            cx={path.end.x}
            cy={path.end.y}
            r="3"
            fill="#2563eb"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: path.delay + 2.35, duration: 0.2 }}
          />
        </g>
      ))}
    </svg>
  );
}

const qrCells = [
  1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1,
  1, 0, 0, 0, 1, 0, 1, 1, 1, 0, 0, 0, 1,
  1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1,
  1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1,
  1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1,
  0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0,
  1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0,
  0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 1,
  1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1,
  1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0,
  1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 0, 1,
  1, 0, 0, 1, 1, 1, 0, 1, 0, 0, 1, 1, 0,
  1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1,
];

function QrPattern() {
  return (
    <div className="grid grid-cols-[repeat(13,3px)] gap-px rounded-md bg-white p-2 shadow-inner" aria-hidden="true">
      {qrCells.map((filled, index) => (
        <span
          key={index}
          className={cn("h-[3px] w-[3px]", filled ? "bg-slate-900" : "bg-transparent")}
        />
      ))}
    </div>
  );
}

function DigitalDocument({
  title,
  validLabel,
  expiresLabel,
  expiresAt,
  tone,
}: {
  title: string;
  validLabel: string;
  expiresLabel: string;
  expiresAt: string;
  tone: "valid" | "expiring";
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/80 bg-white/95 p-4 shadow-xl shadow-blue-200/70 backdrop-blur">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-600" />
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] font-medium tracking-wide text-gray-400">DIGITAL DOCUMENT</p>
            <h3 className="text-sm font-bold text-gray-800">{title}</h3>
          </div>
        </div>
        <span
          className={cn(
            "rounded-full px-2 py-1 text-[10px] font-semibold",
            tone === "valid" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700",
          )}
        >
          {validLabel}
        </span>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-slate-100 to-blue-100 text-slate-500">
          <UserRound className="h-7 w-7" />
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <div className="h-2.5 w-3/4 rounded-full bg-slate-200" />
          <div className="h-2 w-1/2 rounded-full bg-slate-100" />
          <div className="h-2 w-2/3 rounded-full bg-slate-100" />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 text-[11px] text-gray-500">
        <span className="flex items-center gap-1.5">
          <CalendarDays className="h-3.5 w-3.5 text-blue-500" />
          {expiresLabel}
        </span>
        <span dir="ltr" className="font-semibold text-gray-700">{expiresAt}</span>
      </div>
    </div>
  );
}

function inputClass(showState: boolean, valid: boolean) {
  const border = !showState
    ? "border-gray-200 focus:border-blue-500 focus:ring-blue-500"
    : valid
      ? "border-emerald-400 focus:border-emerald-500 focus:ring-emerald-200"
      : "border-red-300 focus:border-red-500 focus:ring-red-200";

  return `flex h-10 w-full rounded-md border bg-gray-50 px-3 py-2 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:ring-2 ${border}`;
}

function Field({
  id,
  label,
  message,
  valid,
  children,
}: {
  id: string;
  label: string;
  message: string;
  valid: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-gray-700">
        {label} <span className="text-blue-500">*</span>
      </label>
      {children}
      {message ? (
        <p className={cn("mt-1 text-xs", valid ? "text-emerald-600" : "text-red-600")}>{message}</p>
      ) : null}
    </div>
  );
}

function LanguageSwitch({
  locale,
  onChange,
  label,
}: {
  locale: Locale;
  onChange: (locale: Locale) => void;
  label: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex items-center gap-1 rounded-full border border-white/70 bg-white/80 p-1 shadow-sm backdrop-blur"
    >
      {locales.map((item) => (
        <button
          key={item}
          type="button"
          lang={item}
          aria-pressed={item === locale}
          onClick={() => onChange(item)}
          style={{ fontFamily: localeFont[item] }}
          className={cn(
            "rounded-full px-3 py-1 text-sm transition-colors",
            item === locale ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-blue-50",
          )}
        >
          {localeLabels[item]}
        </button>
      ))}
    </div>
  );
}

export function SignInCard() {
  const router = useRouter();
  const { locale, setLocale } = useLocale();
  const copy = dictionary[locale];
  const googleCode = useSearchParams().get("google");
  const googleMessage =
    googleCode === "not_configured" ? copy.googleNotConfigured : googleCode ? copy.googleFailed : "";
  const documents = [
    {
      title: copy.permitLicense,
      status: copy.statusValid,
      expiresAt: "03.11.2027",
      tone: "valid" as const,
    },
    {
      title: copy.permitMedical,
      status: copy.statusExpiring,
      expiresAt: "14.12.2026",
      tone: "expiring" as const,
    },
    {
      title: copy.permitInsurance,
      status: copy.statusValid,
      expiresAt: "22.08.2027",
      tone: "valid" as const,
    },
  ];
  const stageRef = useRef<HTMLDivElement>(null);
  const documentRef = useRef<HTMLElement>(null);
  const verificationRef = useRef<HTMLElement>(null);
  const qrRef = useRef<HTMLElement>(null);
  const [activeDocument, setActiveDocument] = useState(0);
  const [mode, setMode] = useState<"sign-in" | "register">("sign-in");
  const [resetting, setResetting] = useState(false);
  const [passwordReset, setPasswordReset] = useState(false);
  const [resetBusy, setResetBusy] = useState<string | null>(null);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [emailTaken, setEmailTaken] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [created, setCreated] = useState(false);
  const [signedIn, setSignedIn] = useState<{ name: string; email: string; needsProfile: boolean } | null>(null);
  const [submitError, setSubmitError] = useState("");
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    phone: false,
    password: false,
  });
  const [isHovered, setIsHovered] = useState(false);
  const registering = mode === "register";
  const checks = passwordChecks(password);
  const nameValid = isFullName(name);
  const emailValid = isEmail(email) && !emailTaken;
  const phoneValid = normalizePhone(phone) !== null;
  const passwordValid = isPasswordValid(password);
  const registerReady = nameValid && emailValid && phoneValid && passwordValid && !submitting;
  const nameDirty = touched.name || name.trim().length > 0;
  const emailDirty = touched.email || email.trim().length > 0;
  const phoneDirty = touched.phone || phone.trim().length > 0;

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/auth/me", { signal: controller.signal })
      .then((response) => response.json())
      .then((result: { user?: { name: string; email: string; needsProfile?: boolean } | null }) => {
        if (!result.user) return;
        const next = { ...result.user, needsProfile: result.user.needsProfile === true };
        if (!next.needsProfile) {
          router.replace("/documents");
          return;
        }
        setSignedIn(next);
      })
      .catch(() => undefined);
    return () => controller.abort();
  }, [router]);

  useEffect(() => {
    if (!registering || !isEmail(email)) return;

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch("/api/auth/check-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: normalizeEmail(email) }),
          signal: controller.signal,
        });
        const result = (await response.json()) as { available?: boolean };
        setEmailTaken(result.available === false);
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "AbortError")) {
          setEmailTaken(false);
        }
      }
    }, 400);

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [email, registering]);

  function touch(field: keyof typeof touched) {
    setTouched((current) => ({ ...current, [field]: true }));
  }

  function switchMode(next: "sign-in" | "register") {
    setMode(next);
    setResetting(false);
    setSubmitError("");
    setTouched({ name: false, email: false, phone: false, password: false });
  }

  async function submitSignIn(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched((current) => ({ ...current, email: true, password: true }));
    setSubmitError("");
    if (!isEmail(email)) return;
    if (!password) {
      setSubmitError(copy.passwordRequired);
      return;
    }

    setSubmitting(true);
    const started = Date.now();
    let entered = false;
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const result = (await response.json().catch(() => null)) as {
        code?: string;
        name?: string;
        email?: string;
      } | null;
      if (response.status === 401 || result?.code === "credentials") {
        setSubmitError(copy.invalidCredentials);
        return;
      }
      if (!response.ok || !result?.name || !result.email) {
        setSubmitError(copy.signInFailed);
        return;
      }
      entered = true;
      router.push("/documents");
    } catch {
      setSubmitError(copy.signInFailed);
    } finally {
      const remaining = 700 - (Date.now() - started);
      if (remaining > 0) await new Promise((resolve) => window.setTimeout(resolve, remaining));
      if (!entered) setSubmitting(false);
    }
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setSignedIn(null);
  }

  async function submitRegistration(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched({ name: true, email: true, phone: true, password: true });
    if (!registerReady) return;

    setSubmitting(true);
    setSubmitError("");
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, password }),
      });
      const result = (await response.json().catch(() => null)) as { field?: string; code?: string } | null;
      if (response.status === 409 || result?.code === "taken") {
        setEmailTaken(true);
        return;
      }
      if (!response.ok) {
        setSubmitError(copy.emailInvalid);
        return;
      }
      setCreated(true);
      setPasswordReset(false);
      setPassword("");
      switchMode("sign-in");
    } catch {
      setSubmitError(copy.emailInvalid);
    } finally {
      setSubmitting(false);
    }
  }

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveDocument((current) => (current + 1) % documents.length);
    }, 6500);

    return () => window.clearInterval(interval);
  }, [documents.length]);

  const document = documents[activeDocument];

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="absolute top-4 end-4 z-20">
        <LanguageSwitch locale={locale} onChange={setLocale} label={copy.languageLabel} />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="flex w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-xl"
      >
        <div className="relative hidden h-[600px] w-1/2 overflow-hidden border-e border-gray-100 md:block">
          <div className="absolute inset-0 flex flex-col bg-gradient-to-br from-blue-50 to-indigo-100 px-6 pt-8 pb-6">
            <div className="z-10 flex flex-col items-center">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="mb-4"
              >
                <BrandIcon className="size-14" />
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="mb-2 text-center text-3xl font-semibold tracking-tight text-[#111827]"
              >
                {copy.brand}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="max-w-xs text-center text-sm text-gray-600"
              >
                {copy.brandText}
              </motion.p>
            </div>

            <div ref={stageRef} className="relative mt-4 min-h-0 w-full flex-1">
              <PermitRoutes
                stageRef={stageRef}
                documentRef={documentRef}
                verificationRef={verificationRef}
                qrRef={qrRef}
                cycle={activeDocument}
              />
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeDocument}
                  ref={documentRef}
                  initial={{ opacity: 0, x: -22, y: 10, rotate: -3, scale: 0.96 }}
                  animate={{ opacity: 1, x: 0, y: 0, rotate: -2, scale: 1 }}
                  exit={{ opacity: 0, x: 22, y: -8, rotate: 2, scale: 0.96 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="absolute start-0 top-1/2 z-20 w-[235px] -translate-y-1/2"
                >
                  <DigitalDocument
                    title={document.title}
                    validLabel={document.status}
                    expiresLabel={copy.expiresLabel}
                    expiresAt={document.expiresAt}
                    tone={document.tone}
                  />
                </motion.article>
              </AnimatePresence>

              <div className="absolute start-[92px] bottom-1 z-30 flex gap-1.5" aria-hidden="true">
                {documents.map((item, index) => (
                  <span
                    key={item.title}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300",
                      index === activeDocument ? "w-5 bg-blue-600" : "w-1.5 bg-blue-200",
                    )}
                  />
                ))}
              </div>

              <motion.aside
                ref={verificationRef}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.05, duration: 0.45 }}
                className="absolute end-1 top-5 z-20 flex h-[94px] w-[94px] flex-col items-center justify-center rounded-2xl border border-emerald-100 bg-white/95 text-center shadow-lg shadow-emerald-100/80 backdrop-blur"
              >
                <motion.div
                  animate={{ scale: [1, 1.09, 1] }}
                  transition={{ duration: 2.4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"
                >
                  <ShieldCheck className="h-6 w-6" />
                </motion.div>
                <span className="mt-2 text-xs font-semibold text-emerald-700">{copy.verifiedLabel}</span>
              </motion.aside>

              <motion.aside
                ref={qrRef}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.25, duration: 0.45 }}
                className="absolute end-1 bottom-5 z-20 flex w-[94px] flex-col items-center rounded-2xl border border-blue-100 bg-white/95 p-3 shadow-lg shadow-blue-200/70 backdrop-blur"
              >
                <QrPattern />
                <span className="mt-2 text-[11px] font-semibold text-blue-700">{copy.shareLabel}</span>
              </motion.aside>
            </div>
          </div>
        </div>

        <div
          className={cn(
            "relative flex w-full flex-col bg-white p-8 md:h-[600px] md:w-1/2 md:overflow-y-auto md:p-10",
            registering || resetting || signedIn?.needsProfile ? "justify-start" : "justify-center",
          )}
        >
          {(submitting && !registering && !resetting) || resetBusy ? (
            <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-white/85 backdrop-blur-sm">
              <span className="h-9 w-9 animate-spin rounded-full border-2 border-blue-100 border-t-blue-600" />
              <p className="mt-4 text-sm font-medium text-gray-700">{resetBusy ?? copy.signingIn}</p>
            </div>
          ) : null}
          {signedIn?.needsProfile ? (
            <GoogleProfileForm
              copy={copy}
              initialName={signedIn.name}
              onBusyChange={setResetBusy}
              onComplete={(user) => {
                setSignedIn(user);
                if (!user.needsProfile) router.push("/documents");
              }}
            />
          ) : signedIn ? (
            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <h1 className="text-2xl font-bold text-gray-800 md:text-3xl">{copy.signedIn}</h1>
              <p className="mt-2 text-gray-500">{signedIn.name}</p>
              <p className="mt-1 text-sm text-gray-400">{signedIn.email}</p>
              <button
                type="button"
                onClick={logout}
                className="mt-8 text-sm text-blue-600 transition-colors hover:text-blue-700"
              >
                {copy.logout}
              </button>
            </div>
          ) : resetting ? (
            <PasswordResetForm
              copy={copy}
              email={email}
              onEmailChange={setEmail}
              onCancel={() => {
                setResetting(false);
                setResetBusy(null);
                setSubmitError("");
              }}
              onComplete={() => {
                setResetting(false);
                setPassword("");
                setCreated(false);
                setPasswordReset(true);
                setSubmitError("");
              }}
              onBusyChange={setResetBusy}
            />
          ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-6 flex flex-col items-center gap-2 md:hidden">
              <BrandIcon className="size-12" />
              <p className="text-lg font-semibold tracking-tight text-[#111827]">{copy.brand}</p>
              <p className="text-center text-sm text-gray-500">{copy.brandText}</p>
            </div>
            <h1 className="mb-1 text-2xl font-bold text-gray-800 md:text-3xl">
              {registering ? copy.createAccount : copy.welcome}
            </h1>
            <p className="mb-8 text-gray-500">{registering ? copy.registerSubtitle : copy.account}</p>
            {created && !registering ? (
              <p className="mb-4 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{copy.accountCreated}</p>
            ) : null}
            {passwordReset && !registering ? (
              <p className="mb-4 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{copy.passwordResetDone}</p>
            ) : null}

            {registering ? null : (
            <a
              href="/api/auth/google"
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 bg-gray-50 p-3 text-gray-700 shadow-sm transition-all duration-300 hover:bg-gray-100"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fillOpacity=".54"
                />
                <path
                  fill="#4285F4"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#34A853"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#FBBC05"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
                <path fill="#EA4335" d="M1 1h22v22H1z" fillOpacity="0" />
              </svg>
              <span>{copy.google}</span>
            </a>
            )}
            {googleMessage && !registering ? (
              <p className="mt-3 text-center text-xs text-red-600">{googleMessage}</p>
            ) : null}

            {registering ? null : (
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-2 text-gray-500">{copy.or}</span>
              </div>
            </div>
            )}

            <form
              className="space-y-4"
              onSubmit={registering ? submitRegistration : submitSignIn}
            >
              {registering ? (
                <Field
                  id="name"
                  label={copy.fullName}
                  message={nameDirty && !nameValid ? copy.nameInvalid : ""}
                  valid={nameDirty && nameValid}
                >
                  <input
                    id="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    onBlur={() => touch("name")}
                    placeholder={copy.fullNamePlaceholder}
                    autoComplete="name"
                    className={inputClass(registering && nameDirty, nameValid)}
                  />
                </Field>
              ) : null}

              <Field
                id="email"
                label={copy.email}
                message={
                  emailDirty && !isEmail(email)
                    ? copy.emailInvalid
                    : registering && emailDirty && emailTaken
                      ? copy.emailTaken
                      : ""
                }
                valid={emailDirty && emailValid}
              >
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setEmailTaken(false);
                  }}
                  onBlur={() => touch("email")}
                  placeholder={copy.emailPlaceholder}
                  autoComplete="email"
                  className={inputClass(emailDirty, registering ? emailValid : isEmail(email))}
                />
              </Field>

              {registering ? (
                <Field
                  id="phone"
                  label={copy.phone}
                  message={phoneDirty && !phoneValid ? copy.phoneInvalid : ""}
                  valid={phoneDirty && phoneValid}
                >
                  <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    onBlur={() => touch("phone")}
                    placeholder={copy.phonePlaceholder}
                    autoComplete="tel"
                    dir="ltr"
                    className={cn(inputClass(phoneDirty, phoneValid), "text-start")}
                  />
                </Field>
              ) : null}

              <Field
                id="password"
                label={copy.password}
                message={!registering && touched.password && !password ? copy.passwordRequired : ""}
                valid={registering && touched.password && passwordValid}
              >
                <div className="relative">
                  <input
                    id="password"
                    type={isPasswordVisible ? "text" : "password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    onBlur={() => touch("password")}
                    placeholder={copy.passwordPlaceholder}
                    autoComplete={registering ? "new-password" : "current-password"}
                    className={cn(inputClass(registering && touched.password, passwordValid), "pe-10")}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 end-0 flex items-center pe-3 text-gray-500 hover:text-gray-700"
                    aria-label={isPasswordVisible ? copy.hidePassword : copy.showPassword}
                    onClick={() => setIsPasswordVisible((current) => !current)}
                  >
                    {isPasswordVisible ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {registering && (password.length > 0 || touched.password) ? (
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
              </Field>

              <motion.div
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
                className="pt-2"
              >
                {submitError ? <p className="text-xs text-red-600">{submitError}</p> : null}
                <button
                  type="submit"
                  disabled={registering && !registerReady}
                  className={cn(
                    "relative inline-flex w-full items-center justify-center overflow-hidden rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 py-2 text-sm font-medium text-white transition-all duration-300 hover:from-blue-600 hover:to-indigo-700 disabled:cursor-not-allowed disabled:opacity-50",
                    isHovered && "shadow-lg shadow-blue-200",
                  )}
                >
                  <span className="flex items-center justify-center">
                    {submitting ? copy.saving : registering ? copy.registerAction : copy.signIn}
                    <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
                  </span>
                  <AnimatePresence>
                    {isHovered ? (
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

              <div className="mt-6 flex flex-col items-center gap-2 text-center">
                {registering ? null : (
                  <button
                    type="button"
                    onClick={() => {
                      setResetting(true);
                      setCreated(false);
                      setPasswordReset(false);
                      setSubmitError("");
                      setPassword("");
                    }}
                    className="text-sm text-blue-600 transition-colors hover:text-blue-700"
                  >
                    {copy.forgot}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => switchMode(registering ? "sign-in" : "register")}
                  className="text-sm text-blue-600 transition-colors hover:text-blue-700"
                >
                  {registering ? copy.haveAccount : copy.needAccount}
                </button>
              </div>
            </form>
          </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
