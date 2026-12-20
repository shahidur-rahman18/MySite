"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Lenis from "lenis";
import Loader from "./Loader";

// "ready" = লোডার শেষ হয়েছে কি না। হিরোর অ্যানিমেশন এটার জন্য অপেক্ষা করে।
const ReadyCtx = createContext(false);
export const useReady = () => useContext(ReadyCtx);

export default function Providers({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);

  // মসৃণ স্ক্রল (ভিডিওর মতো smooth scrolling)
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    if (!ready) lenis.stop();
    else lenis.start();
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, [ready]);

  return (
    <ReadyCtx.Provider value={ready}>
      {!ready && <Loader onDone={() => setReady(true)} />}
      {children}
    </ReadyCtx.Provider>
  );
}
