import type { Metadata } from "next";
import { AuthView } from "@/components/auth/auth-view";

export const metadata: Metadata = {
  title: "Вход",
  description: "Вход в демо-кабинет AvitoMarketTrack: закупки, склад, объявления и продажи на Авито.",
};

export default function LoginPage() {
  return <AuthView mode="login" />;
}
