"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { Check, CircleAlert, PackageCheck, Truck } from "lucide-react";
import { Barcode, RuleLabel } from "@/components/brand/decor";
import { cn } from "@/lib/utils";

const steps = [
  {
    id: "step-purchase",
    label: "Закупка",
    title: "Заказ у поставщика",
    text: "Создайте закупку: поставщик, товары, количество, цена и срок. Накладная и счёт прикрепляются к этой же записи.",
  },
  {
    id: "step-receive",
    label: "Приёмка",
    title: "Проверка и приёмка",
    text: "Сверьте количество и качество. Брак, недостача и несоответствие размера фиксируются отдельно — товар не попадает в остатки незамеченным.",
  },
  {
    id: "step-stock",
    label: "Склад",
    title: "Остатки по SKU",
    text: "Каждая единица получает SKU. Система видит резервы под заказы, минимальный запас и подсказывает, что пора заказать снова.",
  },
  {
    id: "step-sale",
    label: "Продажа",
    title: "Объявление и заказ",
    text: "Объявление связано с товаром на складе. Заказ проходит статусы от оплаты до вручения, трек и документы хранятся рядом.",
  },
  {
    id: "step-money",
    label: "Деньги",
    title: "Прибыль по каждой сделке",
    text: "Выручка, себестоимость, доставка, упаковка и возвраты собираются в один расчёт. Видно, сколько заработал конкретный товар.",
  },
];

