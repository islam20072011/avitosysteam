"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Check, Eye, EyeOff, Loader2 } from "lucide-react";
import { Barcode, RuleLabel } from "@/components/brand/decor";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const points = [
  "Закупки, приёмка и документы — в одном журнале",
  "Остатки и объявления не расходятся с реальностью",
  "Прибыль по каждому заказу, а не «в среднем»",
];

export function AuthView({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const reduce = useReducedMotion();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const isLogin = mode === "login";

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      toast.success(isLogin ? "Добро пожаловать в демо" : "Аккаунт демо создан", {
        description: "Пароли и данные не сохраняются — это демонстрационный вход.",
      });
      router.push("/dashboard");
    }, 700);
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-ink p-8 text-white lg:flex lg:flex-col lg:justify-between xl:p-12">
        <div aria-hidden className="pointer-events-none absolute inset-0 grid-dark opacity-50" />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 top-1/4 h-[420px] w-[420px] rounded-full bg-cobalt/20 blur-[120px]"
        />

        <div className="relative">
          <Logo tone="light" />
        </div>

        <div className="relative max-w-[440px]">
          <RuleLabel index="01" tone="light">
            демо-доступ
          </RuleLabel>
          <h1 className="mt-5 font-display text-[34px] font-semibold leading-[1.08] tracking-[-0.04em] xl:text-[42px]">
            Каждый заказ,
            <br />
            каждая накладная —
            <br />
            <span className="text-cobalt">на своём месте.</span>
          </h1>
          <ul className="mt-7 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-white/10">
                  <Check className="h-2.5 w-2.5 text-mint" strokeWidth={3} />
                </span>
                <span className="text-[12.5px] leading-relaxed text-white/55">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative space-y-3">
          <div className="flex items-end justify-between gap-4 border-t border-white/10 pt-5">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/30">
                демо · без регистрации данных
              </p>
              <p className="mt-1 font-mono text-[10px] text-white/45">
                вход откроет кабинет с демонстрационным журналом
              </p>
            </div>
            <Barcode className="h-8 text-white/25" bars={18} />
          </div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 font-mono text-[10px] text-white/45 hover:text-white"
          >
            сразу открыть демо-кабинет <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>
      </aside>

      <main className="flex flex-col bg-paper">
        <div className="flex items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
          <div className="lg:hidden">
            <Logo />
          </div>
          <Link
            href="/"
            className="ml-auto inline-flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground transition-colors hover:text-ink"
          >
            на главную <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center px-5 pb-14 sm:px-8 lg:px-10">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.2, 0.7, 0.3, 1] }}
            className="w-full max-w-[380px]"
          >
            <p className="mono-label text-cobalt">{isLogin ? "вход" : "регистрация"}</p>
            <h2 className="mt-2 font-display text-[26px] font-semibold tracking-[-0.035em]">
              {isLogin ? "Войти в кабинет" : "Создать аккаунт"}
            </h2>
            <p className="mt-1.5 text-[12px] leading-relaxed text-muted-foreground">
              {isLogin
                ? "Демо-режим: подойдёт любой email и пароль от 4 символов."
                : "Демо-режим: данные не отправляются на сервер и живут только в этой сессии."}
            </p>

            <form onSubmit={submit} className="mt-7 space-y-4">
              {!isLogin ? (
                <div className="space-y-1.5">
                  <Label htmlFor="auth-name" className="text-[11.5px]">
                    Имя
                  </Label>
                  <Input
                    id="auth-name"
                    name="name"
                    autoComplete="name"
                    placeholder="Алексей Ковалёв"
                    className="h-10 bg-white text-[13px]"
                    required
                  />
                </div>
              ) : null}

              <div className="space-y-1.5">
                <Label htmlFor="auth-email" className="text-[11.5px]">
                  Email
                </Label>
                <Input
                  id="auth-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@shop.ru"
                  defaultValue={isLogin ? "hello@avitomarkettrack.demo" : ""}
                  className="h-10 bg-white text-[13px]"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label htmlFor="auth-password" className="text-[11.5px]">
                    Пароль
                  </Label>
                  {isLogin ? (
                    <button
                      type="button"
                      onClick={() =>
                        toast("Восстановление пароля", {
                          description: "В демо-версии пароль не запрашивается.",
                        })
                      }
                      className="font-mono text-[9px] text-muted-foreground hover:text-ink"
                    >
                      забыли?
                    </button>
                  ) : null}
                </div>
                <div className="relative">
                  <Input
                    id="auth-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete={isLogin ? "current-password" : "new-password"}
                    placeholder="••••••••"
                    defaultValue={isLogin ? "demo1234" : ""}
                    minLength={4}
                    className="h-10 bg-white pr-10 text-[13px]"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
                    className="absolute right-2 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded text-muted-foreground hover:text-ink"
                  >
                    {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>

              {isLogin ? (
                <label className="flex cursor-pointer items-center gap-2 text-[11px] text-muted-foreground">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="h-3.5 w-3.5 rounded border-line accent-cobalt"
                  />
                  Запомнить меня на этом устройстве
                </label>
              ) : (
                <label className="flex cursor-pointer items-start gap-2 text-[11px] leading-relaxed text-muted-foreground">
                  <input
                    type="checkbox"
                    required
                    defaultChecked
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded border-line accent-cobalt"
                  />
                  Согласен с условиями и обработкой данных
                </label>
              )}

              <Button
                type="submit"
                disabled={loading}
                className={cn(
                  "group h-10 w-full bg-cobalt text-[13px] font-medium text-white hover:bg-cobalt-deep",
                  loading && "opacity-90",
                )}
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    {isLogin ? "Войти в демо" : "Создать аккаунт"}
                    <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </Button>
            </form>

            <div className="mt-4 flex items-center gap-3">
              <span className="h-px flex-1 bg-line" />
              <span className="font-mono text-[9px] text-muted-foreground">или</span>
              <span className="h-px flex-1 bg-line" />
            </div>

            <Link
              href="/dashboard"
              className="mt-4 flex h-10 w-full items-center justify-center gap-1.5 rounded-md border border-line bg-white text-[12.5px] font-medium text-ink/75 transition-colors hover:border-ink/25 hover:text-ink"
            >
              Посмотреть демо без входа
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <p className="mt-6 text-center text-[11.5px] text-muted-foreground">
              {isLogin ? "Ещё нет аккаунта?" : "Уже есть аккаунт?"}{" "}
              <Link
                href={isLogin ? "/register" : "/login"}
                className="font-medium text-cobalt hover:underline"
              >
                {isLogin ? "Зарегистрироваться" : "Войти"}
              </Link>
            </p>

            <p className="mt-5 rounded-md bg-paper-deep/70 px-3 py-2 text-center font-mono text-[8.5px] leading-relaxed text-muted-foreground">
              демо · реальная авторизация, база данных и Авито API — на следующем этапе
            </p>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
