import { BRAND } from "@/lib/site";

// নিজস্ব লোগো-চিহ্ন: একটা গোল আংটির ভেতরে কাটা দাগ
export function LogoMark({ className = "h-7 w-7", color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
      <path
        d="M27 12.5A11.5 11.5 0 1 0 27.5 18H16.5"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2 font-bold tracking-[0.08em] ${className}`}>
      <LogoMark className="h-7 w-7" />
      <span className="text-lg">{BRAND}</span>
    </span>
  );
}

// নেভবারের পিলের ভেতরের গোল কমলা আইকন
export function LogoBadge() {
  return (
    <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-white">
      <LogoMark className="h-4 w-4" />
    </span>
  );
}
