"use client";

import { Cog, Cpu, MapPin, ShoppingCart, Box } from "lucide-react";
import { USE_CASES } from "@/lib/site";
import { Badge, FadeUp, RevealText } from "../Reveal";

/* প্রতিটা কার্ডের উপরের ছোট অ্যানিমেটেড ছবি */
function Art({ kind }: { kind: string }) {
  switch (kind) {
    case "it":
      return (
        <div className="relative h-full w-full">
          <Cog className="spin-slow absolute left-[30%] top-[25%] h-10 w-10 text-ink/25" />
          <Cog className="spin-slow absolute left-[48%] top-[45%] h-7 w-7 text-brand [animation-direction:reverse]" />
          <Cpu className="float-y absolute right-[25%] top-[20%] h-6 w-6 text-ink/30" />
        </div>
      );
    case "retail":
      return (
        <div className="grid h-full place-items-center">
          <div className="float-y relative grid h-16 w-16 place-items-center rounded-2xl border border-black/5 bg-white shadow-md">
            <ShoppingCart className="h-7 w-7 text-ink/70" />
            <span className="absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-brand text-[10px] font-bold text-white">3</span>
          </div>
        </div>
      );
    case "auto":
      return (
        <div className="relative h-full w-full">
          <svg viewBox="0 0 200 110" className="absolute inset-0 h-full w-full" fill="none">
            <path d="M10 90 C60 70 70 30 120 40 S180 70 195 20" stroke="#e5e5e5" strokeWidth="3" strokeDasharray="6 6" />
          </svg>
          {[["30%", "45%", "0s"], ["62%", "28%", ".4s"]].map(([l, t, d], i) => (
            <MapPin
              key={i}
              className="absolute h-7 w-7 fill-brand text-brand"
              style={{ left: l, top: t, animation: `pin-drop 2.4s ${d} ease-out infinite` }}
            />
          ))}
        </div>
      );
    case "gaming":
      return (
        <div className="grid h-full place-items-center">
          <div className="flex flex-col items-center gap-1.5">
            <Key k="w" d="0s" />
            <div className="flex gap-1.5">
              <Key k="a" d=".3s" />
              <Key k="s" d=".6s" />
              <Key k="d" d=".9s" />
            </div>
          </div>
        </div>
      );
    case "hospitality":
      return (
        <div className="grid h-full place-items-center">
          <div className="relative h-24 w-24">
            <div className="spin-slow absolute inset-0 rounded-full border-[10px] border-[#ededed] border-t-ink/20" />
            <div className="absolute inset-5 rounded-full bg-white shadow-inner" />
          </div>
        </div>
      );
    default:
      return (
        <div className="grid h-full place-items-center">
          <Box className="float-y h-12 w-12 text-ink/40" />
        </div>
      );
  }
}

function Key({ k, d }: { k: string; d: string }) {
  return (
    <span
      className="grid h-8 w-8 place-items-center rounded-md border border-black/10 bg-white text-xs font-semibold text-ink/70"
      style={{ animation: `key-press 1.6s ${d} infinite` }}
    >
      {k}
    </span>
  );
}

export default function UseCases() {
  return (
    <section data-theme="light" className="relative z-10 bg-white px-6 pb-36 pt-8 text-ink">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <Badge light>Model Serving, Your Way</Badge>
          <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
            <RevealText text={"A flexible solution\nfor diverse use cases"} />
          </h2>
        </div>

        <div className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {USE_CASES.map((u, i) => (
            <FadeUp key={u.title} delay={(i % 3) * 0.1}>
              <div className="group h-36 overflow-hidden rounded-2xl bg-[#f6f6f6] transition group-hover:bg-[#f1f1f1]">
                <Art kind={u.art} />
              </div>
              <h3 className="mt-5 text-base font-semibold">{u.title}</h3>
              <ul className="mt-3 space-y-1.5">
                {u.points.map((p) => (
                  <li key={p} className="flex gap-2 text-xs leading-relaxed text-ink/55">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ink/60" />
                    {p}
                  </li>
                ))}
              </ul>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
