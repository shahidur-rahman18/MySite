"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { BRAND, SECTION, SITE, cap } from "@/lib/site";
import { FadeUp } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionHeading";

// নিচ থেকে কমলা আলো উঠে আসে — স্ক্রলের সাথে আলোটা উপরে ওঠে
export default function Cta() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const glowY = useTransform(scrollYProgress, [0, 1], ["60%", "0%"]);

  return (
    <section id={SECTION.contact} data-theme="dark" className="bg-ink px-4 py-10 md:px-6">
      <div
        ref={ref}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-[#0f0f10] px-6 pt-28 pb-40 text-center"
      >
        <motion.div style={{ y: glowY }} className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%]">
          <div className="absolute inset-x-[-10%] bottom-[-40%] h-full rounded-[50%] bg-[radial-gradient(closest-side,#fff4ec_0%,#ffb27a_22%,#ff5a1f_45%,#7c2d12_70%,transparent_100%)] blur-md" />
        </motion.div>
        <div className="relative">
          <SectionTitle text="Contact us to discuss your project" />
          <FadeUp delay={0.25}>
            <p className="mx-auto mt-5 max-w-md text-sm text-white/55">
              Get in touch with us and explore how {cap(BRAND)} Inference at the Edge can elevate your AI applications.
              Together, let&apos;s explore how we can help you.
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-7 inline-block rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-white/85"
            >
              Talk to an expert
            </a>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
