"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleDollarSign,
  PackageCheck,
  Truck,
  Wallet,
} from "lucide-react";
import { Barcode } from "@/components/brand/decor";
import { LogoMark } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button-link";
import { cn } from "@/lib/utils";

const stages = [
  { label: "Новый", tone: "bg-cobalt-soft text-cobalt-deep" },
  { label: "Оплачен", tone: "bg-slate-soft text-slate" },
  { label: "Отправлен", tone: "bg-amber-soft text-amber" },
  { label: "Доставлен", tone: "bg-mint-soft text-mint" },
  { label: "Завершён", tone: "bg-ink text-white" },
];

const events = [
  [
    { icon: PackageCheck, title: "Заказ создан на Авито", note: "Покупатель: Анна С. · Москва" },
    { icon: Wallet, title: "Товар зарезервирован", note: "Остаток уменьшен на 1 шт" },
  ],
  [
    { icon: CircleDollarSign, title: "Оплата 8 900 ₽ получена", note: "Авито Доставка · эскроу" },
    { icon: Wallet, title: "Товар зарезервирован", note: "Склад: 12 → 11 шт" },
  ],
  [
    { icon: Truck, title: "Передан в Авито Доставку", note: "Трек AVT8820194" },
    { icon: CircleDollarSign, title: "Оплата 8 900 ₽ получена", note: "Деньги на балансе" },
  ],
  [
    { icon: PackageCheck, title: "Посылка в пункте выдачи", note: "Ожидает получения покупателем" },
    { icon: Truck, title: "В пути 2 дня", note: "Трек AVT8820194" },
  ],
  [
    { icon: Check, title: "Заказ завершён", note: "Покупатель забрал товар" },
    { icon: CircleDollarSign, title: "Прибыль 3 350 ₽ в отчёте", note: "Выручка минус закупка и доставка" },
  ],
];

const dayBars = [42, 68, 55, 82, 61, 94, 74];

