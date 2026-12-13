"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Search, SlidersHorizontal } from "lucide-react";
import { Barcode, RuleLabel } from "@/components/brand/decor";
import { ProductThumb } from "@/components/brand/product-thumb";
import { orderMeta, purchaseMeta } from "@/lib/format";
import { listings, orders, products, purchases, suppliers } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

const tabs = ["Закупки", "Склад", "Заказы", "Аналитика"] as const;
type Tab = (typeof tabs)[number];

export function ShowcaseSection() {
  const [tab, setTab] = useState<Tab>("Закупки");
  const reduce = useReducedMotion();

  return (
    <section id="product" className="scroll-mt-20 bg-paper py-24 lg:py-32">
      <div className="wrap">
        <RuleLabel index="03" className="mb-14">
          продукт
        </RuleLabel>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="display-lg max-w-[18ch] lg:col-span-7">
            Целый кабинет, а не одна таблица<span className="text-cobalt">.</span>
          </h2>
          <p className="max-w-[38ch] text-[15px] leading-relaxed text-muted-foreground lg:col-span-5 lg:justify-self-end">
            Четыре рабочих экрана закрывают цикл: что закупили, что лежит на складе, что продано
            и сколько на этом заработали.
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-xl border border-line bg-white shadow-[0_24px_80px_-40px_rgba(11,14,16,.3)]">
          <div className="flex items-center justify-between border-b border-line bg-paper-deep/50 px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-line" />
              <span className="h-2 w-2 rounded-full bg-line" />
              <span className="h-2 w-2 rounded-full bg-line" />
              <span className="ml-3 hidden font-mono text-[10px] text-muted-foreground sm:block">
                оборот / рабочее пространство
              </span>
            </div>
            <span className="font-mono text-[9px] text-muted-foreground">демо-режим</span>
          </div>

          <div className="border-b border-line px-4 pt-4 sm:px-6">
            <div className="flex gap-1 overflow-x-auto no-scrollbar" role="tablist" aria-label="Экраны системы">
              {tabs.map((item) => (
                <button
                  key={item}
                  role="tab"
                  aria-selected={tab === item}
                  onClick={() => setTab(item)}
                  className={cn(
                    "relative shrink-0 px-4 pb-3 text-[13px] font-medium transition-colors",
                    tab === item ? "text-ink" : "text-muted-foreground hover:text-ink",
                  )}
                >
                  {item}
                  {tab === item ? (
                    <motion.span
                      layoutId="showcase-tab"
                      className="absolute inset-x-3 -bottom-px h-0.5 bg-cobalt"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  ) : null}
                </button>
              ))}
            </div>
          </div>

          <div className="relative min-h-[480px] bg-[#fafaf6] p-4 sm:p-6">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={tab}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                {tab === "Закупки" ? <PurchasesMock /> : null}
                {tab === "Склад" ? <WarehouseMock /> : null}
                {tab === "Заказы" ? <OrdersMock /> : null}
                {tab === "Аналитика" ? <AnalyticsMock /> : null}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between border-t border-line bg-paper-deep/50 px-4 py-2.5">
            <Barcode className="h-3.5 text-ink/25" bars={14} />
            <span className="font-mono text-[9px] text-muted-foreground">данные обновлены только что</span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-[52ch] text-[13px] leading-relaxed text-muted-foreground">
            Все экраны работают в демо-режиме: статусы, остатки и суммы можно менять, данные
            сохраняются до перезагрузки страницы.
          </p>
          <a
            href="/dashboard"
            className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-cobalt"
          >
            Открыть полный кабинет
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

function MockHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h3 className="font-display text-lg font-semibold tracking-tight">{title}</h3>
        <p className="mt-0.5 font-mono text-[10px] text-muted-foreground">{subtitle}</p>
      </div>
      <div className="flex items-center gap-2 rounded-md border border-line bg-white px-2.5 py-1.5 text-[10px] text-muted-foreground">
        <Search className="h-3 w-3" />
        Поиск
        <span className="ml-6 rounded border border-line px-1 font-mono text-[8px]">⌘K</span>
      </div>
    </div>
  );
}

