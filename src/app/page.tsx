import { Authors } from "@/components/Authors";
import { Chapters } from "@/components/Chapters";
import { Excerpt } from "@/components/Excerpt";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { ProofStrip } from "@/components/ProofStrip";
import { SiteHeader } from "@/components/SiteHeader";
import { WhoFor } from "@/components/WhoFor";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <ProofStrip />
        <Chapters />
        <Excerpt />
        <WhoFor />
        <Authors />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
