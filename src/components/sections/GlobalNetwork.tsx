"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Globe from "@/components/ui/Globe";
import { FadeUp } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/*
  বড় গ্লোব সেকশন। ভিডিওতে স্ক্রল করলে গ্লোবটা নিচ থেকে উপরে উঠে আসে আর বড় হয়।
  তাই useScroll দিয়ে স্ক্রলের সাথে y আর scale বাঁধা।
*/
export default function GlobalNetwork() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 0.55], [260, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.55], [0.75, 1.05]);

  return (
    <section ref={ref} data-theme="dark" className="relative overflow-hidden bg-ink px-6 pt-28">
      {/* তারা */}
      <div aria-hidden>
        {Array.from({ length: 50 }).map((_, i) => (
          <span
            key={i}
            className="twinkle absolute h-[2px] w-[2px] rounded-full bg-white/70"
            style={{ left: `${(i * 53) % 100}%`, top: `${(i * 29) % 70}%`, animationDelay: `${(i % 9) * 0.35}s` }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <SectionHeading badge="Global Network" title={"A truly global network\nfor lightning-fast inference"} />
        <FadeUp delay={0.3}>
          <p className="mt-5 max-w-md text-sm text-white/50">
            Our global network consists of more than 180 locations, allowing you to serve your models with an average
            latency of 30 ms worldwide.
          </p>
        </FadeUp>
      </div>

      <motion.div style={{ y, scale }} className="relative mx-auto mt-10 -mb-[38%] w-full max-w-[900px]">
        {/* কমলা আভা */}
        <div className="absolute inset-[4%] rounded-full bg-brand/60 blur-[60px]" />
        <div className="absolute inset-[7%] rounded-full bg-gradient-to-b from-[#ff8a4c] to-brand-shadow opacity-70 blur-xl" />
        <Globe className="relative" brightness={8} speed={0.0025} theta={0.3} />
      </motion.div>
    </section>
  );
}
