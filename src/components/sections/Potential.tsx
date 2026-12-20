// server component: framer-motion-এর "client" এন্ট্রি থেকে motion.* নিলে পুরো ফাইলকে client বানাতে হয় না
import * as motion from "framer-motion/client";
import { Bot, Image as Img, Mic, Type, Lock, ShieldCheck } from "lucide-react";
import { SECTION } from "@/lib/site";
import Globe from "@/components/ui/Globe";
import { FadeUp } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/* ---------- ছোট ছোট সাজসজ্জা ---------- */

// AI আইকনের চারপাশে ঘুরন্ত কক্ষপথ
function Orbit() {
  const items = [Type, Img, Mic, Bot];
  return (
    <div className="relative mx-auto h-56 w-56">
      <div className="absolute inset-0 rounded-full border border-dashed border-white/10" />
      <div className="absolute inset-10 rounded-full border border-white/[0.06]" />
      <div className="spin-slow absolute inset-0">
        {items.map((Icon, i) => {
          const a = (i / items.length) * Math.PI * 2;
          return (
            <span
              key={i}
              className="absolute grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-xl border border-white/10 bg-surface-3 text-white/70"
              style={{ left: `${50 + Math.cos(a) * 50}%`, top: `${50 + Math.sin(a) * 50}%` }}
            >
              <Icon className="h-4 w-4" />
            </span>
          );
        })}
      </div>
      <div className="absolute inset-0 m-auto grid h-20 w-20 place-items-center rounded-2xl border border-white/10 bg-gradient-to-b from-[#2b2b30] to-[#141416] text-xl font-semibold shadow-[0_0_60px_rgba(255,90,31,.35)]">
        AI
      </div>
    </div>
  );
}

