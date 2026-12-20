import { Image as Img, Mic, Type, ScanEye, Languages, Code2, Volume2, Smile } from "lucide-react";
import { AI_TAGS_ROW1, AI_TAGS_ROW2, BRAND, cap } from "@/lib/site";
import { FadeUp, RevealText } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ICONS = [Type, Img, Mic, ScanEye, Languages, Code2, Volume2, Smile];
const COLORS = ["#ff5a1f", "#7c5cff", "#16a34a", "#0ea5e9", "#f59e0b", "#ec4899"];

function Tag({ label, i }: { label: string; i: number }) {
  const Icon = ICONS[i % ICONS.length];
  return (
    <span className="flex shrink-0 items-center gap-2 rounded-full border border-black/[0.06] bg-white px-3.5 py-2 text-[13px] font-medium text-ink/80 shadow-sm">
      <span
        className="grid h-5 w-5 place-items-center rounded-md"
        style={{ background: COLORS[i % COLORS.length] + "22", color: COLORS[i % COLORS.length] }}
      >
        <Icon className="h-3 w-3" aria-hidden />
      </span>
      {label}
    </span>
  );
}

// তারার মতো ছোট ছোট বিন্দু (কমলা কার্ডের ভেতরে)
const STARS = Array.from({ length: 40 }, (_, i) => ({
  x: (i * 37) % 100,
  y: (i * 61) % 100,
  d: (i % 7) * 0.4,
  s: i % 3 === 0 ? 2 : 1,
}));

export default function Faster() {
  return (
    <section data-theme="light" className="relative z-10 -mt-10 rounded-t-[40px] bg-paper px-6 py-28 text-ink">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          light
          badge="Inference at the Edge"
          title={"Use AI faster and more\nefficiently right on your device!"}
        />

        <div className="mt-14 grid gap-5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)]">
          {/* বাম: কমলা-কালো তারার কার্ড */}
          <FadeUp className="relative min-h-[440px] overflow-hidden rounded-[24px] bg-[#120806] p-7">
            <div className="absolute -top-24 -left-20 h-[420px] w-[420px] rotate-[-25deg] rounded-full bg-gradient-to-br from-brand via-brand-deep to-transparent opacity-80 blur-3xl" />
            <div className="absolute top-10 left-10 h-[3px] w-[340px] rotate-[35deg] bg-gradient-to-r from-transparent via-orange-200/70 to-transparent blur-[2px]" />
            {STARS.map((s, i) => (
              <span
                key={i}
                className="twinkle absolute rounded-full bg-orange-100"
                style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, animationDelay: `${s.d}s` }}
              />
            ))}
            <p className="absolute right-7 bottom-7 left-7 text-xl leading-snug font-semibold text-white">
              <RevealText
                text={`Try ${cap(BRAND)} Inference At The Edge: Speed Up AI, Reduce Latency.`}
                stagger={0.05}
              />
            </p>
          </FadeUp>

          {/* ডান: লেখা + চলমান ট্যাগ */}
          <div className="flex min-w-0 flex-col gap-5">
            <FadeUp delay={0.1} className="card-light p-8">
              <h3 className="max-w-lg text-2xl leading-snug font-semibold">
                {cap(BRAND)} Inference at the Edge reduces the latency of your ML model output and improves the
                performance of AI-enabled applications.
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/55">
                It&apos;s particularly useful for AI apps that need immediate processing and minimal delay, like
                generative AI and real-time object detection.
              </p>
            </FadeUp>

            <FadeUp delay={0.2} className="card-light relative flex-1 overflow-hidden py-8">
              <div className="flex flex-col gap-4 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
                <div className="marquee-left flex w-max gap-3">
                  {[...AI_TAGS_ROW1, ...AI_TAGS_ROW1].map((t, i) => (
                    <Tag key={i} label={t} i={i} />
                  ))}
                </div>
                <div className="marquee-right flex w-max gap-3">
                  {[...AI_TAGS_ROW2, ...AI_TAGS_ROW2].map((t, i) => (
                    <Tag key={i} label={t} i={i + 3} />
                  ))}
                </div>
                <div className="marquee-left flex w-max gap-3 [animation-duration:36s]">
                  {[...AI_TAGS_ROW1, ...AI_TAGS_ROW1].reverse().map((t, i) => (
                    <Tag key={i} label={t} i={i + 5} />
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
