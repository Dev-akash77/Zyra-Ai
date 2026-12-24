import { HelixSection } from "@/components/HelixSection";
import { HeroSection } from "@/components/HeroSection";
import { MarqueeIntroSection } from "@/components/MarqueeIntroSection";
import { Navbar } from "@/components/Navbar";
import { ClosingSection } from "@/components/ClosingSection";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#080B0F] text-slate-20 relative">
      <Navbar />
      <main>
        <HeroSection />
        <MarqueeIntroSection />
        <HelixSection />
        <ClosingSection />
      </main>
    </div>
  );
}
