"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { FAQ, SECTION } from "@/lib/site";
import { FadeUp } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionHeading";

// অ্যাকর্ডিয়ন: একবারে একটা প্রশ্ন খোলা থাকে, খোলা/বন্ধ হওয়ার সময় উচ্চতা মসৃণভাবে বদলায়
export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id={SECTION.faq} data-theme="dark" className="bg-ink px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionTitle text="Frequently asked questions" className="text-center" />
        <div className="mt-12 space-y-3">
          {FAQ.map((f, i) => {
            const isOpen = open === i;
            return (
              <FadeUp key={f.q} delay={i * 0.07}>
                <div
                  className={`rounded-2xl border transition-colors ${isOpen ? "border-white/10 bg-surface-2" : "border-transparent"}`}
                >
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center gap-4 px-5 py-5 text-left"
                  >
                    <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
                      <ChevronDown className="h-4 w-4 text-white/70" />
                    </motion.span>
                    <span className="text-sm font-medium md:text-[15px]">{f.q}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        id={`faq-a-${i}`}
                        role="region"
                        aria-labelledby={`faq-q-${i}`}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 pl-[52px] text-sm leading-relaxed text-white/50">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                {!isOpen && <div className="mx-5 h-px bg-white/[0.06]" />}
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