export function ProcessSection() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 30%", "end 70%"],
  });
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(steps.length - 1, Math.max(0, Math.floor(value * steps.length)));
    setActive(next);
  });

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  };

  return (
    <section id="process" className="relative scroll-mt-20 overflow-hidden bg-ink py-24 text-white lg:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-dark opacity-40" />
      <div className="wrap relative">
        <RuleLabel index="02" tone="light" className="mb-14">
          процесс
        </RuleLabel>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="display-lg lg:col-span-7">
            Пять шагов, один журнал операций<span className="text-cobalt">.</span>
          </h2>
          <p className="max-w-[38ch] text-[15px] leading-relaxed text-white/50 lg:col-span-5 lg:justify-self-end">
            Не нужно переключаться между сервисами: следующее действие вытекает из предыдущего.
            Статус меняется один раз и сразу виден всем участникам.
          </p>
        </div>

        <div ref={ref} className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="relative border-l border-white/15 pl-6">
                <motion.span
                  aria-hidden
                  className="absolute -left-px top-0 w-px bg-cobalt"
                  style={{ height: `${((active + 1) / steps.length) * 100}%` }}
                />
                <ol className="space-y-1">
                  {steps.map((step, i) => (
                    <li key={step.id}>
                      <button
                        type="button"
                        onClick={() => goTo(step.id)}
                        className={cn(
                          "group flex w-full items-baseline gap-4 rounded-md px-3 py-3 text-left transition-all duration-300",
                          active === i
                            ? "bg-white/[0.06] text-white"
                            : "text-white/35 hover:text-white/70",
                        )}
                      >
                        <span
                          className={cn(
                            "font-mono text-[10px] transition-colors",
                            active === i ? "text-cobalt" : "text-white/25",
                          )}
                        >
                          0{i + 1}
                        </span>
                        <span className="font-display text-[17px] font-medium tracking-tight">
                          {step.label}
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-10 hidden items-center gap-3 lg:flex">
                <Barcode className="h-5 text-white/20" bars={14} />
                <span className="mono-label text-white/25">oborot / flow</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            {steps.map((step, i) => (
              <article
                key={step.id}
                id={step.id}
                className="flex min-h-[58vh] scroll-mt-28 flex-col justify-center border-b border-white/10 py-12 first:pt-0 last:border-0"
              >
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-cobalt">0{i + 1}</span>
                    <span className="h-px w-8 bg-white/20" />
                    <span className="mono-label text-white/40">{step.label}</span>
                  </div>
                  <h3 className="display-md mt-4">{step.title}</h3>
                  <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-white/50">
                    {step.text}
                  </p>
                  <div className="mt-8">
                    <StepVisual index={i} />
                  </div>
                </motion.div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Panel({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4 sm:p-5">{children}</div>
  );
}

function StepVisual({ index }: { index: number }) {
  if (index === 0) {
    return (
      <Panel>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-white/35">закупка ЗК-1042</span>
          <span className="rounded-full bg-amber-soft px-2 py-0.5 text-[10px] font-medium text-amber">
            Отправлено
          </span>
        </div>
        <div className="mt-4 flex items-center justify-between border-b border-white/10 pb-3">
          <div>
            <p className="text-[13px] font-medium">ООО «Текстиль-Опт»</p>
            <p className="mt-0.5 font-mono text-[9px] text-white/30">Москва · 7 дней</p>
          </div>
          <span className="font-mono text-[9px] text-white/30">09.12.2026</span>
        </div>
        <div className="mt-3 space-y-2 font-mono text-[10px]">
          <div className="flex justify-between text-white/55">
            <span>Кроссовки Air Max 90</span>
            <span>20 × 5 200 ₽</span>
          </div>
          <div className="flex justify-between text-white/55">
            <span>Куртка утеплённая</span>
            <span>10 × 4 300 ₽</span>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
          <span className="font-mono text-[9px] text-white/35">итого · 3 документа</span>
          <span className="text-[13px] font-semibold">147 000 ₽</span>
        </div>
      </Panel>
    );
  }

  if (index === 1) {
    return (
      <Panel>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-white/35">приёмка ЗК-1040</span>
          <span className="font-mono text-[9px] text-mint">29 / 30 принято</span>
        </div>
        <div className="mt-4 space-y-2">
          {[
            ["Сумка кожаная · 12 шт", true],
            ["Рюкзак городской · 15 шт", true],
            ["Сверка размеров и цвета", true],
            ["Брак: 1 шт, потёртость", false],
          ].map(([label, ok]) => (
            <div
              key={String(label)}
              className="flex items-center justify-between rounded-md bg-white/[0.04] px-3 py-2"
            >
              <span className="text-[11px] text-white/70">{label}</span>
              {ok ? (
                <Check className="h-3.5 w-3.5 text-mint" />
              ) : (
                <CircleAlert className="h-3.5 w-3.5 text-orange" />
              )}
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-md border border-orange/25 bg-orange/10 px-3 py-2">
          <PackageCheck className="h-3.5 w-3.5 text-orange" />
          <span className="text-[10px] text-orange/90">
            Брак выведен из остатков, поставщику выставлена претензия
          </span>
        </div>
      </Panel>
    );
  }

  if (index === 2) {
    return (
      <Panel>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-white/35">склад · декабрь</span>
          <span className="font-mono text-[9px] text-white/30">71 SKU</span>
        </div>
        <div className="mt-4 space-y-4">
          {[
            ["Кроссовки Air Max 90", 12, 5, "bg-mint"],
            ["Наушники беспроводные", 15, 5, "bg-mint"],
            ["Куртка утеплённая", 3, 6, "bg-orange"],
            ["Очки солнцезащитные", 0, 6, "bg-rose"],
          ].map(([label, stock, min, color]) => (
            <div key={String(label)}>
              <div className="flex items-baseline justify-between">
                <span className="text-[11px] text-white/70">{label}</span>
                <span className="font-mono text-[9px] text-white/35">
                  {stock} шт · мин. {min}
                </span>
              </div>
              <div className="relative mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className={cn("h-full rounded-full", color)}
                  style={{ width: `${Math.min(100, (Number(stock) / 20) * 100)}%` }}
                />
                <span
                  className="absolute top-0 h-full w-px bg-white/50"
                  style={{ left: `${(Number(min) / 20) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[9px] text-orange">
          Куртка и очки — пора заказать у поставщика
        </p>
      </Panel>
    );
  }

  if (index === 3) {
    return (
      <Panel>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-white/35">заказ АВ-2087</span>
          <span className="rounded-full bg-amber-soft px-2 py-0.5 text-[10px] font-medium text-amber">
            Отправлен
          </span>
        </div>
        <div className="mt-4 grid grid-cols-[1fr_auto] items-center gap-3 border-b border-white/10 pb-3">
          <div>
            <p className="text-[13px] font-medium">Кроссовки Air Max 90 · 42</p>
            <p className="mt-0.5 font-mono text-[9px] text-white/30">Анна С. · Москва</p>
          </div>
          <span className="text-[13px] font-semibold">8 900 ₽</span>
        </div>
        <div className="mt-4 flex items-center justify-between font-mono text-[9px] text-white/35">
          <span>новый</span>
          <span className="text-white">оплачен</span>
          <span className="text-amber">отправлен</span>
          <span>доставлен</span>
          <span>завершён</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-1/2 rounded-full bg-cobalt" />
        </div>
        <div className="mt-4 flex items-center gap-2 rounded-md bg-white/[0.04] px-3 py-2">
          <Truck className="h-3.5 w-3.5 text-cobalt" />
          <span className="font-mono text-[10px] text-white/55">AVT8820194 · в пути 2 дня</span>
        </div>
      </Panel>
    );
  }

  return (
    <Panel>
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] text-white/35">декабрь 2026</span>
        <span className="font-mono text-[9px] text-mint">прибыль 175 800 ₽</span>
      </div>
      <div className="mt-4 space-y-3">
        {[
          ["Выручка", 100, "486 200 ₽", "bg-white/50"],
          ["Себестоимость", 64, "310 400 ₽", "bg-white/20"],
          ["Логистика", 8, "39 700 ₽", "bg-white/20"],
          ["Возвраты", 5, "22 300 ₽", "bg-orange/70"],
          ["Прибыль", 36, "175 800 ₽", "bg-cobalt"],
        ].map(([label, width, value, color]) => (
          <div key={String(label)} className="grid grid-cols-[92px_1fr_78px] items-center gap-3">
            <span className="text-[10px] text-white/50">{label}</span>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className={cn("h-full rounded-full", color)} style={{ width: `${width}%` }} />
            </div>
            <span className="text-right font-mono text-[9px] text-white/60">{value}</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}
