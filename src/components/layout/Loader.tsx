"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { BRAND } from "@/lib/site";
import { LogoMark } from "@/components/ui/Logo";

/*
  ভিডিওর শুরুর লোডার, ধাপে ধাপে:
  ১) মাঝখানে সাদা ডট → আংটি হয়ে বড় হয়
  ২) আংটিটা ঘুরে লোগো-চিহ্ন হয়ে যায়
  ৩) পাশে ব্র্যান্ডের অক্ষরগুলো একটা একটা করে আসে
  ৪) পুরো কালো পর্দাটা উপরে উঠে যায়, নিচে সাইট দেখা যায়
*/
export default function Loader({ onDone }: { onDone: () => void }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    // এই সেশনে আগে দেখা হলে CSS লোডারটা লুকিয়ে রাখে — তখন স্ক্রলও আটকাই না
    if (!html.classList.contains("loader-seen")) html.style.overflow = "hidden";
    const t1 = setTimeout(() => setLeaving(true), 2500);
    const t2 = setTimeout(onDone, 3300);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      html.style.overflow = "";
    };
  }, [onDone]);

  return (
    <motion.div
      data-loader
      aria-hidden
      className="fixed inset-0 z-[100] flex items-center justify-center bg-card"
      initial={{ y: 0 }}
      animate={leaving ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="flex items-center gap-4">
        {/* ডট → আংটি → লোগো */}
        <div className="relative h-16 w-16">
          <motion.span
            className="absolute inset-0 m-auto rounded-full border-white"
            initial={{ width: 10, height: 10, borderWidth: 5, opacity: 1 }}
            animate={{ width: 56, height: 56, borderWidth: 6, opacity: [1, 1, 0] }}
            transition={{ duration: 0.9, times: [0, 0.8, 1], ease: "easeOut" }}
          />
          <motion.span
            className="absolute inset-0 grid place-items-center text-white"
            initial={{ rotate: -180, scale: 0.6, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            transition={{ delay: 0.75, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <LogoMark className="h-16 w-16" />
          </motion.span>
        </div>

        {/* অক্ষর একটা একটা করে */}
        <div className="flex overflow-hidden text-6xl font-bold tracking-[0.08em] text-white">
          {BRAND.split("").map((ch, i) => (
            <motion.span
              key={i}
              initial={{ x: -30, opacity: 0, filter: "blur(6px)" }}
              animate={{ x: 0, opacity: 1, filter: "blur(0px)" }}
              transition={{ delay: 1.3 + i * 0.09, duration: 0.5, ease: "easeOut" }}
            >
              {ch}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
