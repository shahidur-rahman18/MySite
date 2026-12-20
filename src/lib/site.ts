// সব ব্র্যান্ড-নাম আর লেখা এক জায়গায় — এখানে বদলালেই পুরো সাইটে বদলে যাবে
export const BRAND = "NEXCORE";

export function cap(s: string) {
  return s.charAt(0) + s.slice(1).toLowerCase();
}

export const SITE = {
  title: "Inference at the Edge",
  description: "Boost your AI application's speed and efficiency globally by bringing inference closer to your users.",
  // ডিপ্লয় করার পর .env ফাইলে NEXT_PUBLIC_SITE_URL দিয়ে আসল ডোমেইন বসাতে হবে
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "info@example.com",
};

// পেজের সেকশনগুলোর id — নেভবার আর বাটনগুলো এগুলোতে লাফ দেয়
export const SECTION = {
  features: "features",
  useCases: "use-cases",
  pricing: "pricing",
  faq: "faq",
  contact: "contact",
  products: "products",
} as const;

export const NAV = [
  { label: "Products", href: `#${SECTION.products}`, dropdown: true },
  { label: "Pricing", href: `#${SECTION.pricing}`, dropdown: false },
  { label: "Resources", href: `#${SECTION.faq}`, dropdown: true },
  { label: "Partners", href: `#${SECTION.useCases}`, dropdown: true },
  { label: `Why ${cap(BRAND)}`, href: `#${SECTION.features}`, dropdown: true },
];

export const AI_TAGS_ROW1 = [
  "Text generation",
  "Image generation",
  "Speech recognition",
  "Image classification",
  "Object detection",
  "Translation",
];
export const AI_TAGS_ROW2 = [
  "Image generation",
  "Image classification",
  "Speech recognition",
  "Text to speech",
  "Sentiment analysis",
  "Code generation",
];

export const USE_CASES = [
  {
    title: "IT / Technology",
    art: "it",
    points: [
      "Generative AI applications",
      "Chatbots and virtual assistants",
      "AI tools for software engineers",
      "Data augmentation",
    ],
  },
  {
    title: "Retail",
    art: "retail",
    points: [
      "Smart grocery with self-checkout and merchandising",
      "Real-time customer behavior analysis and active feedback, content generation, predictions, recommendations",
    ],
  },
  {
    title: "Automotive",
    art: "auto",
    points: ["Fast response for autonomous vehicles", "Advanced driver assistance", "Vehicle personalization"],
  },
  {
    title: "Gaming",
    art: "gaming",
    points: [
      "AI content and map generation",
      "Real-time AI bot customization and conversation",
      "Real-time player analytics",
    ],
  },
  {
    title: "Hospitality",
    art: "hospitality",
    points: [
      "Personalized destination and accommodation recommendations",
      "Smart inventory management",
      "Efficiency improvements in energy, waste and resources",
    ],
  },
  {
    title: "Manufacturing",
    art: "manufacturing",
    points: ["Real-time defect detection in production pipelines", "Rapid response feedback", "VR/AR applications"],
  },
] as const;

export const PRICING = [
  {
    name: "1 x NVIDIA L40S GPU",
    price: "€2.40",
    specs: ["16 vCPU memory", "48 GB GPU memory", "232 GB RAM", "48–216 parameters"],
  },
  {
    name: "2 x NVIDIA L40S GPU",
    price: "€9.30",
    highlight: true,
    specs: ["96 GB GPU memory", "32 vCPU", "464 GB RAM", "216–432 parameters"],
  },
  {
    name: "4 x NVIDIA L40S GPU",
    price: "€18.60",
    specs: ["192 GB GPU memory", "64 vCPU", "928 GB RAM", "432–864 parameters"],
  },
  {
    name: "8 x NVIDIA L40S GPU",
    price: "€37.20",
    specs: ["384 GB GPU memory", "128 vCPU", "1856 GB RAM", "864+ parameters"],
  },
];

export const FAQ = [
  {
    q: "What is AI inference?",
    a: "AI inference is the step where a trained model takes new data and produces a result — a prediction, a piece of text, an image or a classification. It's particularly useful for AI apps that need immediate processing and minimal delay, like generative AI and real-time object detection.",
  },
  {
    q: "What is the difference between AI inference at the edge and in the cloud?",
    a: "At the edge, the model runs on servers close to your users, so answers come back faster. In a central cloud, every request travels to one far-away region, which adds delay.",
  },
  {
    q: `What are the key benefits of ${cap(BRAND)} Inference at the Edge for end users?`,
    a: "Lower latency, better privacy because data stays close to where it was created, and steady performance even when traffic spikes.",
  },
  {
    q: `Is ${cap(BRAND)} Inference at the Edge suitable for AIoT systems?`,
    a: "Yes. Devices like cameras and sensors can send data to the nearest edge node and get results back in milliseconds.",
  },
  {
    q: "Why is the NVIDIA L40S GPU good for AI inference?",
    a: "It combines large GPU memory with strong performance per watt, so it can serve big models quickly and cost-efficiently.",
  },
];

export const PRODUCTS = [
  {
    title: "AI GPU Infrastructure",
    text: "Virtual Machines and Bare Metal servers with A100 and H100 NVIDIA GPUs for AI/ML training and high-performance computing.",
  },
  {
    title: "AI IPU Infrastructure",
    text: "Virtual and dedicated instances powered by Graphcore AI processors designed for intensive ML workloads.",
  },
  {
    title: "Container as a Service",
    text: "Run containerized applications serverlessly and scale them automatically on demand.",
  },
  { title: "FastEdge", text: "Low-latency edge computing for deploying serverless applications." },
  {
    title: "Managed Kubernetes",
    text: "Fully managed Kubernetes clusters with GPU worker node support for AI/ML workloads.",
  },
  { title: "Object Storage", text: "Scalable S3-compatible cloud storage for storing and retrieving data." },
];

export const FOOTER_COLS = [
  {
    title: "Products",
    links: [
      "CDN",
      "Hosting",
      "Streaming Platform",
      "Storage",
      "Cloud Services",
      "Software Development",
      "Cloud",
      "AI Infrastructure & Inference",
    ],
  },
  {
    title: "Company",
    links: ["About", "Customers", "Data centers", "Careers", "Blog", "Press", "Legal information", "Sitemap"],
  },
  {
    title: "Resources",
    links: [
      "Technologies",
      "AI Infrastructure",
      "Internet Peering Points",
      "Product Documentation",
      "Looking Glass",
      "Developer Tools",
    ],
  },
];
