# NEXCORE — Inference at the Edge (ল্যান্ডিং পেজ)

একটা এক-পেজের মার্কেটিং সাইট। Next.js (App Router), React, Tailwind CSS v4 আর framer-motion দিয়ে বানানো। বিল্ড করলে পুরো সাইট static HTML হয়ে `out/` ফোল্ডারে চলে আসে, তাই যেকোনো static hosting-এ রাখা যায়।

## চালানোর নিয়ম

Node.js 20 বা তার নতুন ভার্সন লাগবে।

```bash
npm install        # প্রথমবার, প্যাকেজ নামানোর জন্য
npm run dev        # http://localhost:3000 এ ডেভেলপমেন্ট সার্ভার
```

## কমান্ডগুলো

| কমান্ড                  | কাজ                                  |
| ---------------------- | ------------------------------------ |
| `npm run dev`          | ডেভেলপমেন্ট সার্ভার চালায়              |
| `npm run build`        | প্রোডাকশন বিল্ড, ফলাফল `out/` ফোল্ডারে  |
| `npm run lint`         | ESLint দিয়ে কোড চেক করে              |
| `npm run typecheck`    | TypeScript-এর টাইপ এরর খোঁজে          |
| `npm run format`       | Prettier দিয়ে সব ফাইল সুন্দর করে সাজায় |
| `npm run format:check` | শুধু দেখে, ফরম্যাট ঠিক আছে কি না        |

বিল্ড করা সাইট লোকালি দেখতে চাইলে: `npm run build`, তারপর `npx serve out`।
(`next start` এখানে কাজ করে না, কারণ [next.config.ts](next.config.ts)-এ `output: "export"` দেওয়া।)

## ফোল্ডারের গঠন

```
src/
  app/                 layout.tsx (মেটাডেটা, ফন্ট), page.tsx (সেকশনগুলো সাজানো), globals.css, icon.svg
  components/
    layout/            Navbar, Footer, Providers (লোডার + smooth scroll), Loader, SubscribeForm
    sections/          পেজের প্রতিটা সেকশন: Hero, Faster, Potential, GlobalNetwork, Experience, ...
    ui/                ছোট, বারবার ব্যবহার হওয়া অংশ: Logo, Reveal (অ্যানিমেশন), SectionHeading, Globe
  lib/
    site.ts            সব লেখা, ব্র্যান্ডের নাম, মেনু, প্রাইসিং, FAQ — লেখা বদলাতে শুধু এই ফাইল
    constants.ts       ছোট কিছু constant
```

কয়েকটা নিয়ম:

- **Server component ডিফল্ট।** যেখানে `useState`, `useRef`, `onClick` বা স্ক্রল-হুক লাগে, শুধু সেই ফাইলের উপরে `"use client"` থাকবে।
  server component-এ framer-motion লাগলে `import * as motion from "framer-motion/client"` ব্যবহার করতে হবে।
- **রঙ** [globals.css](src/app/globals.css)-এর `@theme`-এ token হিসেবে রাখা (`bg-ink`, `bg-surface`, `text-brand` ...)। নতুন রঙ লাগলে আগে সেখানে token বানাতে হবে।
- **সেকশনের হেডিং** সবসময় `SectionHeading` / `SectionTitle` দিয়ে বানাতে হবে, যাতে সব জায়গায় একই রকম দেখায়।
- **সেকশনের id** (`#pricing`, `#faq` ...) `lib/site.ts`-এর `SECTION`-এ রাখা। নেভবারের লিংকগুলো এগুলোতে যায়।

## ডিপ্লয়

`.env.local` (বা হোস্টিংয়ের environment settings)-এ আসল ডোমেইন বসাতে হবে, যাতে social share-এর লিংক ঠিক থাকে:

```
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

তারপর `npm run build` চালিয়ে `out/` ফোল্ডারটা Netlify, Vercel, Cloudflare Pages বা যেকোনো static hosting-এ আপলোড করলেই হবে।

## যা এখনো বাকি

- Login, প্রোডাক্টের নিজস্ব পেজ, ফুটারের লিংক আর সোশ্যাল প্রোফাইলের লিংক এখনো `#` (placeholder)।
- ফুটারের subscribe ফর্ম আর playground-এর ইনপুট এখনো কোথাও ডেটা পাঠায় না।
- `npm audit` একটা high severity সমস্যা দেখায়, সেটা Next.js-এর ভেতরের `postcss`-এ। ঠিক করতে Next 16-এ আপগ্রেড লাগবে, যা বড় পরিবর্তন। এটা আলাদা করে করা হবে।
