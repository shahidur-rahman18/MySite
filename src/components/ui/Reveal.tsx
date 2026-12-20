"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

/*
  RevealText: হেডিং-এর শব্দগুলো একটা একটা করে ঝাপসা থেকে পরিষ্কার হয়ে নিচ থেকে উঠে আসে।
  ভিডিওতে প্রায় সব হেডিং এভাবেই আসে।
  play দিলে (true/false) বাইরে থেকে কখন চালু হবে ঠিক করা যায়, না দিলে স্ক্রিনে এলেই চালু হয়।
*/
export function RevealText({
  text,
  className = "",
  delay = 0,
  stagger = 0.07,
  play,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  play?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const on = play === undefined ? inView : play && inView;

  const lines = text.split("\n");
  let idx = 0;
  return (
    <span ref={ref} className={className}>
      {lines.map((line, li) => (
        <span key={li} className="block">
          {line.split(" ").map((w) => {
            const i = idx++;
            return (
              <motion.span
                key={i}
                className="inline-block whitespace-pre"
                initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
                animate={on ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
                transition={{ delay: delay + i * stagger, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                {w + " "}
              </motion.span>
            );
          })}
        </span>
      ))}
    </span>
  );
}

// FadeUp: যেকোনো ব্লক নিচ থেকে আলতো করে উঠে আসে
export function FadeUp({
  children,
  className = "",
  delay = 0,
  y = 30,
  play,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  play?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const on = play === undefined ? inView : play && inView;
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={on ? { opacity: 1, y: 0 } : undefined}
      transition={{ delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// সেকশনের উপরের ছোট পিল-ব্যাজ
export function Badge({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <FadeUp y={12}>
      <span
        className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium ${
          light ? "bg-ink text-white" : "border border-white/10 bg-white/[0.06] text-white/80"
        }`}
      >
        <span className="grid h-4 w-4 place-items-center rounded-full bg-white/15">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
        </span>
        {children}
      </span>
    </FadeUp>
  );
}
