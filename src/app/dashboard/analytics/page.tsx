"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Clock,
  Download,
  Eye,
  Percent,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { Panel } from "@/components/app/panel";
import { CategoryBars, OrdersChart, RevenueChart } from "@/components/app/charts";
import { StatCard } from "@/components/app/stat-card";
import { Button } from "@/components/ui/button";
import { byCategory, monthly, weekSales } from "@/lib/demo-data";
import { money } from "@/lib/format";
import { useDemo } from "@/lib/store";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const periods = [
  { id: "3м", months: 3 },
  { id: "6м", months: 6 },
  { id: "12м", months: 12 },
] as const;

export default function AnalyticsPage() {
  const { orders, products, listings } = useDemo();
  const [period, setPeriod] = useState<(typeof periods)[number]["id"]>("6м");
  const months = periods.find((p) => p.id === period)?.months ?? 6;

  const data = useMemo(() => monthly.slice(-months), [months]);
  const revenue = data.reduce((s, m) => s + m.revenue, 0);
  const profit = data.reduce((s, m) => s + m.profit, 0);
  const orderCount = data.reduce((s, m) => s + m.orders, 0);
  const margin = Math.round((profit / revenue) * 100);

  const topProducts = useMemo(() => {
    return products
      .map((product) => {
        const sold = orders.filter((o) => o.productId === product.id && !["returned", "cancelled"].includes(o.status));
        return {
          ...product,
          sold: sold.length,
          revenue: sold.reduce((s, o) => s + o.price, 0),
          margin: Math.round(((product.price - product.cost) / product.price) * 100),
        };
      })
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 6);
  }, [orders, products]);

  const views = listings.reduce((s, l) => s + l.views, 0);
  const favorites = listings.reduce((s, l) => s + l.favorites, 0);
  const done = orders.filter((o) => o.status === "done").length;
  const funnel = [
    { label: "показы объявлений", value: views, width: 100 },
    { label: "добавили в избранное", value: favorites, width: Math.max(6, (favorites / views) * 100 * 4) },
    { label: "оформили заказ", value: orders.length, width: Math.max(4, (orders.length / views) * 100 * 14) },
    { label: "получили товар", value: done, width: Math.max(3, (done / views) * 100 * 18) },
  ];

  const weekMax = Math.max(...weekSales.map((d) => d.value));

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="деньги · аналитика"
        title="Аналитика оборота"
        description="Что приносит деньги, что залёживается и где теряется конверсия. Все отчёты считаются из одного журнала операций."
        actions={
          <>
            <div className="flex items-center gap-0.5 rounded-md border border-line bg-white p-0.5">
              {periods.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPeriod(item.id)}
                  className={cn(
                    "rounded px-2.5 py-1.5 text-[11.5px] font-medium transition-colors",
                    period === item.id ? "bg-ink text-white" : "text-muted-foreground hover:text-ink",
                  )}
                >
                  {item.id}
                </button>
              ))}
            </div>
            <Button
              variant="outline"
              onClick={() => toast("Отчёт сформирован", { description: "PDF-выгрузка будет доступна в облачной версии." })}
              className="h-9 px-3 text-[12px]"
            >
              <Download className="h-3.5 w-3.5" />
              Скачать
            </Button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label={`выручка · ${period}`}
          value={money(revenue)}
          delta="+12,4%"
          hint="к прошлому периоду"
          icon={BarChart3}
          spark={data.map((m) => m.revenue)}
        />
        <StatCard
          label="прибыль"
          value={money(profit)}
          delta={`${margin}%`}
          hint="маржа"
          icon={TrendingUp}
          spark={data.map((m) => m.profit)}
        />
        <StatCard
          label="заказов"
          value={`${orderCount}`}
          delta="+8,2%"
          hint={`средний чек ${money(Math.round(revenue / orderCount))}`}
          icon={ShoppingCart}
        />
        <StatCard
          label="оборачиваемость"
          value="18 дней"
          delta="−2 дня"
          hint="быстрее прошлого периода"
          icon={Clock}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-12">
        <Panel
          className="xl:col-span-8"
          title="Динамика выручки и прибыли"
          hint={`${period} · рубли`}
          action={
            <div className="flex items-center gap-3">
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
          <RevenueChart data={data} height={280} />
        </Panel>

        <Panel className="xl:col-span-4" title="Воронка продаж" hint="от показа до получения товара">
          <div className="space-y-3.5">
            {funnel.map((row, i) => (
              <div key={row.label}>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[11px] text-ink/70">{row.label}</span>
                  <span className="font-mono text-[10px] font-medium tabular-nums">
                    {row.value.toLocaleString("ru-RU")}
                  </span>
                </div>
                <div className="mt-1.5 h-6 overflow-hidden rounded bg-paper-deep/70">
                  <div
                    className={cn(
                      "flex h-full items-center rounded px-2 font-mono text-[8px] text-white",
                      i === 0 ? "bg-ink" : i === 1 ? "bg-cobalt" : i === 2 ? "bg-mint" : "bg-amber",
                    )}
                    style={{ width: `${row.width}%` }}
                  >
                    {i > 0 ? `${Math.round((row.value / funnel[i - 1].value) * 100)}%` : "100%"}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
            <span className="font-mono text-[9px] text-muted-foreground">конверсия в заказ</span>
            <span className="font-mono text-[11px] font-semibold text-mint">
              {((orders.length / views) * 100).toFixed(1)}%
            </span>
          </div>
          <p className="mt-2 text-[10.5px] leading-relaxed text-muted-foreground">
            Показы и избранное — из объявлений. Заказы появляются после подключения Авито.
          </p>
        </Panel>
      </div>

      <div className="grid gap-4 xl:grid-cols-12">
        <Panel className="xl:col-span-5" title="По категориям" hint="выручка и маржа за период">
          <CategoryBars data={byCategory} />
          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-line pt-3">
            {[
              ["лучшая маржа", "Аксессуары", "39%"],
              ["быстрый оборот", "Обувь", "14 дней"],
            ].map(([label, value, extra]) => (
              <div key={label}>
                <p className="font-mono text-[8.5px] text-muted-foreground">{label}</p>
                <p className="mt-0.5 text-[11.5px] font-medium">
                  {value} <span className="font-mono text-[9px] text-mint">{extra}</span>
                </p>
              </div>
            ))}
          </div>
        </Panel>

        <Panel className="xl:col-span-3" title="Заказы по месяцам" hint="количество">
          <OrdersChart data={data} height={186} />
          <div className="mt-2 border-t border-line pt-3">
            <p className="font-mono text-[8.5px] text-muted-foreground">среднее в месяц</p>
            <p className="mt-0.5 text-[15px] font-semibold tabular-nums">
              {Math.round(orderCount / data.length)} заказов
            </p>
          </div>
        </Panel>

        <Panel className="xl:col-span-4" title="Продажи за неделю" hint="выручка по дням">
          <div className="flex h-[150px] items-end gap-2">
            {weekSales.map((day, i) => (
              <div key={day.day} className="flex flex-1 flex-col items-center gap-1.5">
                <span className="font-mono text-[8px] text-muted-foreground">
                  {Math.round(day.value / 1000)}к
                </span>
                <div
                  className={cn(
                    "w-full rounded-t",
                    i === 5 ? "bg-cobalt" : "bg-ink/15",
                  )}
                  style={{ height: `${(day.value / weekMax) * 100}%` }}
                />
                <span className="font-mono text-[8.5px] text-muted-foreground">{day.day}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
            <span className="font-mono text-[9px] text-muted-foreground">лучший день · суббота</span>
            <span className="font-mono text-[10px] font-medium">{money(71_600)}</span>
          </div>
        </Panel>
      </div>

      <Panel
        padded={false}
        title="Топ товаров"
        hint="по выручке за период · демо-данные"
        action={
          <Link
            href="/dashboard/products"
            className="inline-flex items-center gap-1 font-mono text-[9.5px] text-muted-foreground hover:text-ink"
          >
            каталог <ArrowRight className="h-3 w-3" />
          </Link>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="border-b border-line bg-paper/70">
                {["товар", "категория", "продаж", "выручка", "маржа", "остаток", ""].map((head) => (
                  <th
                    key={head}
                    className="px-4 py-2 font-mono text-[9px] font-normal uppercase tracking-[0.08em] text-muted-foreground"
                  >
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {topProducts.map((product) => (
                <tr key={product.id} className="group border-b border-line last:border-0">
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="grid h-6 w-6 place-items-center rounded bg-paper font-mono text-[8px] text-muted-foreground">
                        {product.sku.slice(-2)}
                      </span>
                      <span className="text-[11.5px] font-medium">{product.title}</span>
                    </div>
                  </td>
                  <td className="px-4 py-2.5 font-mono text-[9.5px] text-muted-foreground">
                    {product.category}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-[10px]">{product.sold}</td>
                  <td className="px-4 py-2.5 font-mono text-[10px] font-medium">
                    {money(product.revenue)}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-[10px] text-mint">{product.margin}%</td>
                  <td className="px-4 py-2.5 font-mono text-[10px] text-muted-foreground">
                    {product.stock} шт
                  </td>
                  <td className="px-3 py-2.5 text-right">
                    <ArrowUpRight className="ml-auto h-3 w-3 text-line group-hover:text-ink" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { icon: Eye, label: "показы", value: views.toLocaleString("ru-RU"), hint: "по всем объявлениям" },
          { icon: Percent, label: "интерес", value: `${((favorites / views) * 100).toFixed(1)}%`, hint: "добавления в избранное" },
          { icon: ShoppingCart, label: "средний чек", value: money(Math.round(revenue / orderCount)), hint: "за период" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-3 rounded-lg border border-line bg-white px-4 py-3">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-paper text-ink/45">
              <item.icon className="h-4 w-4" strokeWidth={1.7} />
            </span>
            <div>
              <p className="mono-label text-muted-foreground">{item.label}</p>
              <p className="mt-0.5 text-[14px] font-semibold tabular-nums">{item.value}</p>
            </div>
            <p className="ml-auto hidden font-mono text-[9px] text-muted-foreground sm:block">
              {item.hint}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
