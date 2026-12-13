import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Onest, Unbounded } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://avitomarkettrack.ru"),
  title: {
    default: "AvitoMarketTrack — учёт закупок, склада и продаж на Авито",
    template: "%s — AvitoMarketTrack",
  },
  description:
    "Система для продавцов Авито: поставщики, закупки, приёмка, остатки, объявления, заказы, доставка и прибыль в одном журнале операций.",
  keywords: [
    "учёт закупок",
    "складской учёт",
    "продажи на Авито",
    "система учёта",
    "аналитика продаж",
    "поставщики",
  ],
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "AvitoMarketTrack",
    title: "AvitoMarketTrack — вся перепродажа на Авито в одном экране",
    description:
      "Закупки у поставщиков, остатки на складе, объявления и заказы на Авито. Одна система вместо таблиц и переписок.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AvitoMarketTrack — система учёта для продавцов Авито",
    description: "От накладной поставщика до прибыли по заказу.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0e10",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      data-scroll-behavior="smooth"
      className={`${onest.variable} ${unbounded.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="min-h-screen bg-paper text-ink">
        <TooltipProvider delay={200}>{children}</TooltipProvider>
        <Toaster
          position="bottom-right"
          toastOptions={{
            classNames: {
              toast: "border border-line bg-white text-ink shadow-lg",
              description: "text-muted-foreground",
            },
          }}
        />
      </body>
    </html>
  );
}
