"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Globe2 } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/site";
import { Logo, LogoBadge } from "./Logo";
import { useReady } from "./Providers";

/*
  ভিডিওতে নেভবারের দুইটা রূপ:
  ক) একদম উপরে: পুরো চওড়া হেডার (বামে লোগো, ডানে মেনু) + তার উপরে পাতলা অফার-বার
  খ) একটু স্ক্রল করলেই: মাঝখানে ভাসমান গোল "পিল" নেভবার, ডানে "Sign up for free"
  আর সাদা সেকশনের উপর গেলে পিলটা সাদা হয়ে যায়, কালো সেকশনে কালো।
*/
export default function Navbar() {
  const ready = useReady();
  const [scrolled, setScrolled] = useState(false);
  const [light, setLight] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      // নেভবারের ঠিক নিচে কোন সেকশন আছে দেখে রঙ ঠিক করি
      const secs = document.querySelectorAll<HTMLElement>("[data-theme]");
      let theme = "dark";
      secs.forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top <= 40 && r.bottom > 40) theme = s.dataset.theme || "dark";
      });
      setLight(theme === "light");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ক) উপরের হেডার */}
      <div className="absolute inset-x-0 top-0 z-40">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between border-b border-white/5 px-6 py-2.5 text-xs text-white/70 md:px-10"
        >
          <a href="#" className="flex items-center gap-2 hover:text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            GPU AI/ML Apps today! Nvidia A100s &amp; H100s for €1.3/h
            <span className="grid h-5 w-5 place-items-center rounded-full bg-white/10">
              <ArrowRight className="h-3 w-3" />
            </span>
          </a>
          <div className="hidden items-center gap-5 sm:flex">
            <a href="#" className="hover:text-white">Contact us</a>
            <a href="#" className="hover:text-white">Login</a>
            <span className="flex items-center gap-1"><Globe2 className="h-3.5 w-3.5" /> EN</span>
          </div>
        </motion.div>

        <div className="flex items-center justify-between px-6 py-5 md:px-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={ready ? { opacity: 1, x: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <Logo />
          </motion.div>
          <nav className="hidden items-center gap-8 text-sm text-white/85 lg:flex">
            {NAV.map((n, i) => (
              <motion.a
                key={n.label}
                href="#"
                className="flex items-center gap-1 hover:text-white"
                initial={{ opacity: 0, y: -12 }}
                animate={ready ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
              >
                {n.label}
                {n.dropdown && <ChevronDown className="h-3.5 w-3.5 opacity-70" />}
              </motion.a>
            ))}
          </nav>
        </div>
      </div>

      {/* খ) ভাসমান পিল নেভবার */}
      <AnimatePresence>
        {scrolled && (
          <motion.header
            key="pill"
            initial={{ y: -80, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -80, opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
          >
            <div
              className={`flex items-center gap-1 rounded-full p-1.5 pr-1.5 shadow-2xl backdrop-blur-xl transition-colors duration-500 ${
                light
                  ? "border border-black/5 bg-white/85 text-ink shadow-black/10"
                  : "border border-white/10 bg-[#1a1a1d]/85 text-white shadow-black/50"
              }`}
            >
              <LogoBadge />
              <nav className="hidden items-center md:flex">
                {NAV.map((n) => (
                  <a
                    key={n.label}
                    href="#"
                    className={`flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${
                      light ? "hover:bg-black/5" : "hover:bg-white/10"
                    }`}
                  >
                    {n.label}
                    {n.dropdown && <ChevronDown className="h-3 w-3 opacity-60" />}
                  </a>
                ))}
              </nav>
              <a
                href="#"
                className={`ml-1 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors duration-500 ${
                  light ? "bg-ink text-white" : "bg-white text-ink"
                }`}
              >
                Sign up for free
              </a>
            </div>
          </motion.header>
        )}
      </AnimatePresence>
    </>
  );
}
