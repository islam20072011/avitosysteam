import type { Metadata } from "next";
import { SiteHeader } from "@/components/marketing/site-header";
import { PricingSection } from "@/components/marketing/pricing-section";
import { CtaSection } from "@/components/marketing/cta-section";
import { SiteFooter } from "@/components/marketing/site-footer";

export const metadata: Metadata = {
  title: "Тарифы",
  description:
    "Тарифы AvitoMarketTrack: бесплатный старт, подписка для продавца Авито и тариф для команды с несколькими аккаунтами.",
};

export default function PricingPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PricingSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
