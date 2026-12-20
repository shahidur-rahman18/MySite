"use client";

import { ChevronLeft, ChevronRight, Cpu, HardDrive, MemoryStick, Sparkles } from "lucide-react";
import { useRef } from "react";
import { PRICING, SECTION } from "@/lib/site";
import { FadeUp } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionHeading";

const SPEC_ICONS = [Cpu, MemoryStick, HardDrive, Sparkles];

export default function Pricing() {
  const track = useRef<HTMLDivElement>(null);
  const go = (dir: number) => track.current?.scrollBy({ left: dir * 340, behavior: "smooth" });

  return (
    <section
      id={SECTION.pricing}
      data-theme="dark"
      className="relative z-10 -mt-10 overflow-hidden rounded-t-[40px] bg-ink px-6 py-28"
    >
      <div className="absolute top-0 left-1/2 h-60 w-[700px] -translate-x-1/2 rounded-full bg-brand/10 blur-[100px]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <FadeUp y={10} className="flex gap-1.5">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous plans"
              className="grid h-7 w-7 place-items-center rounded-full border border-white/10 bg-white/5 hover:bg-white/15"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next plans"
              className="grid h-7 w-7 place-items-center rounded-full border border-white/10 bg-white/5 hover:bg-white/15"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </FadeUp>
          <SectionTitle text={"Use dedicated GPUs to scale custom\nmodels and production apps"} className="mt-5" />
        </div>

        <div ref={track} className="no-scrollbar mt-14 flex snap-x gap-5 overflow-x-auto pb-4">
          {PRICING.map((p, i) => (
            <FadeUp key={p.name} delay={i * 0.1} className="w-[300px] shrink-0 snap-start md:w-[330px]">
              <div
                className={`relative h-full overflow-hidden rounded-[22px] border p-7 transition hover:-translate-y-1 ${
                  p.highlight
                    ? "border-brand/40 bg-gradient-to-b from-[#241612] to-[#141416]"
                    : "border-white/10 bg-gradient-to-b from-surface to-ink-2"
                }`}
              >
                {p.highlight && (
                  <div className="absolute -top-20 left-1/2 h-40 w-60 -translate-x-1/2 rounded-full bg-brand/30 blur-3xl" />
                )}
                <p className="relative text-center text-xs text-white/60">{p.name}</p>
                <p className="relative mt-3 text-center">
                  <span className="text-4xl font-semibold">{p.price}</span>
                  <span className="ml-1 text-xs text-white/40">/ hour</span>
                </p>
                <ul className="relative mt-7 space-y-3.5">
                  {p.specs.map((s, j) => {
                    const Icon = SPEC_ICONS[j];
                    return (
                      <li key={s} className="flex items-center gap-3 text-xs text-white/60">
                        <Icon className="h-3.5 w-3.5 text-white/40" />
                        {s}
                      </li>
                    );
                  })}
                </ul>
                <a
                  href={`#${SECTION.contact}`}
                  className={`relative mt-8 block rounded-full py-3 text-center text-sm font-semibold transition ${
                    p.highlight
                      ? "bg-brand text-white shadow-[0_8px_30px_rgba(255,90,31,.4)] hover:bg-brand-dark"
                      : "border border-white/10 bg-white/5 hover:bg-white/10"
                  }`}
                >
                  Order Now
                </a>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.2}>
          <p className="mt-8 text-center text-xs text-white/60">
            Storage (Find volume/container disk): €0.00 EUR per GB per month
          </p>
          <p className="mx-auto mt-2 max-w-xl text-center text-[11px] text-white/35">
            During the beta testing period, inference is free. Prices shown are for illustration only and may change.
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
