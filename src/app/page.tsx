import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Approach } from "@/components/Approach";
import { Work } from "@/components/Work";
import { Company } from "@/components/Company";
import { FinalCta } from "@/components/FinalCta";
import { SiteFooter } from "@/components/SiteFooter";

export default function HomePage() {
  return (
    <main>
      <SiteHeader />
      <Hero />
      <Services />
      <Approach />
      <Work />
      <Company />
      <FinalCta />
      <SiteFooter />
    </main>
  );
}
