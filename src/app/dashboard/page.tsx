"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  CircleAlert,
  Package,
  PackageCheck,
  ShoppingCart,
  Tag,
  TrendingUp,
  Truck,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { Panel } from "@/components/app/panel";
import { StatCard } from "@/components/app/stat-card";
import { RevenueChart } from "@/components/app/charts";
import { ProductThumb } from "@/components/brand/product-thumb";
import { StatusBadge } from "@/components/brand/status-badge";
import { orderMeta, purchaseMeta, dateShort, money, productStatus } from "@/lib/format";
import { issues, monthly } from "@/lib/demo-data";
import { useDemo } from "@/lib/store";
import { cn } from "@/lib/utils";

const issueIcon = {
  delay: Truck,
  low_stock: Package,
  return: PackageCheck,
  payment: CircleAlert,
};

export default function OverviewPage() {
  const { purchases, orders, products, stockMoves, suppliers } = useDemo();

  const inTransit = purchases.filter((p) => p.status === "shipped" || p.status === "paid");
  const activeOrders = orders.filter(
    (o) => !["done", "returned", "cancelled"].includes(o.status),
  );
  const lowStock = products.filter((p) => p.stock <= p.minStock);
  const stockUnits = products.reduce((sum, p) => sum + p.stock, 0);
  const stockValue = products.reduce((sum, p) => sum + p.stock * p.cost, 0);
  const revenue = monthly.at(-1)?.revenue ?? 0;
  const profit = monthly.at(-1)?.profit ?? 0;

  const spark = monthly.slice(-7).map((m) => m.profit);

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="обзор · 13 декабря 2026"
        title="Пульс бизнеса"
        description="Что происходит с закупками, складом и продажами прямо сейчас. Все цифры — из демо-журнала операций."
        actions={
          <>
            <div className="flex items-center gap-0.5 rounded-md border border-line bg-white p-0.5">
              {["7 дней", "30 дней", "Квартал"].map((label, i) => (
                <button
                  key={label}
                  type="button"
                  className={cn(
                    "rounded px-2.5 py-1.5 text-[11.5px] font-medium transition-colors",
                    i === 1 ? "bg-ink text-white" : "text-muted-foreground hover:text-ink",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
            <Link
              href="/dashboard/purchases"
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-cobalt px-3 text-[12px] font-medium text-white transition-colors hover:bg-cobalt-deep"
            >
              <ShoppingCart className="h-3.5 w-3.5" />
              Новая закупка
            </Link>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="выручка · декабрь"
          value={money(revenue)}
          delta="+12,4%"
          hint="к ноябрю"
          icon={Banknote}
          spark={monthly.slice(-7).map((m) => m.revenue)}
        />
        <StatCard
          label="прибыль · декабрь"
          value={money(profit)}
          delta="36,2%"
          hint="маржа"
          icon={TrendingUp}
          spark={spark}
        />
        <StatCard
          label="закупки в пути"
          value={money(inTransit.reduce((s, p) => s + p.total, 0))}
          hint={`${inTransit.length} закупки · ожидаем поставку`}
          icon={Truck}
          delta="2 даты"
          positive={false}
        />
        <StatCard
          label="заказы в работе"
          value={`${activeOrders.length}`}
          delta="+3"
          hint={`средний чек ${money(6480)}`}
          icon={PackageCheck}
          spark={monthly.slice(-7).map((m) => m.orders)}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-12">
        <Panel
          className="xl:col-span-8"
          title="Выручка и прибыль"
          hint="январь — декабрь 2026 · рубли"
          action={
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 font-mono text-[9px] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
                выручка
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[9px] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-mint" />
                прибыль
              </span>
            </div>
          }
          bodyClassName="p-3 pr-4 pt-4"
        >
          <RevenueChart data={monthly} />
          <div className="mt-2 grid grid-cols-3 divide-x divide-line border-t border-line pt-3">
            {[
              ["выручка за год", money(monthly.reduce((s, m) => s + m.revenue, 0))],
              ["прибыль за год", money(monthly.reduce((s, m) => s + m.profit, 0))],
              ["заказов за год", `${monthly.reduce((s, m) => s + m.orders, 0)}`],
            ].map(([label, value]) => (
              <div key={label} className="px-3 first:pl-0 last:pr-0">
                <p className="font-mono text-[8.5px] uppercase tracking-[0.1em] text-muted-foreground">
                  {label}
                </p>
                <p className="mt-1 text-[13px] font-semibold tabular-nums">{value}</p>
              </div>
            ))}
          </div>
        </Panel>

        <div className="space-y-4 xl:col-span-4">
          <Panel
            title="Требует внимания"
            hint={`${issues.length + (lowStock.length > 0 ? 1 : 0)} события`}
            bodyClassName="p-0"
            action={
              <span className="rounded-full bg-orange-soft px-2 py-0.5 font-mono text-[9px] text-orange">
                live
              </span>
            }
          >
            <ul className="divide-y divide-line">
              {issues.map((issue) => {
                const Icon = issueIcon[issue.kind];
                return (
                  <li key={issue.id}>
                    <Link
                      href={issue.href}
                      className="group flex items-start gap-3 px-4 py-3 transition-colors hover:bg-paper"
                    >
                      <span
                        className={cn(
                          "mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-md",
                          issue.kind === "delay" || issue.kind === "return"
                            ? "bg-orange-soft text-orange"
                            : "bg-amber-soft text-amber",
                        )}
                      >
                        <Icon className="h-3.5 w-3.5" strokeWidth={1.8} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[12px] font-medium leading-tight">
                          {issue.title}
                        </span>
                        <span className="mt-0.5 block text-[10.5px] leading-snug text-muted-foreground">
                          {issue.detail}
                        </span>
                      </span>
                      <ArrowUpRight className="mt-1 h-3 w-3 shrink-0 text-line transition-colors group-hover:text-ink" />
                    </Link>
                  </li>
                );
              })}
              {lowStock.slice(0, 2).map((product) => (
                <li key={product.id}>
                  <Link
                    href="/dashboard/warehouse"
                    className="group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-paper"
                  >
                    <ProductThumb
                      src={product.photo}
                      alt={product.title}
                      className="h-9 w-9 shrink-0 rounded-md"
                      sizes="36px"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[12px] font-medium">{product.title}</span>
                      <span className="mt-0.5 block font-mono text-[9.5px] text-orange">
                        осталось {product.stock} · мин. {product.minStock}
                      </span>
                    </span>
                    <ArrowUpRight className="h-3 w-3 shrink-0 text-line group-hover:text-ink" />
                  </Link>
                </li>
              ))}
            </ul>
          </Panel>

          <div className="rounded-lg border border-line bg-ink p-4 text-white">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">
                склад · сводка
              </span>
              <Package className="h-4 w-4 text-white/30" />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <p className="font-display text-xl font-semibold tracking-tight">{stockUnits}</p>
                <p className="font-mono text-[9px] text-white/35">единиц на складе</p>
              </div>
              <div>
                <p className="font-display text-xl font-semibold tracking-tight">{money(stockValue)}</p>
                <p className="font-mono text-[9px] text-white/35">по себестоимости</p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
              <span className="font-mono text-[9px] text-white/35">
                {lowStock.length} SKU ниже минимума
              </span>
              <Link
                href="/dashboard/warehouse"
                className="inline-flex items-center gap-1 font-mono text-[9px] text-white/60 hover:text-white"
              >
                склад <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-12">
        <Panel
          className="xl:col-span-7"
          title="Последние заказы"
          hint={`${activeOrders.length} в работе · Авито`}
          bodyClassName="p-0"
          action={
            <Link
              href="/dashboard/orders"
              className="inline-flex items-center gap-1 font-mono text-[9.5px] text-muted-foreground hover:text-ink"
            >
              все заказы <ArrowRight className="h-3 w-3" />
            </Link>
          }
        >
          <div className="divide-y divide-line">
            {orders.slice(0, 5).map((order) => {
              const product = products.find((p) => p.id === order.productId);
              const meta = orderMeta[order.status];
              return (
                <Link
                  key={order.id}
                  href="/dashboard/orders"
                  className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-paper"
                >
                  <ProductThumb
                    src={product?.photo}
                    alt={product?.title ?? ""}
                    className="h-9 w-9 shrink-0 rounded-md"
                    sizes="36px"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-[12px] font-medium">{product?.title}</span>
                      <span className="font-mono text-[9px] text-muted-foreground">{order.number}</span>
                    </div>
                    <p className="mt-0.5 truncate font-mono text-[9.5px] text-muted-foreground">
                      {order.customer} · {order.city} · {dateShort(order.createdAt)}
                    </p>
                  </div>
                  <StatusBadge
                    label={meta.label}
                    className={meta.className}
                    size="sm"
                    dot={false}
                  />
                  <span className="w-16 text-right text-[12px] font-semibold tabular-nums">
                    {money(order.price)}
                  </span>
                </Link>
              );
            })}
          </div>
        </Panel>

        <Panel
          className="xl:col-span-5"
          title="Движение склада"
          hint="последние операции"
          bodyClassName="p-0"
          action={
            <Link
              href="/dashboard/warehouse"
              className="inline-flex items-center gap-1 font-mono text-[9.5px] text-muted-foreground hover:text-ink"
            >
              журнал <ArrowRight className="h-3 w-3" />
            </Link>
          }
        >
          <ul className="divide-y divide-line">
            {stockMoves.slice(0, 5).map((move) => {
              const product = products.find((p) => p.id === move.productId);
              return (
                <li key={move.id} className="flex items-center gap-3 px-4 py-2.5">
                  <span
                    className={cn(
                      "grid h-6 w-6 shrink-0 place-items-center rounded font-mono text-[10px] font-semibold",
                      move.type === "in" || move.type === "return"
                        ? "bg-mint-soft text-mint"
                        : "bg-paper-deep text-ink/60",
                    )}
                  >
                    {move.type === "in" || move.type === "return" ? "+" : "−"}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11.5px] font-medium">{product?.title}</p>
                    <p className="truncate font-mono text-[9px] text-muted-foreground">
                      {move.note}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-[10px] font-medium">
                      {move.type === "out" ? "−" : "+"}
                      {move.qty}
                    </p>
                    <p className="font-mono text-[8.5px] text-muted-foreground">
                      {dateShort(move.date)}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Panel>
      </div>

      <Panel
        title="Закупки по этапам"
        hint="нажмите на карточку, чтобы открыть журнал закупок"
        bodyClassName="p-4"
        action={
          <Link
            href="/dashboard/purchases"
            className="inline-flex items-center gap-1 font-mono text-[9.5px] text-muted-foreground hover:text-ink"
          >
            все закупки <ArrowRight className="h-3 w-3" />
          </Link>
        }
      >
        <div className="grid gap-3 md:grid-cols-3 xl:grid-cols-5">
          {[
            { status: "ordered" as const, label: "Заказано" },
            { status: "paid" as const, label: "Оплачено" },
            { status: "shipped" as const, label: "В пути" },
            { status: "delayed" as const, label: "Задержано" },
            { status: "received" as const, label: "Принято" },
          ].map((column) => {
            const rows = purchases.filter((p) => p.status === column.status);
            const meta = purchaseMeta[column.status];
            return (
              <div key={column.status} className="rounded-lg border border-line bg-paper/60 p-3">
                <div className="flex items-center justify-between">
                  <span className={cn("rounded-full px-1.5 py-0.5 text-[9px] font-medium", meta.className)}>
                    {meta.label}
                  </span>
                  <span className="font-mono text-[9px] text-muted-foreground">{rows.length}</span>
                </div>
                <div className="mt-2.5 space-y-2">
                  {rows.length === 0 ? (
                    <p className="py-3 text-center font-mono text-[9px] text-muted-foreground/60">
                      пусто
                    </p>
                  ) : (
                    rows.map((row) => (
                      <Link
                        key={row.id}
                        href="/dashboard/purchases"
                        className="block rounded-md border border-line bg-white p-2.5 transition-colors hover:border-ink/20"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[9.5px] font-medium">{row.number}</span>
                          <span className="font-mono text-[9px] text-muted-foreground">
                            {dateShort(row.eta)}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-[10.5px] text-ink/75">
                          {suppliers.find((s) => s.id === row.supplierId)?.name}
                        </p>
                        <p className="mt-1 font-mono text-[9px] font-medium">{money(row.total)}</p>
                      </Link>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Panel>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Поставщики", value: `${suppliers.filter((s) => s.active).length}`, hint: `${suppliers.length} в справочнике`, href: "/dashboard/suppliers", icon: Users },
          { label: "Товары", value: `${products.length}`, hint: `${products.filter((p) => productStatus(p.stock, p.minStock) === "in_stock").length} в наличии`, href: "/dashboard/products", icon: Package },
          { label: "Объявления", value: "4", hint: "2 активны", href: "/dashboard/listings", icon: Tag },
          { label: "Заказы сегодня", value: "1", hint: "АВ-2083 · 4 600 ₽", href: "/dashboard/orders", icon: ShoppingCart },
        ].map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="group flex items-center gap-3 rounded-lg border border-line bg-white p-3.5 transition-colors hover:border-ink/20"
          >
            <span className="grid h-9 w-9 place-items-center rounded-md bg-paper text-ink/45 transition-colors group-hover:text-cobalt">
              <item.icon className="h-4 w-4" strokeWidth={1.7} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="mono-label block text-muted-foreground">{item.label}</span>
              <span className="mt-0.5 flex items-baseline gap-2">
                <span className="font-display text-base font-semibold tracking-tight">{item.value}</span>
                <span className="truncate font-mono text-[9px] text-muted-foreground">{item.hint}</span>
              </span>
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-line transition-transform group-hover:translate-x-0.5 group-hover:text-ink" />
          </Link>
        ))}
      </div>
    </div>
  );
}
