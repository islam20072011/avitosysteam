import type { Metadata } from "next";
import { DemoProvider } from "@/lib/store";
import { DashboardShell } from "@/components/app/dashboard-shell";

export const metadata: Metadata = {
  title: {
    default: "Обзор",
    template: "%s — AvitoMarketTrack",
  },
  description: "Демо-кабинет системы AvitoMarketTrack: закупки, склад, заказы и финансы.",
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <DemoProvider>
      <DashboardShell>{children}</DashboardShell>
    </DemoProvider>
  );
}
