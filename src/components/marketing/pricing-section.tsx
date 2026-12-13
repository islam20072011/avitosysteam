"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Minus } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { cn } from "@/lib/utils";

type Period = "month" | "year";

const plans = [
  {
    name: "Старт",
    tagline: "Попробовать систему на одном товаре",
    month: 0,
    year: 0,
    cta: "Открыть демо",
    href: "/dashboard",
    featured: false,
    features: [
      "1 поставщик",
      "До 30 SKU на складе",
      "Закупки и приёмка",
      "Ручные заказы",
      "Базовые отчёты",
    ],
    missing: ["Подключение Авито", "Автоматическая синхронизация остатков", "Экспорт документов"],
  },
  {
    name: "Продавец",
    tagline: "Для частной перепродажи с оборотом до 1 млн ₽",
    month: 1490,
    year: 14_300,
    cta: "Начать 14 дней бесплатно",
    href: "/register",
    featured: true,
    features: [
      "Без ограничений по SKU",
      "Закупки, приёмка, склад",
      "Заказы и Авито Доставка",
      "Финансы и прибыль по сделке",
      "Возвраты, брак и претензии",
      "Подключение аккаунта Авито",
    ],
    missing: ["Несколько сотрудников", "API и вебхуки"],
  },
  {
    name: "Магазин",
    tagline: "Для команды и нескольких аккаунтов",
    month: 3900,
    year: 37_400,
    cta: "Обсудить внедрение",
    href: "/register",
    featured: false,
    features: [
      "Всё из тарифа «Продавец»",
      "До 5 сотрудников и роли",
      "Несколько аккаунтов Авито",
      "API и вебхуки",
      "Экспорт в 1С и Excel",
      "Приоритетная поддержка",
    ],
    missing: [],
  },
];

const faq = [
  {
    q: "Нужно ли подключать Авито сразу?",
    a: "Нет. Кабинет работает и без интеграции: закупки, склад, заказы и финансы ведутся вручную. Когда будете готовы, подключите аккаунт — объявления и заказы подтянутся в систему.",
  },
  {
    q: "Что будет с данными, если я перестану платить?",
    a: "Данные остаются доступны в режиме чтения и экспорта. Мы не удаляем историю закупок, заказов и документов при переходе на бесплатный тариф.",
  },
  {
    q: "Можно ли вести несколько аккаунтов Авито?",
    a: "Да, на тарифе «Магазин». Каждый аккаунт подключается отдельно, а товары и остатки можно разделять по аккаунтам или держать общий склад.",
  },
  {
    q: "Как считается прибыль?",
    a: "Выручка минус себестоимость закупки, доставка, упаковка, комиссии и возвраты. Расчёт привязан к конкретному заказу, поэтому видно прибыль по каждой сделке и товару.",
  },
  {
    q: "Есть ли демо-режим без регистрации?",
    a: "Да, демо-кабинет открыт по ссылке и наполнен данными: можно менять статусы закупок и заказов, принимать товар и смотреть, как пересчитываются остатки и финансы.",
  },
];

