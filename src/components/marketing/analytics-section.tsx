"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { RuleLabel } from "@/components/brand/decor";
import { Counter } from "@/components/brand/motion";
import { cn } from "@/lib/utils";

const rows = [
  { label: "Выручка", value: 486_200, pct: 100, tone: "bg-white/35" },
  { label: "Себестоимость", value: 310_400, pct: 64, tone: "bg-white/15" },
  { label: "Доставка и упаковка", value: 39_700, pct: 8, tone: "bg-white/15" },
  { label: "Возвраты и брак", value: 22_300, pct: 5, tone: "bg-orange/70" },
];

export function AnalyticsSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="analytics"
      className="relative scroll-mt-20 overflow-hidden bg-ink py-24 text-white lg:py-32"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-dark opacity-40" />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-cobalt/20 blur-[120px]"
      />
      <div className="wrap relative">
        <RuleLabel index="04" tone="light" className="mb-14">
          аналитика
        </RuleLabel>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="display-lg max-w-[14ch]">
              Прибыль видна до конца месяца<span className="text-cobalt">.</span>
            </h2>
            <p className="mt-6 max-w-[40ch] text-[15px] leading-relaxed text-white/50">
              Каждая продажа сводится с закупкой, доставкой и возвратами. Не нужно собирать
              цифры вручную, чтобы понять, что работает, а что тянет вниз.
            </p>
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/10 pt-8">
              <div>
                <dt className="mono-label text-white/35">средний чек</dt>
                <dd className="mt-2 font-display text-2xl font-semibold tracking-tight">
                  <Counter value={6480} format={(v) => `${Math.round(v).toLocaleString("ru-RU")} ₽`} />
                </dd>
              </div>
              <div>
                <dt className="mono-label text-white/35">маржа</dt>
                <dd className="mt-2 font-display text-2xl font-semibold tracking-tight text-mint">
                  <Counter value={36.2} format={(v) => `${v.toFixed(1)}%`} />
                </dd>
              </div>
              <div>
                <dt className="mono-label text-white/35">оборачиваемость</dt>
                <dd className="mt-2 font-display text-2xl font-semibold tracking-tight">
                  <Counter value={18} format={(v) => `${Math.round(v)} дней`} />
                </dd>
              </div>
              <div>
                <dt className="mono-label text-white/35">доля возвратов</dt>
                <dd className="mt-2 font-display text-2xl font-semibold tracking-tight">
                  <Counter value={2.4} format={(v) => `${v.toFixed(1)}%`} />
                </dd>
              </div>
            </dl>
            <Link
              href="/dashboard/analytics"
              className="group mt-10 inline-flex items-center gap-1.5 text-[13px] font-medium text-white/80 hover:text-white"
            >
              Посмотреть отчёт в кабинете
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-white/10 bg-white/[0.035] p-5 sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono text-[10px] text-white/35">декабрь 2026</p>
                  <p className="mt-1 text-[13px] text-white/60">Расчёт прибыли за месяц</p>
                </div>
                <span className="rounded-md border border-white/15 px-2 py-1 font-mono text-[9px] text-white/40">
                  демо
                </span>
              </div>

              <div className="mt-6 space-y-5">
                {rows.map((row, i) => (
                  <div key={row.label}>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-[13px] text-white/65">{row.label}</span>
                      <span className="font-mono text-[12px] tabular-nums text-white/80">
                        {row.value.toLocaleString("ru-RU")} ₽
                      </span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        className={cn("h-full rounded-full", row.tone)}
                        initial={reduce ? false : { width: 0 }}
                        whileInView={{ width: `${row.pct}%` }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.9, delay: 0.1 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="mt-7 flex flex-col gap-3 rounded-lg bg-cobalt p-5 text-white sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-mono text-[10px] text-white/60">прибыль за месяц</p>
                  <p className="mt-1 font-display text-3xl font-semibold tracking-tight">
                    <Counter
                      value={175_800}
                      format={(v) => `${Math.round(v).toLocaleString("ru-RU")} ₽`}
                    />
                  </p>
                </div>
                <div className="font-mono text-[10px] leading-relaxed text-white/70">
                  маржа 36,2%
                  <br />
                  71 заказ
                </div>
              </motion.div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                ["Закупки", "310 400 ₽", "5 поставщиков"],
                ["Продажи", "486 200 ₽", "71 заказ"],
                ["Возвраты", "22 300 ₽", "2,4%"],
              ].map(([label, value, note]) => (
                <div key={label} className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
                  <p className="font-mono text-[9px] text-white/35">{label}</p>
                  <p className="mt-1.5 text-[13px] font-medium tabular-nums">{value}</p>
                  <p className="font-mono text-[8.5px] text-white/30">{note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
