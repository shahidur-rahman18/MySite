"use client";

import { ArrowRight, Boxes, Container, Cpu, Database, Microchip, Zap } from "lucide-react";
import { BRAND, PRODUCTS, cap } from "@/lib/site";
import { FadeUp, RevealText } from "../Reveal";

const ICONS = [Cpu, Microchip, Container, Zap, Boxes, Database];

export default function Products() {
  return (
    <section data-theme="dark" className="bg-ink px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-4xl font-semibold tracking-tight md:text-5xl">
          <RevealText text={`Try other ${cap(BRAND)} products`} />
        </h2>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p, i) => {
            const Icon = ICONS[i];
            return (
              <FadeUp key={p.title} delay={(i % 3) * 0.1}>
                <a href="#" className="card-dark group block h-full p-7 transition hover:border-white/15">
                  <span className="relative grid h-10 w-10 place-items-center">
                    <span className="absolute inset-0 rounded-full bg-brand/30 blur-lg transition group-hover:bg-brand/60" />
                    <span className="relative grid h-9 w-9 place-items-center rounded-full bg-gradient-to-b from-[#3a1d12] to-[#1c0f0a] text-brand">
                      <Icon className="h-4 w-4" />
                    </span>
                  </span>
                  <h3 className="mt-6 text-sm font-semibold">{p.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/45">{p.text}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium">
                    Learn More <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </span>
                </a>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
