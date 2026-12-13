"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { compactMoney, money } from "@/lib/format";

const axisTick = {
  fontSize: 9,
  fill: "#5c605b",
  fontFamily: "var(--font-mono)",
} as const;

const tooltipStyle = {
  background: "#ffffff",
  border: "1px solid var(--line)",
  borderRadius: 8,
  fontSize: 11,
  boxShadow: "0 14px 40px -18px rgba(11,14,16,.35)",
  padding: "8px 10px",
} as const;

const labelStyle = {
  fontFamily: "var(--font-mono)",
  fontSize: 9,
  color: "#6d716c",
  marginBottom: 4,
} as const;

export function RevenueChart({
  data,
  height = 260,
}: {
  data: { month: string; revenue: number; profit: number }[];
  height?: number;
}) {
  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
          <defs>
            <linearGradient id="fill-revenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--cobalt)" stopOpacity={0.28} />
              <stop offset="100%" stopColor="var(--cobalt)" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="fill-profit" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--mint)" stopOpacity={0.22} />
              <stop offset="100%" stopColor="var(--mint)" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="var(--line)" strokeDasharray="2 4" vertical={false} />
          <XAxis dataKey="month" tick={axisTick} axisLine={false} tickLine={false} dy={4} />
          <YAxis
            tick={axisTick}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v: number) => `${Math.round(v / 1000)}к`}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            labelStyle={labelStyle}
            formatter={(value, name) => [money(Number(value)), name === "revenue" ? "Выручка" : "Прибыль"]}
          />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="var(--cobalt)"
            strokeWidth={2}
            fill="url(#fill-revenue)"
            activeDot={{ r: 3.5, strokeWidth: 2, stroke: "#fff" }}
          />
          <Area
            type="monotone"
            dataKey="profit"
            stroke="var(--mint)"
            strokeWidth={2}
            fill="url(#fill-profit)"
            activeDot={{ r: 3.5, strokeWidth: 2, stroke: "#fff" }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function IncomeExpenseChart({
  data,
  height = 220,
}: {
  data: { month: string; income: number; expense: number }[];
  height?: number;
}) {
  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -18 }} barGap={3}>
          <CartesianGrid stroke="var(--line)" strokeDasharray="2 4" vertical={false} />
          <XAxis dataKey="month" tick={axisTick} axisLine={false} tickLine={false} dy={4} />
          <YAxis
            tick={axisTick}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v: number) => `${Math.round(v / 1000)}к`}
          />
          <Tooltip
            cursor={{ fill: "rgba(11,14,16,.035)" }}
            contentStyle={tooltipStyle}
            labelStyle={labelStyle}
            formatter={(value, name) => [money(Number(value)), name === "income" ? "Доход" : "Расход"]}
          />
          <Bar dataKey="income" fill="var(--cobalt)" radius={[3, 3, 0, 0]} maxBarSize={18} />
          <Bar dataKey="expense" fill="var(--line)" radius={[3, 3, 0, 0]} maxBarSize={18} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function OrdersChart({
  data,
  height = 200,
}: {
  data: { month: string; orders: number }[];
  height?: number;
}) {
  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -26 }}>
          <CartesianGrid stroke="var(--line)" strokeDasharray="2 4" vertical={false} />
          <XAxis dataKey="month" tick={axisTick} axisLine={false} tickLine={false} dy={4} />
          <YAxis tick={axisTick} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={tooltipStyle}
            labelStyle={labelStyle}
            formatter={(value) => [`${value} заказов`, "Заказы"]}
          />
          <Line
            type="monotone"
            dataKey="orders"
            stroke="var(--orange)"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 3.5, strokeWidth: 2, stroke: "#fff" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function CategoryBars({
  data,
}: {
  data: { category: string; revenue: number; profit: number }[];
}) {
  const max = Math.max(...data.map((d) => d.revenue));
  return (
    <div className="space-y-4">
      {data.map((row) => (
        <div key={row.category}>
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-[12px] font-medium">{row.category}</span>
            <span className="font-mono text-[10px] tabular-nums text-muted-foreground">
              {compactMoney(row.revenue)}
            </span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-paper-deep">
            <div
              className="h-full rounded-full bg-cobalt"
              style={{ width: `${(row.revenue / max) * 100}%` }}
            />
          </div>
          <div className="mt-1 flex justify-between font-mono text-[8.5px] text-muted-foreground">
            <span>прибыль {compactMoney(row.profit)}</span>
            <span>маржа {Math.round((row.profit / row.revenue) * 100)}%</span>
          </div>
        </div>
      ))}
    </div>
  );
}

const pieColors = ["var(--cobalt)", "var(--mint)", "var(--orange)", "var(--amber)", "var(--slate)"];

export function ExpenseDonut({
  data,
  height = 190,
}: {
  data: { name: string; value: number }[];
  height?: number;
}) {
  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius="62%"
            outerRadius="92%"
            paddingAngle={2}
            strokeWidth={0}
          >
            {data.map((entry, i) => (
              <Cell key={entry.name} fill={pieColors[i % pieColors.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={tooltipStyle}
            formatter={(value, name) => [money(Number(value)), String(name)]}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
