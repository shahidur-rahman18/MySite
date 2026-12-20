import { AtSign, Camera, Globe, Mail, MessageCircle, Rss } from "lucide-react";
import { BRAND, FOOTER_COLS, SITE, cap } from "@/lib/site";
import { Logo } from "@/components/ui/Logo";
import { FadeUp } from "@/components/ui/Reveal";
import SubscribeForm from "./SubscribeForm";

const SOCIALS = [
  { icon: Globe, label: "Website" },
  { icon: AtSign, label: "Threads" },
  { icon: MessageCircle, label: "Community chat" },
  { icon: Camera, label: "Instagram" },
  { icon: Rss, label: "Blog RSS feed" },
  { icon: Mail, label: "Email us", href: `mailto:${SITE.email}` },
];

export default function Footer() {
  return (
    <footer data-theme="dark" className="relative overflow-hidden bg-ink px-6 pt-20 pb-10">
      {/* উপরের ডানে হালকা কমলা রশ্মি */}
      <div className="pointer-events-none absolute top-0 right-0 h-40 w-[500px] rotate-[-12deg] bg-gradient-to-l from-brand/30 to-transparent blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          <FadeUp>
            <Logo />
            <p className="mt-5 max-w-xs text-xs leading-relaxed text-white/45">
              {cap(BRAND)} provides high-performance, low-latency international cloud and edge solutions for businesses
              of any size.
            </p>
            <div className="mt-6 grid w-max grid-cols-4 gap-3 text-white/50">
              {/* সোশ্যাল প্রোফাইলের আসল লিংক পেলে href বসাতে হবে */}
              {SOCIALS.map(({ icon: Icon, label, href = "#" }) => (
                <a key={label} href={href} aria-label={label} className="hover:text-white">
                  <Icon className="h-4 w-4" aria-hidden />
                </a>
              ))}
            </div>
          </FadeUp>

          {FOOTER_COLS.map((c, i) => (
            <FadeUp key={c.title} delay={0.05 * (i + 1)}>
              <h4 className="text-xs font-semibold">{c.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-xs text-white/45 hover:text-white">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </FadeUp>
          ))}

          <FadeUp delay={0.2}>
            <h4 className="text-xs font-semibold">Contact</h4>
            <ul className="mt-4 space-y-2.5 text-xs text-white/45">
              <li>+00 000 000 0000</li>
              <li>
                <a href={`mailto:${SITE.email}`} className="hover:text-white">
                  {SITE.email}
                </a>
              </li>
            </ul>
            <h4 className="mt-6 text-xs font-semibold">Support</h4>
            <ul className="mt-4 space-y-2.5 text-xs text-white/45">
              <li>support@example.com</li>
              <li>Help center</li>
            </ul>
          </FadeUp>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-8 border-t border-white/[0.06] pt-10 md:flex-row md:items-center">
          <div className="flex gap-3">
            {["ISO", "PCI", "GDPR"].map((b) => (
              <span
                key={b}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-[9px] font-bold text-white/60"
              >
                {b}
              </span>
            ))}
          </div>
          <p className="text-xs font-medium md:mr-10 md:ml-auto">
            Subscribe to discover the latest updates,
            <br />
            news, and features
          </p>
          <SubscribeForm />
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 text-[11px] text-white/35 md:flex-row">
          <p>
            © {new Date().getFullYear()} {cap(BRAND)}. All rights reserved. ·{" "}
            <a href="#" className="text-white/60 hover:text-white">
              Privacy Policy
            </a>{" "}
            ·{" "}
            <a href="#" className="text-white/60 hover:text-white">
              Terms of Service
            </a>
          </p>
          <div className="flex gap-3">
            {["VISA", "Mastercard", "PayPal", "Bank"].map((p) => (
              <span key={p} className="rounded border border-white/10 px-2 py-0.5 text-[10px] text-white/50">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
