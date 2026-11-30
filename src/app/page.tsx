import { BlueprintFrame } from "@/components/BlueprintFrame";
import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { LogoCloud } from "@/components/LogoCloud";
import { Services } from "@/components/Services";
import { Approach } from "@/components/Approach";
import { Work } from "@/components/Work";
import { Company } from "@/components/Company";
import { FinalCta } from "@/components/FinalCta";
import { SiteFooter } from "@/components/SiteFooter";

export default function HomePage() {
  return (
    <main className="relative">
      <BlueprintFrame />
      <SiteHeader />
      <Hero />
      <TrustBar />
      <LogoCloud />
      <Services />
      <Approach />
      <Work />
      <Company />
      <FinalCta />
      <SiteFooter />
    </main>
  );
}