export function PricingSection() {
  const [period, setPeriod] = useState<Period>("month");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-20 pt-32 text-white lg:pb-24 lg:pt-40">
        <div aria-hidden className="pointer-events-none absolute inset-0 grid-dark opacity-40" />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full bg-cobalt/25 blur-[130px]"
        />
        <div className="wrap relative">
          <div className="flex items-center gap-3 text-white/45">
            <span className="mono-label">тарифы</span>
            <span className="h-px w-10 bg-white/15" />
            <span className="mono-label text-white/25">оплата за оборот</span>
          </div>
          <h1 className="display-lg mt-6 max-w-[20ch]">
            Платите за оборот, а не за место в таблице<span className="text-cobalt">.</span>
          </h1>
          <p className="mt-6 max-w-[50ch] text-[16px] leading-relaxed text-white/50">
            Одна подписка на закупки, склад, объявления, заказы и финансы. Начните бесплатно,
            подключите Авито, когда будете готовы.
          </p>

          <div className="mt-10 inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.04] p-1">
            {(
              [
                ["month", "Ежемесячно"],
                ["year", "Год · −20%"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setPeriod(value)}
                className={cn(
                  "relative rounded-md px-4 py-2 text-[13px] font-medium transition-colors",
                  period === value ? "text-ink" : "text-white/60 hover:text-white",
                )}
              >
                {period === value ? (
                  <motion.span
                    layoutId="pricing-period"
                    className="absolute inset-0 rounded-md bg-white"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                ) : null}
                <span className="relative">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 lg:py-20">
        <div className="wrap">
          <div className="grid gap-4 lg:grid-cols-3">
            {plans.map((plan, i) => {
              const price = period === "month" ? plan.month : Math.round(plan.year / 12);
              return (
                <motion.div
                  key={plan.name}
                  initial={reduce ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    "relative flex flex-col rounded-xl border p-6",
                    plan.featured
                      ? "border-ink bg-ink text-white shadow-[0_30px_80px_-40px_rgba(11,14,16,.7)] lg:-mt-3 lg:mb-3"
                      : "border-line bg-white",
                  )}
                >
                  {plan.featured ? (
                    <span className="absolute -top-3 left-6 rounded-full bg-cobalt px-3 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-white">
                      выбирают чаще
                    </span>
                  ) : null}

                  <div className="flex items-baseline justify-between">
                    <h2 className="font-display text-xl font-semibold tracking-tight">{plan.name}</h2>
                    <span
                      className={cn(
                        "font-mono text-[9px] uppercase tracking-[0.12em]",
                        plan.featured ? "text-white/30" : "text-muted-foreground",
                      )}
                    >
                      0{i + 1}
                    </span>
                  </div>
                  <p
                    className={cn(
                      "mt-1.5 min-h-10 text-[12.5px] leading-snug",
                      plan.featured ? "text-white/45" : "text-muted-foreground",
                    )}
                  >
                    {plan.tagline}
                  </p>

                  <div className="mt-6 flex items-end gap-1.5">
                    <span className="font-display text-4xl font-semibold tracking-tight tabular-nums">
                      {price === 0 ? "0" : price.toLocaleString("ru-RU")}
                    </span>
                    <span
                      className={cn(
                        "pb-1.5 text-[12px]",
                        plan.featured ? "text-white/40" : "text-muted-foreground",
                      )}
                    >
                      ₽ / мес
                    </span>
                  </div>
                  <p
                    className={cn(
                      "mt-1 min-h-5 font-mono text-[9.5px]",
                      plan.featured ? "text-white/35" : "text-muted-foreground",
                    )}
                  >
                    {plan.month === 0
                      ? "бессрочно, без карты"
                      : period === "year"
                        ? `${plan.year.toLocaleString("ru-RU")} ₽ при оплате за год`
                        : "при оплате за месяц"}
                  </p>

                  <ButtonLink
                    href={plan.href}
                    className={cn(
                      "mt-6 h-11 w-full text-[13.5px] font-medium",
                      plan.featured
                        ? "bg-white text-ink hover:bg-white/90"
                        : "bg-ink text-white hover:bg-ink-soft",
                    )}
                  >
                    {plan.cta}
                    <ArrowRight className="ml-1.5 h-4 w-4" />
                  </ButtonLink>

                  <ul
                    className={cn(
                      "mt-6 space-y-2.5 border-t pt-5",
                      plan.featured ? "border-white/10" : "border-line",
                    )}
                  >
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-[12.5px]">
                        <Check
                          className={cn(
                            "mt-0.5 h-3.5 w-3.5 shrink-0",
                            plan.featured ? "text-mint" : "text-cobalt",
                          )}
                          strokeWidth={2.4}
                        />
                        <span className={plan.featured ? "text-white/70" : "text-ink/75"}>
                          {feature}
                        </span>
                      </li>
                    ))}
                    {plan.missing.map((feature) => (
                      <li
                        key={feature}
                        className={cn(
                          "flex items-start gap-2.5 text-[12.5px]",
                          plan.featured ? "text-white/25" : "text-muted-foreground/60",
                        )}
                      >
                        <Minus className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-lg border border-line bg-white px-5 py-4 sm:flex-row sm:items-center">
            <p className="text-[12.5px] text-muted-foreground">
              Нужен перенос данных из Excel или 1С? Поможем на внедрении — бесплатно на тарифе
              «Магазин».
            </p>
            <a
              href="mailto:hello@avitomarkettrack.ru"
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-[12.5px] font-medium text-cobalt"
            >
              Написать нам
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-paper pb-24 lg:pb-32">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="mono-label text-muted-foreground">вопросы</p>
              <h2 className="display-md mt-4 max-w-[12ch]">Коротко о главном</h2>
              <p className="mt-4 max-w-[34ch] text-[14px] leading-relaxed text-muted-foreground">
                Если чего-то не хватает — напишите, мы отвечаем в тот же день.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="border-t border-line">
                {faq.map((item, i) => {
                  const open = openFaq === i;
                  return (
                    <div key={item.q} className="border-b border-line">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(open ? null : i)}
                        className="flex w-full items-center justify-between gap-6 py-5 text-left"
                        aria-expanded={open}
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="font-mono text-[10px] text-muted-foreground">
                            0{i + 1}
                          </span>
                          <span className="font-display text-[15px] font-semibold tracking-tight">
                            {item.q}
                          </span>
                        </span>
                        <span className="relative grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line">
                          <span className="absolute h-px w-2.5 bg-ink" />
                          <span
                            className={cn(
                              "absolute h-2.5 w-px bg-ink transition-transform duration-300",
                              open && "scale-y-0",
                            )}
                          />
                        </span>
                      </button>
                      <motion.div
                        initial={false}
                        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
                        transition={{ duration: reduce ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[62ch] pb-5 pl-8 text-[13.5px] leading-relaxed text-muted-foreground">
                          {item.a}
                        </p>
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
