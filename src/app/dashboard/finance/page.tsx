"use client";

import { useMemo, useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Banknote,
  Download,
  Receipt,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { Panel } from "@/components/app/panel";
import { ExpenseDonut, IncomeExpenseChart } from "@/components/app/charts";
import { StatCard } from "@/components/app/stat-card";
import { Button } from "@/components/ui/button";
import { dateShort, money } from "@/lib/format";
import { monthly } from "@/lib/demo-data";
import { useDemo } from "@/lib/store";
import type { TransactionType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const periods = ["Неделя", "Месяц", "Квартал", "Год"];

const chartData = monthly.slice(-6).map((m) => ({
  month: m.month,
  income: m.revenue,
  expense: m.cost + Math.round(m.revenue * 0.08),
}));

export default function FinancePage() {
  const { transactions, purchases, suppliers } = useDemo();
  const [type, setType] = useState<"all" | TransactionType>("all");
  const [period, setPeriod] = useState("Месяц");

  const income = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const profit = income - expense;
  const margin = income > 0 ? Math.round((profit / income) * 100) : 0;

  const rows = useMemo(
    () => transactions.filter((t) => type === "all" || t.type === type),
    [transactions, type],
  );

  const expensesByCategory = useMemo(() => {
    const map = new Map<string, number>();
    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => map.set(t.category, (map.get(t.category) ?? 0) + t.amount));
    return [...map.entries()]
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  const totalExpenses = expensesByCategory.reduce((s, e) => s + e.value, 0);

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="деньги · финансы"
        title="Деньги и расчёты"
        description="Сколько заработали, сколько потратили и где деньги ещё в пути. Каждая операция связана с закупкой или заказом."
        actions={
          <>
            <div className="flex items-center gap-0.5 rounded-md border border-line bg-white p-0.5">
              {periods.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setPeriod(item)}
                  className={cn(
                    "rounded px-2 py-1.5 text-[11px] font-medium transition-colors",
                    period === item ? "bg-ink text-white" : "text-muted-foreground hover:text-ink",
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
            <Button
              variant="outline"
              onClick={() => toast("Отчёт", { description: "Выгрузка появится после подключения бухгалтерии." })}
              className="h-9 px-3 text-[12px]"
            >
              <Download className="h-3.5 w-3.5" />
              Отчёт
            </Button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="доходы" value={money(income)} hint="за декабрь" icon={ArrowDownLeft} spark={monthly.slice(-7).map((m) => m.revenue)} />
        <StatCard label="расходы" value={money(expense)} hint="закупки, доставка, возвраты" icon={ArrowUpRight} positive={false} spark={monthly.slice(-7).map((m) => m.cost)} />
        <StatCard label="прибыль" value={money(profit)} hint={`маржа ${margin}%`} icon={TrendingUp} delta={`${margin}%`} />
        <StatCard label="ожидает оплаты" value={money(purchases.reduce((s, p) => s + (p.total - p.paid), 0))} hint="поставщикам" icon={Wallet} />
      </div>

      <div className="grid gap-4 xl:grid-cols-12">
        <Panel
          className="xl:col-span-8"
          title="Доходы и расходы"
          hint="последние 6 месяцев · рубли"
          action={
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 font-mono text-[9px] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
                доход
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[9px] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-line" />
                расход
              </span>
            </div>
          }
          bodyClassName="p-3 pr-4 pt-4"
        >
          <IncomeExpenseChart data={chartData} height={250} />
        </Panel>

        <Panel className="xl:col-span-4" title="Структура расходов" hint={`${money(totalExpenses)} за период`}>
          <ExpenseDonut data={expensesByCategory} />
          <ul className="mt-2 space-y-2">
            {expensesByCategory.map((row, i) => (
              <li key={row.name} className="flex items-center gap-2">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: ["var(--cobalt)", "var(--mint)", "var(--orange)", "var(--amber)", "var(--slate)"][i % 5] }}
                />
                <span className="flex-1 truncate text-[11px] text-ink/70">{row.name}</span>
                <span className="font-mono text-[9.5px] text-muted-foreground">
                  {Math.round((row.value / totalExpenses) * 100)}%
                </span>
                <span className="w-20 text-right font-mono text-[9.5px] tabular-nums">
                  {money(row.value)}
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <div className="grid gap-4 xl:grid-cols-12">
        <Panel className="xl:col-span-7" title="Отчёт о прибыли" hint="декабрь 2026 · упрощённый P&L">
          <div className="space-y-3">
            {[
              { label: "Выручка от продаж", value: 486_200, pct: 100, tone: "bg-ink", strong: true },
              { label: "Себестоимость товара", value: -310_400, pct: 64, tone: "bg-ink/25" },
              { label: "Доставка и упаковка", value: -41_000, pct: 8, tone: "bg-ink/15" },
              { label: "Возвраты и брак", value: -22_300, pct: 5, tone: "bg-orange/60" },
              { label: "Комиссия Авито", value: -18_700, pct: 4, tone: "bg-amber/60" },
            ].map((row) => (
              <div key={row.label}>
                <div className="flex items-baseline justify-between gap-3">
                  <span className={cn("text-[11.5px]", row.strong && "font-medium")}>{row.label}</span>
                  <span
                    className={cn(
                      "font-mono text-[10.5px] tabular-nums",
                      row.value < 0 ? "text-muted-foreground" : "font-medium",
                    )}
                  >
                    {row.value < 0 ? "−" : ""}
                    {money(Math.abs(row.value))}
                  </span>
                </div>
                <div className="mt-1.5 flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-paper-deep">
                    <div className={cn("h-full rounded-full", row.tone)} style={{ width: `${row.pct}%` }} />
                  </div>
                  <span className="w-8 text-right font-mono text-[8.5px] text-muted-foreground">
                    {row.pct}%
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between rounded-lg bg-ink px-4 py-3 text-white">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/35">
                чистая прибыль
              </p>
              <p className="mt-0.5 font-display text-xl font-semibold tracking-tight">175 800 ₽</p>
            </div>
            <div className="text-right">
              <p className="font-mono text-[9px] text-white/35">маржа</p>
              <p className="text-[13px] font-semibold text-mint">36,2%</p>
            </div>
          </div>
        </Panel>

        <Panel
          className="xl:col-span-5"
          padded={false}
          title="Сверка оплат"
          hint="закупки и статус расчётов"
          action={
            <span className="inline-flex items-center gap-1 rounded-full bg-mint-soft px-2 py-0.5 font-mono text-[8.5px] text-mint">
              <ShieldCheck className="h-2.5 w-2.5" />
              сверено
            </span>
          }
        >
          <ul className="divide-y divide-line">
            {purchases.map((purchase) => {
              const supplier = suppliers.find((s) => s.id === purchase.supplierId);
              const paidPct = Math.round((purchase.paid / purchase.total) * 100);
              return (
                <li key={purchase.id} className="flex items-center gap-3 px-4 py-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded bg-paper text-ink/40">
                    <Receipt className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-medium">{purchase.number}</span>
                      <span
                        className={cn(
                          "rounded px-1 py-0.5 font-mono text-[8px]",
                          paidPct === 100
                            ? "bg-mint-soft text-mint"
                            : paidPct > 0
                              ? "bg-amber-soft text-amber"
                              : "bg-rose-soft text-rose",
                        )}
                      >
                        {paidPct === 100 ? "оплачено" : paidPct > 0 ? `${paidPct}%` : "не оплачено"}
                      </span>
                    </div>
                    <p className="truncate font-mono text-[9px] text-muted-foreground">
                      {supplier?.name}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10.5px] font-medium tabular-nums">{money(purchase.paid)}</p>
                    <p className="font-mono text-[8.5px] text-muted-foreground">из {money(purchase.total)}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Panel>
      </div>

      <Panel
        padded={false}
        title="Журнал операций"
        hint={`${rows.length} записей · ${money(rows.reduce((s, t) => s + (t.type === "income" ? t.amount : -t.amount), 0))} сальдо`}
        action={
          <div className="flex items-center gap-1">
            {(
              [
                ["all", "Все"],
                ["income", "Доходы"],
                ["expense", "Расходы"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setType(id)}
                className={cn(
                  "rounded px-2 py-1 font-mono text-[9px] transition-colors",
                  type === id ? "bg-ink text-white" : "text-muted-foreground hover:text-ink",
                )}
              >
                {label}
              </button>
            ))}
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead>
              <tr className="border-b border-line bg-paper/70">
                {["дата", "операция", "категория", "документ", "сумма"].map((head) => (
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
              {rows.map((tx) => (
                <tr key={tx.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-2.5 font-mono text-[9.5px] text-muted-foreground">
                    {dateShort(tx.date)}
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "grid h-6 w-6 place-items-center rounded",
                          tx.type === "income"
                            ? "bg-mint-soft text-mint"
                            : "bg-paper-deep text-ink/50",
                        )}
                      >
                        {tx.type === "income" ? (
                          <ArrowDownLeft className="h-3 w-3" />
                        ) : (
                          <ArrowUpRight className="h-3 w-3" />
                        )}
                      </span>
                      <span className="text-[11px]">{tx.note}</span>
                    </div>
                  </td>
                  <td className="px-4 py-2.5 font-mono text-[9.5px] text-muted-foreground">
                    {tx.category}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-[9.5px] text-muted-foreground">
                    {tx.ref}
                  </td>
                  <td
                    className={cn(
                      "px-4 py-2.5 text-right font-mono text-[10.5px] font-medium tabular-nums",
                      tx.type === "income" ? "text-mint" : "text-ink/70",
                    )}
                  >
                    {tx.type === "income" ? "+" : "−"}
                    {money(tx.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-paper px-4 py-3">
        <div className="flex items-center gap-2">
          <Banknote className="h-4 w-4 text-muted-foreground" />
          <p className="text-[11px] text-muted-foreground">
            Демо-данные. Подключение банка и сверка платежей появятся вместе с облачной версией.
          </p>
        </div>
        <p className="font-mono text-[9px] text-muted-foreground">обновлено 13.12.2026 · 12:04</p>
      </div>
    </div>
  );
}
