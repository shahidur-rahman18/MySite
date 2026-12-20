import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import Providers from "@/components/layout/Providers";
import { LOADER_SEEN_KEY } from "@/lib/constants";
import { BRAND, SITE, cap } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.title} | ${cap(BRAND)}`, template: `%s | ${cap(BRAND)}` },
  description: SITE.description,
  openGraph: {
    type: "website",
    siteName: cap(BRAND),
    title: SITE.title,
    description: SITE.description,
    url: "/",
  },
  twitter: { card: "summary", title: SITE.title, description: SITE.description },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0c",
};

// পেজ আঁকার আগেই দেখি এই সেশনে লোডার দেখানো হয়েছে কি না, যাতে লোডার এক ঝলক দেখা না যায়
const loaderScript = `try{if(sessionStorage.getItem("${LOADER_SEEN_KEY}")==="1")document.documentElement.classList.add("loader-seen")}catch(e){}`;

// JavaScript বন্ধ থাকলে: লোডার লুকাও, আর অ্যানিমেশনের জন্য লুকানো লেখাগুলো দেখাও
const noJsStyle = `[data-loader]{display:none!important}[style*="opacity:0"]{opacity:1!important;transform:none!important;filter:none!important}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: loaderScript }} />
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: noJsStyle }} />
        </noscript>
      </head>
      <body className="font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
