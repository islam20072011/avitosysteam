import type { Metadata } from "next";
import { AuthView } from "@/components/auth/auth-view";

export const metadata: Metadata = {
  title: "Регистрация",
  description: "Создайте демо-аккаунт AvitoMarketTrack и посмотрите, как выглядит учёт продаж на Авито.",
};

export default function RegisterPage() {
  return <AuthView mode="register" />;
}
