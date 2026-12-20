"use client";

import { motion } from "framer-motion";
import { Bot, Boxes, Cpu, Sparkles, Mic, ImageIcon } from "lucide-react";
import { useReady } from "@/components/layout/Providers";
import { RevealText } from "@/components/ui/Reveal";
import { SECTION } from "@/lib/site";

// চিপ থেকে বের হওয়া সার্কিট লাইনগুলো (SVG path)
const LEFT_PATHS = [
  "M540 150 H420 L380 110 H60",
  "M540 175 H360 L330 205 H130",
  "M540 200 H440 L400 240 H40",
  "M540 225 H470 L440 290 H220",
];
const RIGHT_PATHS = [
  "M660 150 H780 L820 110 H1140",
  "M660 175 H840 L870 205 H1070",
  "M660 200 H760 L800 240 H1160",
  "M660 225 H730 L760 290 H980",
];
const DOWN_PATHS = ["M575 260 V360", "M600 260 V360", "M625 260 V360"];

function FloatIcon({ children, className, delay }: { children: React.ReactNode; className: string; delay: number }) {
  const ready = useReady();
  return (
    <motion.div
      className={`absolute ${className}`}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={ready ? { opacity: 1, scale: 1 } : undefined}
      transition={{ delay, duration: 0.6, ease: "backOut" }}
    >
      <div
        className="float-y grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-gradient-to-b from-[#26262a] to-surface-2 text-white/80 shadow-[0_10px_30px_rgba(0,0,0,.6)]"
        style={{ animationDelay: `${delay}s` }}
      >
        {children}
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const ready = useReady();
  const base = 0.15; // লোডার শেষে কত দেরিতে শুরু হবে

  return (
    <section data-theme="dark" className="relative min-h-[100svh] overflow-hidden bg-ink">
      {/* পেছনের গ্রিড */}
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      {/* উপরের ডান কোণ থেকে আসা কমলা আলোর রশ্মি */}
      <div className="pointer-events-none absolute -top-40 -right-40 h-[620px] w-[620px]">
        <div className="beam absolute top-48 right-24 h-[90px] w-[700px] origin-right rounded-full bg-gradient-to-l from-brand via-brand/50 to-transparent blur-2xl" />
        <div className="absolute top-40 right-40 h-60 w-60 rounded-full bg-brand/40 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 pt-44 text-center md:pt-52">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ delay: base, duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs text-white/75"
        >
          <Sparkles className="h-3.5 w-3.5 text-brand" /> Beta release
        </motion.span>

        <h1 className="bg-gradient-to-b from-white to-white/55 bg-clip-text text-5xl font-semibold tracking-tight text-transparent md:text-7xl lg:text-[86px] lg:leading-[1.02]">
          <RevealText text="Inference at the Edge" play={ready} delay={base + 0.1} stagger={0.12} />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
          animate={ready ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
          transition={{ delay: base + 0.65, duration: 0.8 }}
          className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/55"
        >
          Boost your AI application&apos;s speed and efficiency globally by bringing inference closer to your users.
          Enjoy customization and cost-efficiency for a best-in-class inference experience.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ delay: base + 0.85, duration: 0.7 }}
          className="mt-8 flex items-center gap-3"
        >
          <a
            href={`#${SECTION.pricing}`}
            className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(255,90,31,.45)] transition hover:bg-brand-dark"
          >
            Get started
          </a>
          <a
            href={`#${SECTION.contact}`}
            className="rounded-full border border-white/10 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white/90 transition hover:bg-white/10"
          >
            Book a demo
          </a>
        </motion.div>
      </div>

      {/* AI চিপ + সার্কিট */}
      <div className="relative z-10 mx-auto mt-16 h-[360px] w-full max-w-[1200px]">
        <svg viewBox="0 0 1200 360" className="absolute inset-0 h-full w-full" fill="none">
          {[...LEFT_PATHS, ...RIGHT_PATHS, ...DOWN_PATHS].map((d, i) => (
            <g key={i}>
              <motion.path
                d={d}
                stroke="rgba(255,255,255,0.09)"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                animate={ready ? { pathLength: 1 } : undefined}
                transition={{ delay: base + 1 + i * 0.05, duration: 1.2, ease: "easeInOut" }}
              />
              {ready && (
                <path
                  d={d}
                  pathLength={1000}
                  stroke="url(#pulse)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="pulse-path"
                  style={{ animationDelay: `${2 + (i % 5) * 0.55}s`, animationDuration: `${2.6 + (i % 3) * 0.6}s` }}
                />
              )}
            </g>
          ))}
          <defs>
            <linearGradient id="pulse" x1="0" x2="1">
              <stop offset="0" stopColor="#ff5a1f" stopOpacity="0" />
              <stop offset="0.5" stopColor="#ff7a3d" />
              <stop offset="1" stopColor="#ffb38a" />
            </linearGradient>
          </defs>
        </svg>

        {/* মাঝখানের চিপ */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.85 }}
          animate={ready ? { opacity: 1, y: 0, scale: 1 } : undefined}
          transition={{ delay: base + 0.9, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-[100px] left-1/2 -translate-x-1/2"
        >
          <div className="relative grid h-[160px] w-[120px] place-items-center rounded-[22px] border border-white/10 bg-gradient-to-b from-[#2a2a2e] to-ink-2 shadow-[0_0_80px_rgba(255,90,31,.18)]">
            <div className="absolute inset-2 rounded-[16px] border border-white/5" />
            <span className="text-3xl font-semibold text-white/85">AI</span>
            {/* দুই পাশের পিন */}
            {[0, 1, 2, 3].map((p) => (
              <span
                key={"l" + p}
                className="absolute -left-2 h-1 w-2 rounded-l bg-white/25"
                style={{ top: 40 + p * 25 }}
              />
            ))}
            {[0, 1, 2, 3].map((p) => (
              <span
                key={"r" + p}
                className="absolute -right-2 h-1 w-2 rounded-r bg-white/25"
                style={{ top: 40 + p * 25 }}
              />
            ))}
          </div>
        </motion.div>

        {/* চারপাশে ভাসমান আইকন */}
        <FloatIcon className="top-[70px] left-[3%] hidden md:block" delay={base + 1.4}>
          <Bot className="h-6 w-6" />
        </FloatIcon>
        <FloatIcon className="top-[220px] left-[9%] hidden md:block" delay={base + 1.6}>
          <Boxes className="h-6 w-6" />
        </FloatIcon>
        <FloatIcon className="top-[10px] left-[20%] hidden lg:block" delay={base + 1.8}>
          <Mic className="h-6 w-6" />
        </FloatIcon>
        <FloatIcon className="top-[70px] right-[3%] hidden md:block" delay={base + 1.5}>
          <ImageIcon className="h-6 w-6" />
        </FloatIcon>
        <FloatIcon className="top-[230px] right-[10%] hidden md:block" delay={base + 1.7}>
          <Cpu className="h-6 w-6" />
        </FloatIcon>
        <FloatIcon className="top-[10px] right-[21%] hidden lg:block" delay={base + 1.9}>
          <Sparkles className="h-6 w-6" />
        </FloatIcon>
      </div>

      {/* নিচে কালো ফেড */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
    </section>
  );
}