function PurchasesMock() {
  const rows = purchases.slice(0, 4);
  return (
    <div>
      <MockHeader title="Закупки" subtitle="декабрь 2026 · 5 закупок" />
      <div className="overflow-hidden rounded-lg border border-line bg-white">
        <div className="grid grid-cols-[110px_1fr_130px_100px] gap-3 border-b border-line bg-paper px-3 py-2 font-mono text-[9px] text-muted-foreground">
          <span>номер</span>
          <span>поставщик</span>
          <span>статус</span>
          <span className="text-right">сумма</span>
        </div>
        {rows.map((row) => {
          const meta = purchaseMeta[row.status];
          return (
            <div
              key={row.id}
              className="grid grid-cols-[110px_1fr_130px_100px] items-center gap-3 border-b border-line px-3 py-3 last:border-0"
            >
              <span className="font-mono text-[10px] font-medium">{row.number}</span>
              <div className="min-w-0">
                <p className="truncate text-[11px] font-medium">
                  {suppliers.find((s) => s.id === row.supplierId)?.name}
                </p>
                <p className="truncate font-mono text-[9px] text-muted-foreground">
                  {row.items.length} позиции · до {row.eta}
                </p>
              </div>
              <span className={cn("w-fit rounded-full px-2 py-0.5 text-[10px] font-medium", meta.className)}>
                {meta.label}
              </span>
              <span className="text-right text-[11px] font-semibold tabular-nums">
                {row.total.toLocaleString("ru-RU")} ₽
              </span>
            </div>
          );
        })}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {[
          ["В пути", "2 закупки", "147 000 ₽"],
          ["Принято", "1 закупка", "73 200 ₽"],
          ["Проблемы", "1 закупка", "54 000 ₽"],
        ].map(([label, count, sum]) => (
          <div key={label} className="rounded-md border border-line bg-white px-3 py-2.5">
            <p className="font-mono text-[9px] text-muted-foreground">{label}</p>
            <p className="mt-1 text-[11px] font-medium">{count}</p>
            <p className="font-mono text-[9px] text-muted-foreground">{sum}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function WarehouseMock() {
  return (
    <div>
      <MockHeader title="Склад" subtitle={`${products.length} SKU · 71 единица`} />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {products.slice(0, 4).map((product) => (
          <div key={product.id} className="overflow-hidden rounded-lg border border-line bg-white">
            <ProductThumb
              src={product.photo}
              alt={product.title}
              className="h-28 w-full"
              sizes="(max-width: 640px) 50vw, 200px"
            />
            <div className="p-2.5">
              <p className="truncate text-[11px] font-medium">{product.title}</p>
              <p className="mt-0.5 font-mono text-[8.5px] text-muted-foreground">{product.sku}</p>
              <div className="mt-2 flex items-center justify-between">
                <span
                  className={cn(
                    "font-mono text-[9px]",
                    product.stock <= product.minStock ? "text-orange" : "text-mint",
                  )}
                >
                  {product.stock} шт
                </span>
                <span className="font-mono text-[9px]">{product.price.toLocaleString("ru-RU")} ₽</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-lg border border-line bg-white p-3">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[9px] text-muted-foreground">требуют пополнения</p>
          <SlidersHorizontal className="h-3 w-3 text-muted-foreground" />
        </div>
        {products
          .filter((p) => p.stock <= p.minStock)
          .slice(0, 3)
          .map((p) => (
            <div key={p.id} className="mt-2 flex items-center justify-between border-t border-line pt-2">
              <span className="text-[11px]">{p.title}</span>
              <span className="font-mono text-[9px] text-orange">
                осталось {p.stock} из мин. {p.minStock}
              </span>
            </div>
          ))}
      </div>
    </div>
  );
}

function OrdersMock() {
  const columns = [
    { title: "Новые", statuses: ["new"] as const },
    { title: "В работе", statuses: ["paid", "shipped"] as const },
    { title: "Завершены", statuses: ["delivered", "done"] as const },
  ];
  return (
    <div>
      <MockHeader title="Заказы" subtitle="8 заказов · 7 в работе" />
      <div className="grid gap-3 sm:grid-cols-3">
        {columns.map((column) => {
          const items = orders.filter((o) => (column.statuses as readonly string[]).includes(o.status));
          return (
            <div key={column.title} className="rounded-lg bg-paper-deep/60 p-2.5">
              <div className="flex items-center justify-between px-1">
                <span className="font-mono text-[9px] text-muted-foreground">{column.title}</span>
                <span className="rounded-full bg-white px-1.5 py-0.5 font-mono text-[8px]">
                  {items.length}
                </span>
              </div>
              <div className="mt-2 space-y-2">
                {items.slice(0, 3).map((order) => {
                  const product = products.find((p) => p.id === order.productId);
                  const meta = orderMeta[order.status];
                  return (
                    <div key={order.id} className="rounded-md border border-line bg-white p-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-[10.5px] font-medium leading-tight">{product?.title}</p>
                        <span className="font-mono text-[8.5px] text-muted-foreground">{order.number}</span>
                      </div>
                      <p className="mt-1 font-mono text-[8.5px] text-muted-foreground">
                        {order.customer} · {order.city}
                      </p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className={cn("rounded-full px-1.5 py-0.5 text-[8.5px]", meta.className)}>
                          {meta.label}
                        </span>
                        <span className="font-mono text-[9px] font-medium">
                          {order.price.toLocaleString("ru-RU")} ₽
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {listings.slice(0, 4).map((listing) => (
          <span
            key={listing.id}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-2.5 py-1 font-mono text-[9px] text-muted-foreground"
          >
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                listing.status === "active" ? "bg-mint" : "bg-amber",
              )}
            />
            {listing.status === "active" ? "активно" : "на проверке"} · {listing.views} просмотров
          </span>
        ))}
      </div>
    </div>
  );
}

function AnalyticsMock() {
  return (
    <div>
      <MockHeader title="Аналитика" subtitle="декабрь 2026 · демо" />
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          ["Выручка", "486 200 ₽", "+12,4%"],
          ["Прибыль", "175 800 ₽", "36,2%"],
          ["Средний чек", "6 480 ₽", "+3,1%"],
        ].map(([label, value, delta]) => (
          <div key={label} className="rounded-lg border border-line bg-white p-3">
            <p className="font-mono text-[9px] text-muted-foreground">{label}</p>
            <p className="mt-1.5 text-[16px] font-semibold tabular-nums">{value}</p>
            <p className="mt-0.5 font-mono text-[9px] text-mint">{delta}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 grid gap-3 lg:grid-cols-[1.5fr_1fr]">
        <div className="rounded-lg border border-line bg-white p-3">
          <p className="font-mono text-[9px] text-muted-foreground">выручка по месяцам</p>
          <div className="mt-3 flex h-32 items-end gap-2">
            {[
              42, 52, 58, 49, 63, 71, 76, 68, 79, 86, 82, 92,
            ].map((h, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <div
                  className={cn("w-full rounded-[2px]", i === 11 ? "bg-cobalt" : "bg-ink/15")}
                  style={{ height: `${h}%` }}
                />
                <span className="font-mono text-[7px] text-muted-foreground">
                  {["я", "ф", "м", "а", "м", "и", "и", "а", "с", "о", "н", "д"][i]}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-line bg-white p-3">
          <p className="font-mono text-[9px] text-muted-foreground">маржа по категориям</p>
          <div className="mt-3 space-y-3">
            {[
              ["Обувь", 38],
              ["Электроника", 32],
              ["Одежда", 35],
              ["Аксессуары", 39],
            ].map(([label, margin]) => (
              <div key={String(label)}>
                <div className="flex justify-between font-mono text-[9px]">
                  <span>{label}</span>
                  <span>{margin}%</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-paper-deep">
                  <div className="h-full rounded-full bg-cobalt" style={{ width: `${margin}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