export function Hero() {
  const reduce = useReducedMotion();
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setStage((s) => (s + 1) % stages.length), 3200);
    return () => window.clearInterval(id);
  }, [reduce]);

  return (
    <section className="relative overflow-hidden bg-ink text-white" aria-labelledby="hero-title">
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-dark opacity-60" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-48 h-[640px] w-[640px] rounded-full bg-cobalt/25 blur-[140px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-1/2 h-[420px] w-[420px] rounded-full bg-white/[0.04] blur-[100px]"
      />

      <div className="wrap relative pb-16 pt-28 lg:pb-20 lg:pt-36">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-7 flex items-center gap-3 text-white/55"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-mint opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint" />
              </span>
              <span className="mono-label">система учёта закупок, склада и продаж</span>
            </motion.div>

            <motion.h1
              id="hero-title"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="display-xl max-w-[13ch]"
            >
              Один экран на всю перепродажу
              <span className="text-cobalt">.</span>
            </motion.h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-[46ch] text-[17px] leading-relaxed text-white/60"
            >
              Поставщики, закупки, приёмка, остатки, объявления и заказы на Авито. AvitoMarketTrack ведёт
              каждый заказ от накладной до прибыли — без таблиц и потерянных статусов.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <ButtonLink
                href="/dashboard"
                className="group h-12 bg-white px-6 text-[15px] font-medium text-ink hover:bg-white/90"
              >
                Открыть демо-кабинет
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </ButtonLink>
              <ButtonLink
                href="/#process"
                variant="ghost"
                className="h-12 border border-white/15 px-6 text-[15px] text-white hover:bg-white/[0.06] hover:text-white"
              >
                Как устроен процесс
                <ArrowUpRight className="ml-2 h-4 w-4 text-white/50" />
              </ButtonLink>
            </motion.div>

            <motion.dl
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-12 grid grid-cols-3 gap-4 border-t border-white/10 pt-6"
            >
              {[
                ["14", "статусов закупки и заказа"],
                ["1", "журнал всех операций"],
                ["24/7", "доступ из браузера"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="font-display text-2xl font-semibold tracking-tight text-white">
                    {value}
                  </dt>
                  <dd className="mt-1 text-[12px] leading-snug text-white/40">{label}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 34, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div
              aria-hidden
              className="absolute -inset-x-4 -bottom-8 -top-4 rounded-[24px] bg-cobalt/20 blur-3xl"
            />
            <HeroWindow stage={stage} reduce={!!reduce} />
          </motion.div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="wrap flex items-center justify-between gap-6 py-4">
          <Barcode className="hidden h-6 text-white/25 sm:flex" bars={18} />
          <p className="mono-label text-white/35">
            от накладной поставщика до выплаты покупателя — один журнал
          </p>
          <span className="mono-label hidden text-white/25 md:block">13.12.2026</span>
        </div>
      </div>
    </section>
  );
}

function HeroWindow({ stage, reduce }: { stage: number; reduce: boolean }) {
  const current = stages[stage];
  const currentEvents = events[stage];

  return (
    <div className="relative" aria-label="Пример рабочего экрана системы AvitoMarketTrack">
      <div className="absolute -top-3 right-3 z-10 hidden items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-ink shadow-[0_12px_30px_-12px_rgba(0,0,0,.45)] sm:flex">
        <span className="h-2 w-2 rounded-full bg-mint" />
        <span className="font-mono text-[10px]">Авито Доставка · AVT8820194</span>
      </div>

      <div className="relative overflow-hidden rounded-xl border border-white/15 bg-[#f4f4ef] text-ink shadow-[0_50px_120px_-30px_rgba(0,0,0,.9)]">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <div className="flex items-center gap-2">
            <LogoMark className="h-5 w-5 rounded-[4px]" />
            <span className="font-mono text-[10px] text-ink/60">amt / пульс дня</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden rounded-full bg-paper-deep px-2 py-0.5 font-mono text-[9px] text-muted-foreground sm:block">
              демо-данные
            </span>
            <span className="font-mono text-[10px] text-ink/45">сб, 13 дек</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-[1fr_0.6fr]">
          <div className="border-b border-line p-4 sm:border-b-0 sm:border-r">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">
                  заказ в работе
                </p>
                <p className="mt-1 text-[13px] font-semibold">№ АВ-2087</p>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={current.label}
                  initial={reduce ? false : { opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: 6 }}
                  transition={{ duration: 0.25 }}
                  className={cn(
                    "rounded-full px-2.5 py-1 text-[11px] font-medium",
                    current.tone,
                  )}
                >
                  {current.label}
                </motion.span>
              </AnimatePresence>
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-lg border border-line bg-white p-3">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md bg-paper-deep">
                <Image
                  src="/products/sneakers.jpg"
                  alt="Кроссовки Air Max 90"
                  fill
                  sizes="56px"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-semibold leading-tight">
                  Кроссовки Air Max 90
                </p>
                <p className="mt-1 truncate font-mono text-[10px] text-muted-foreground">
                  AMT-SN-001 · 42 · 1 шт
                </p>
              </div>
              <div className="text-right">
                <p className="text-[13px] font-semibold tabular-nums">8 900 ₽</p>
                <p className="font-mono text-[9px] text-mint">+3 350 ₽</p>
              </div>
            </div>

            <div className="mt-4">
              <div className="relative h-1.5 overflow-hidden rounded-full bg-paper-deep">
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full bg-cobalt"
                  animate={{ width: `${(stage / (stages.length - 1)) * 100}%` }}
                  transition={{ duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <div className="mt-2 flex justify-between font-mono text-[8.5px] text-muted-foreground">
                <span>новый</span>
                <span>оплачен</span>
                <span>отправлен</span>
                <span>доставлен</span>
                <span>завершён</span>
              </div>
            </div>

            <div className="mt-4 space-y-1.5">
              <AnimatePresence mode="popLayout" initial={false}>
                {currentEvents.map((event) => (
                  <motion.div
                    key={`${stage}-${event.title}`}
                    layout
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-2.5 rounded-md bg-white px-2.5 py-2"
                  >
                    <event.icon className="h-3.5 w-3.5 shrink-0 text-cobalt" strokeWidth={1.8} />
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-medium leading-tight">{event.title}</p>
                      <p className="truncate font-mono text-[9px] text-muted-foreground">
                        {event.note}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
              <div className="flex gap-4 font-mono text-[9px] text-muted-foreground">
                <span>закупка 5 200 ₽</span>
                <span>доставка 350 ₽</span>
              </div>
              <span className="font-mono text-[9px] font-medium text-mint">
                прибыль 3 350 ₽
              </span>
            </div>
          </div>

          <div className="bg-[#efefe9] p-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">
              сегодня
            </p>
            <div className="mt-3 space-y-3">
              {[
                ["Выручка", "38 400 ₽", "+12,4%"],
                ["Прибыль", "11 260 ₽", "+8,1%"],
                ["В работе", "7 заказов", "2 новых"],
              ].map(([label, value, delta]) => (
                <div key={label} className="border-b border-line pb-2.5 last:border-0">
                  <p className="text-[10px] text-muted-foreground">{label}</p>
                  <div className="mt-0.5 flex items-end justify-between gap-2">
                    <p className="text-[15px] font-semibold leading-none tabular-nums">{value}</p>
                    <span className="font-mono text-[8.5px] text-mint">{delta}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <div className="flex items-end justify-between">
                <p className="font-mono text-[9px] text-muted-foreground">продажи за неделю</p>
                <p className="font-mono text-[9px] text-ink/50">353 800 ₽</p>
              </div>
              <div className="mt-2 flex h-16 items-end gap-1.5">
                {dayBars.map((h, i) => (
                  <div key={i} className="flex flex-1 flex-col items-center gap-1">
                    <motion.div
                      className={cn(
                        "w-full rounded-[2px]",
                        i === 5 ? "bg-cobalt" : "bg-ink/15",
                      )}
                      initial={reduce ? false : { height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 0.6, delay: 0.4 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <span className="font-mono text-[7px] text-muted-foreground">
                      {["пн", "вт", "ср", "чт", "пт", "сб", "вс"][i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 space-y-2 border-t border-line pt-3">
              <p className="font-mono text-[9px] text-muted-foreground">остатки</p>
              {[
                ["Кроссовки", 72],
                ["Куртки", 18],
                ["Наушники", 88],
              ].map(([label, pct]) => (
                <div key={label}>
                  <div className="flex justify-between font-mono text-[8.5px]">
                    <span className="text-ink/70">{label}</span>
                    <span className={cn(Number(pct) < 25 ? "text-orange" : "text-muted-foreground")}>
                      {pct}%
                    </span>
                  </div>
                  <div className="mt-1 h-1 overflow-hidden rounded-full bg-ink/10">
                    <div
                      className={cn(
                        "h-full rounded-full",
                        Number(pct) < 25 ? "bg-orange" : "bg-ink/40",
                      )}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-line bg-[#e9e9e1] px-4 py-2">
          <Barcode className="h-4 text-ink/35" bars={16} />
          <span className="font-mono text-[8px] text-ink/35">AMT-2026-1213-0007</span>
        </div>
      </div>
    </div>
  );
}
