"use client";

import { ArrowRight } from "lucide-react";

// ফুটারের ইমেইল ফর্ম — শুধু এটুকুতেই ব্রাউজারের JavaScript লাগে, তাই আলাদা client component
export default function SubscribeForm() {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="flex w-full items-center rounded-full border border-white/10 bg-white/[0.04] py-1.5 pr-1.5 pl-4 md:w-72"
    >
      <label htmlFor="subscribe-email" className="sr-only">
        Email address
      </label>
      <input
        id="subscribe-email"
        type="email"
        required
        autoComplete="email"
        placeholder="Enter your email"
        className="flex-1 bg-transparent text-xs outline-none placeholder:text-white/35"
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className="grid h-7 w-7 place-items-center rounded-full bg-white text-ink"
      >
        <ArrowRight className="h-3.5 w-3.5" aria-hidden />
      </button>
    </form>
  );
}
