import { Badge, RevealText } from "./Reveal";

const TITLE_CLASS = "text-4xl font-semibold tracking-tight md:text-5xl";

// সেকশনের বড় হেডিং (শব্দগুলো একটা একটা করে আসে)। টাইটেলে "\n" দিলে নতুন লাইন হয়।
export function SectionTitle({ text, className = "" }: { text: string; className?: string }) {
  return (
    <h2 className={`${TITLE_CLASS} ${className}`}>
      <RevealText text={text} />
    </h2>
  );
}

// উপরে ছোট পিল-ব্যাজ + নিচে বড় হেডিং, মাঝখানে বসানো — বেশিরভাগ সেকশনের শুরু এমন
export function SectionHeading({ badge, title, light = false }: { badge?: string; title: string; light?: boolean }) {
  return (
    <div className="flex flex-col items-center text-center">
      {badge && <Badge light={light}>{badge}</Badge>}
      <SectionTitle text={title} className={badge ? "mt-5" : ""} />
    </div>
  );
}
