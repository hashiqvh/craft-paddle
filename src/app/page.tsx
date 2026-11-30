import { BlueprintFrame } from "@/components/BlueprintFrame";
import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { Services } from "@/components/Services";
import { Approach } from "@/components/Approach";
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
      <Services />
      <Approach />
      <Company />
      <FinalCta />
      <SiteFooter />
    </main>
  );
}
