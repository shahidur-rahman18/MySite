"use client";

import createGlobe from "cobe";
import { useEffect, useRef } from "react";

/*
  ডট দিয়ে বানানো ঘুরন্ত পৃথিবী (WebGL, "cobe" লাইব্রেরি)।
  স্ক্রিনে না থাকলে ঘোরা বন্ধ রাখি, যাতে ফোন গরম না হয়।
*/
const MARKERS: [number, number][] = [
  [23.81, 90.41],
  [51.5, -0.12],
  [40.71, -74.0],
  [35.68, 139.69],
  [1.35, 103.82],
  [52.52, 13.4],
  [-33.86, 151.2],
  [37.77, -122.42],
  [-23.55, -46.63],
  [25.2, 55.27],
  [48.85, 2.35],
  [19.07, 72.87],
  [55.75, 37.62],
  [-26.2, 28.04],
];

export default function Globe({
  className = "",
  theta = 0.25,
  brightness = 6,
  speed = 0.0035,
}: {
  className?: string;
  theta?: number;
  brightness?: number;
  speed?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let phi = 0.6;
    let visible = true;
    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = () => canvas.offsetWidth * dpr;

    let globe: ReturnType<typeof createGlobe> | null = null;
    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: dpr,
        width: size(),
        height: size(),
        phi,
        theta,
        dark: 1,
        diffuse: 1.4,
        mapSamples: 22000,
        mapBrightness: brightness,
        baseColor: [0.16, 0.12, 0.14],
        markerColor: [1, 0.42, 0.15],
        glowColor: [1, 0.38, 0.1],
        markers: MARKERS.map((m) => ({ location: m, size: 0.035 })),
      });
    } catch {
      return; // WebGL না থাকলে চুপচাপ বাদ
    }

    const loop = () => {
      if (visible) {
        phi += speed;
        globe!.update({ phi, width: size(), height: size() });
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    requestAnimationFrame(() => (canvas.style.opacity = "1"));

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      globe?.destroy();
    };
  }, [theta, brightness, speed]);

  return (
    <canvas ref={ref} className={`aspect-square w-full opacity-0 transition-opacity duration-1000 ${className}`} />
  );
}