// অবজেক্ট স্টোরেজের টাইল গ্রিড, একটা টাইল কমলা হয়ে জ্বলে
function TileGrid() {
  return (
    <div className="grid grid-cols-5 gap-2">
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.span
          key={i}
          className="aspect-square rounded-lg border border-white/[0.06] bg-white/[0.03]"
          animate={
            i === 8
              ? { backgroundColor: ["rgba(255,255,255,.03)", "rgba(255,90,31,.9)", "rgba(255,255,255,.03)"] }
              : undefined
          }
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

// অটোস্কেলিং কার্ডের সার্কিট লাইন
function Circuit() {
  const lines = [
    "M0 30 H140 L170 60 H400",
    "M0 70 H90 L120 100 H400",
    "M0 110 H200 L230 80 H400",
    "M0 150 H60 L90 120 H400",
  ];
  return (
    <svg viewBox="0 0 400 180" className="h-40 w-full" fill="none">
      {lines.map((d, i) => (
        <g key={i}>
          <path d={d} stroke="rgba(255,255,255,.08)" strokeWidth="1.5" />
          <path
            d={d}
            pathLength={1000}
            stroke="#ff6a2f"
            strokeWidth="2"
            strokeLinecap="round"
            className="pulse-path"
            style={{ animationDelay: `${i * 0.7}s` }}
          />
        </g>
      ))}
    </svg>
  );
}

export default function Potential() {
  return (
    <section
      id={SECTION.features}
      data-theme="dark"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-ink px-6 py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading badge="Key features" title={"Unleash your AI\napplication's full potential"} />

        {/* প্রথম সারি: দুইটা বড় কার্ড */}
        <div className="mt-14 grid gap-5 md:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
          <FadeUp className="card-dark relative h-[380px] overflow-hidden p-7">
            <h3 className="text-lg font-semibold">Low-latency global network</h3>
            <p className="mt-2 max-w-sm text-sm text-white/50">
              Minimize model response time with our <span className="text-white">180+ location CDN</span>, providing an
              average global latency of 30 ms.
            </p>
            <div className="absolute -bottom-56 left-1/2 w-[460px] -translate-x-1/2">
              <div className="absolute inset-10 rounded-full bg-brand/25 blur-3xl" />
              <Globe brightness={4} />
            </div>
          </FadeUp>

          <FadeUp delay={0.1} className="card-dark relative h-[380px] overflow-hidden p-7">
            <div className="mt-2">
              <Orbit />
            </div>
            <h3 className="mt-6 text-lg font-semibold">Single end-point for all AI tasks</h3>
            <p className="mt-2 text-sm text-white/50">
              Our end-point integrates seamlessly into your applications, offering ease of use and flexibility.
            </p>
          </FadeUp>
        </div>

        {/* দ্বিতীয় সারি: তিনটা কার্ড */}
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          <FadeUp className="card-dark relative h-[300px] overflow-hidden p-7">
            <h3 className="text-lg font-semibold">Data privacy and security</h3>
            <p className="mt-2 text-sm text-white/50">
              Use pre-trained foundational models from the Model Hub or your own trained models.
            </p>
            <div className="absolute -right-10 -bottom-16 grid h-56 w-56 place-items-center rounded-full border border-white/5">
              <div className="absolute inset-8 rounded-full border border-white/[0.06]" />
              <div className="float-y grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-b from-brand-light to-brand-deep shadow-[0_0_50px_rgba(255,90,31,.6)]">
                <ShieldCheck className="h-8 w-8 text-white" />
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.1} className="card-dark h-[300px] p-7">
            <h3 className="text-lg font-semibold">Unlimited object storage</h3>
            <p className="mt-2 text-sm text-white/50">
              Use scalable <span className="text-white">S3-compatible</span> cloud storage that grows with your needs.
            </p>
            <div className="mt-6">
              <TileGrid />
            </div>
          </FadeUp>

          <FadeUp delay={0.2} className="card-dark h-[300px] p-7">
            <h3 className="text-lg font-semibold">Pre-trained and custom ML models</h3>
            <p className="mt-2 text-sm text-white/50">Use open-source models from the Model Hub or deploy your own.</p>
            <div className="mt-6 flex flex-col gap-3">
              {["Open-source models", "Your custom model", "Fine-tuned LLM"].map((m, i) => (
                <motion.div
                  key={m}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.15 }}
                  className={`flex items-center gap-3 rounded-full border px-3 py-2 text-xs ${i === 0 ? "border-brand/40 bg-brand/10 text-white" : "border-white/10 bg-white/[0.03] text-white/60"}`}
                >
                  <span className={`h-5 w-5 rounded-full ${i === 0 ? "bg-brand" : "bg-white/15"}`} />
                  {m}
                </motion.div>
              ))}
            </div>
          </FadeUp>
        </div>

        {/* তৃতীয় সারি */}
        <div className="mt-5 grid gap-5 md:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
          <FadeUp className="card-dark h-[300px] p-7">
            <h3 className="text-lg font-semibold">Model autoscaling</h3>
            <p className="mt-2 max-w-sm text-sm text-white/50">
              Set up autoscaling to handle load spikes. Use and pay for only the resources your model requires.
            </p>
            <div className="mt-4">
              <Circuit />
            </div>
          </FadeUp>
          <FadeUp delay={0.1} className="card-dark relative h-[300px] overflow-hidden p-7">
            <h3 className="text-lg font-semibold">NVIDIA L40S GPUs</h3>
            <p className="mt-2 text-sm text-white/50">
              Boost model performance with the NVIDIA L40S, optimized for AI inference.
            </p>
            <div className="absolute bottom-7 left-7 grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-b from-brand-light to-brand-deep text-xs font-bold tracking-wider shadow-[0_0_60px_rgba(255,90,31,.5)]">
              GPU
            </div>
            <div className="absolute right-6 bottom-6 w-40 rounded-xl border border-white/10 bg-black/40 p-3 font-mono text-[10px] leading-5 text-white/40">
              <div>
                <span className="text-brand">$</span> deploy model
              </div>
              <div>
                region: <span className="text-white/70">auto</span>
              </div>
              <div>
                gpu: <span className="text-white/70">L40S</span>
              </div>
              <div className="flex items-center gap-1">
                <Lock className="h-3 w-3" /> secure
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
