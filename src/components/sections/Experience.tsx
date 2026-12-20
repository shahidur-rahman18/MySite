"use client";

import { motion } from "framer-motion";
import { ArrowUp, ImageIcon, MessageSquareText, Mic, UserRound, Zap } from "lucide-react";
import { useState } from "react";
import { BRAND, cap } from "@/lib/site";
import { FadeUp } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionHeading";

// মডেল-লোগোর জায়গায় রঙিন অক্ষর-চিপ (আসল কোম্পানির লোগো ব্যবহার করিনি)
const MODELS = [
  { t: "S", c: "#7c3aed" },
  { t: "◐", c: "#ff5a1f" },
  { t: "◎", c: "#a855f7" },
  { t: "M", c: "#ea4335" },
  { t: "▦", c: "#16a34a" },
  { t: "▲", c: "#2563eb" },
  { t: "◉", c: "#f97316" },
  { t: "■", c: "#f59e0b" },
];

const OPTIONS = [
  { title: "Text Generate", icon: MessageSquareText, c: "#16a34a" },
  { title: "Generate Image", icon: ImageIcon, c: "#f59e0b" },
  { title: "Avatar Generate", icon: UserRound, c: "#2563eb" },
  { title: "Speech recognition", icon: Mic, c: "#db2777" },
];

function Dots({ flip = false }: { flip?: boolean }) {
  return (
    <div className={`hidden items-center gap-2 md:flex ${flip ? "flex-row-reverse" : ""}`}>
      {[0.15, 0.25, 0.4, 0.6].map((o, i) => (
        <span key={i} className="h-1.5 w-1.5 rounded-full bg-ink" style={{ opacity: o }} />
      ))}
    </div>
  );
}

export default function Experience() {
  const [active, setActive] = useState(1);
  return (
    <section data-theme="light" className="relative z-10 -mt-10 rounded-t-[40px] bg-white px-6 py-28 text-ink">
      <div className="absolute inset-x-0 top-0 h-64 rounded-t-[40px] bg-gradient-to-b from-[#fff3ea] to-transparent" />
      <div className="relative mx-auto max-w-5xl">
        <div className="flex items-center justify-center gap-8 text-center">
          <Dots />
          <SectionTitle text="Experience it now" />
          <Dots flip />
        </div>
        <FadeUp delay={0.2}>
          <p className="mx-auto mt-4 max-w-xs text-center text-sm text-ink/50">
            Try {cap(BRAND)} Inference at the Edge for yourself using our playground.
          </p>
        </FadeUp>

        <div className="mt-6 flex justify-center gap-2">
          {MODELS.map((m, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 10, scale: 0.7 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.06, type: "spring", stiffness: 300 }}
              className="grid h-7 w-7 place-items-center rounded-lg border border-black/5 bg-white text-[11px] font-bold shadow-sm"
              style={{ color: m.c }}
            >
              {m.t}
            </motion.span>
          ))}
        </div>

        {/* প্লেগ্রাউন্ড কার্ড */}
        <FadeUp
          delay={0.15}
          className="mt-12 overflow-hidden rounded-[28px] border border-black/[0.06] bg-white p-8 shadow-[0_30px_80px_-20px_rgba(0,0,0,.15)] md:p-12"
        >
          <div className="relative mx-auto flex h-52 w-full max-w-md items-end justify-center overflow-hidden">
            <motion.div
              initial={{ y: 80, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -bottom-40 h-80 w-80 rounded-full bg-gradient-to-b from-[#cfe3f5] via-[#f4efe6] to-white"
            />
            <div className="relative flex flex-col items-center pb-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-white shadow-lg shadow-brand/40">
                <Zap className="h-4 w-4" />
              </span>
              <h3 className="mt-4 text-2xl font-semibold">Discover the AI Realm</h3>
            </div>
          </div>

          <div className="mt-10 grid gap-x-10 gap-y-6 md:grid-cols-2">
            {OPTIONS.map((o, i) => (
              <button
                key={o.title}
                type="button"
                aria-pressed={active === i}
                onClick={() => setActive(i)}
                className={`flex items-start gap-3 rounded-2xl p-3 text-left transition ${active === i ? "bg-[#f6f5f3]" : "hover:bg-[#faf9f8]"}`}
              >
                <span
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-lg"
                  style={{ background: o.c + "1f", color: o.c }}
                >
                  <o.icon className="h-4 w-4" aria-hidden />
                </span>
                <span>
                  <span className="block text-sm font-semibold">{o.title}</span>
                  <span className="mt-0.5 block text-xs text-ink/45">
                    A white rabbit on a black Harley-Davidson riding down a desert road.
                  </span>
                </span>
              </button>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-3 rounded-full border border-black/[0.08] bg-[#fafafa] py-2 pr-2 pl-5">
            <label htmlFor="playground-prompt" className="sr-only">
              Prompt
            </label>
            <input
              id="playground-prompt"
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-ink/40"
              placeholder="A white rabbit on a black Harley-Davidson riding down a desert road"
            />
            <button
              type="button"
              aria-label="Send prompt"
              className="grid h-9 w-9 place-items-center rounded-full bg-ink text-white transition hover:bg-brand"
            >
              <ArrowUp className="h-4 w-4" aria-hidden />
            </button>
          </div>
          <p className="mt-4 text-center text-[11px] text-ink/40">
            Free Beta | {cap(BRAND)} Inference — the playground uses a limited demo model and may produce inaccurate
            results.
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
