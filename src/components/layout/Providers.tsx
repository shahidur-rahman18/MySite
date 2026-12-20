"use client";

import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import Loader from "./Loader";

import { LOADER_SEEN_KEY } from "@/lib/constants";

// "ready" = লোডার শেষ হয়েছে কি না। হিরোর অ্যানিমেশন এটার জন্য অপেক্ষা করে।
const ReadyCtx = createContext(false);
export const useReady = () => useContext(ReadyCtx);

export default function Providers({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // লোডার প্রতি সেশনে একবারই দেখাই — আগে দেখা হয়ে থাকলে সাথে সাথে ready
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(LOADER_SEEN_KEY) === "1";
      sessionStorage.setItem(LOADER_SEEN_KEY, "1");
    } catch {
      // private mode-এ sessionStorage না থাকলে প্রতিবার লোডার দেখাবে, সমস্যা নেই
    }
    if (seen) setReady(true);
  }, []);

  // মসৃণ স্ক্রল — একটাই Lenis, শুধু start/stop করি। "কম অ্যানিমেশন" চাইলে Lenis চালাই না।
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -90 } });
    lenisRef.current = lenis;
    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (ready) lenisRef.current?.start();
    else lenisRef.current?.stop();
  }, [ready]);

  const handleDone = useCallback(() => setReady(true), []);

  return (
    <MotionConfig reducedMotion="user">
      <ReadyCtx.Provider value={ready}>
        {!ready && <Loader onDone={handleDone} />}
        {children}
      </ReadyCtx.Provider>
    </MotionConfig>
  );
}
