import LenisProvider  from "@/components/layout/LenisProvider";
import Navbar         from "@/components/layout/Navbar";
import Footer         from "@/components/layout/Footer";
import Hero           from "@/components/sections/Hero";
import HowSimple      from "@/components/sections/HowSimple";
import ScrollPipeline from "@/components/sections/ScrollPipeline";
import ForIT          from "@/components/sections/ForIT";
import SocialProof    from "@/components/sections/SocialProof";
import Pricing        from "@/components/sections/Pricing";
import Waitlist       from "@/components/sections/Waitlist";

export default function HomePage() {
  return (
    <LenisProvider>
      <Navbar />
      <main className="flex-1">
        {/* 01 — Hero */}
        <Hero />

        {/* 02 — Three steps (mom-friendly) */}
        <HowSimple />

        {/* 03 — Visual scroll story: app being hardened */}
        <ScrollPipeline />

        {/* 04 — IT control */}
        <ForIT />

        {/* 05 — Proof */}
        <SocialProof />

        {/* 06 — Pricing */}
        <Pricing />

        {/* 07 — Waitlist */}
        <Waitlist />
      </main>
      <Footer />
    </LenisProvider>
  );
}
