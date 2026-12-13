import { SiteHeader } from "@/components/marketing/site-header";
import { Hero } from "@/components/marketing/hero";
import { StatusTicker } from "@/components/marketing/status-ticker";
import { PainSection } from "@/components/marketing/pain-section";
import { ProcessSection } from "@/components/marketing/process-section";
import { ShowcaseSection } from "@/components/marketing/showcase-section";
import { IntegrationSection } from "@/components/marketing/integration-section";
import { AnalyticsSection } from "@/components/marketing/analytics-section";
import { CtaSection } from "@/components/marketing/cta-section";
import { SiteFooter } from "@/components/marketing/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <StatusTicker />
        <PainSection />
        <ProcessSection />
        <ShowcaseSection />
        <IntegrationSection />
        <AnalyticsSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
