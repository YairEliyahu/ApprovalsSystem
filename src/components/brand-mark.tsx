import { cn } from "@/lib/utils";

export function BrandIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={cn("size-8 shrink-0", className)}>
      <rect x="14" y="8" width="40" height="46" rx="8" fill="#1E1B4B" />
      <path fill="#4F46E5" d="M16 14h20l12 12v26a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8V22a8 8 0 0 1 8-8z" />
      <path fill="#EEF2FF" d="M36 14l12 12H36V14z" />
      <path
        d="M17 40.5 25 48.5 39 32"
        stroke="#14B8A6"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BrandMark({ name, className }: { name: string; className?: string }) {
  return (
    <span dir="ltr" className={cn("inline-flex items-center gap-2 text-[#111827]", className)}>
      <BrandIcon />
      <span className="text-[15px] font-semibold tracking-tight">{name}</span>
    </span>
  );
}
