import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Faster from "@/components/sections/Faster";
import Potential from "@/components/sections/Potential";
import GlobalNetwork from "@/components/sections/GlobalNetwork";
import Experience from "@/components/sections/Experience";
import UseCases from "@/components/sections/UseCases";
import Pricing from "@/components/sections/Pricing";
import Faq from "@/components/sections/Faq";
import Cta from "@/components/sections/Cta";
import Products from "@/components/sections/Products";
import Footer from "@/components/layout/Footer";

// ভিডিওতে যে ক্রমে সেকশনগুলো এসেছে, ঠিক সেই ক্রমে
export default function Home() {
  return (
    <main id="top" className="relative">
      <Navbar />
      <Hero />
      <Faster />
      <Potential />
      <GlobalNetwork />
      <Experience />
      <UseCases />
      <Pricing />
      <Faq />
      <Cta />
      <Products />
      <Footer />
    </main>
  );
}
