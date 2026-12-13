"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  Box,
  Check,
  MapPin,
  Package,
  RotateCcw,
  ShoppingBag,
  Truck,
  UserRound,
} from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { Panel } from "@/components/app/panel";
import { ProductThumb } from "@/components/brand/product-thumb";
import { StatusBadge } from "@/components/brand/status-badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { dateLong, dateShort, money, orderMeta } from "@/lib/format";
import { useDemo } from "@/lib/store";
import type { Order, OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const columns: { id: string; label: string; statuses: OrderStatus[] }[] = [
  { id: "new", label: "Новые", statuses: ["new"] },
  { id: "paid", label: "Оплачены", statuses: ["paid"] },
  { id: "shipped", label: "В доставке", statuses: ["shipped"] },
  { id: "delivered", label: "Доставлены", statuses: ["delivered"] },
  { id: "done", label: "Завершены", statuses: ["done"] },
];

const flow: Record<OrderStatus, OrderStatus | undefined> = {
  new: "paid",
  paid: "shipped",
  shipped: "delivered",
  delivered: "done",
  done: undefined,
  returned: undefined,
  cancelled: undefined,
};

export default function OrdersPage() {
  const { orders, products, advanceOrder, setOrderStatus } = useDemo();
  const [view, setView] = useState<"board" | "list">("board");
  const [detailId, setDetailId] = useState<string | null>(null);
  const detail = orders.find((o) => o.id === detailId) ?? null;

  const returned = orders.filter((o) => o.status === "returned");
  const active = orders.filter((o) => !["done", "returned", "cancelled"].includes(o.status));
  const revenue = orders
    .filter((o) => !["returned", "cancelled"].includes(o.status))
    .reduce((s, o) => s + o.price, 0);
  const delivery = orders.reduce((s, o) => s + o.deliveryCost, 0);

  const board = useMemo(
    () =>
      columns.map((column) => ({
        ...column,
        rows: orders.filter((o) => column.statuses.includes(o.status)),
      })),
    [orders],
  );

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="продажи · заказы"
        title="Заказы и доставка"
        description="Каждый заказ проходит путь от оплаты до вручения. Статус меняется один раз и сразу отражается на складе и в финансах."
        actions={
          <>
            <div className="flex items-center rounded-md border border-line bg-white p-0.5">
              {(
                [
                  ["board", "Доска"],
                  ["list", "Список"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setView(id)}
                  className={cn(
                    "rounded px-2.5 py-1.5 text-[11.5px] font-medium transition-colors",
                    view === id ? "bg-ink text-white" : "text-muted-foreground hover:text-ink",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
            <Link
              href="/dashboard/listings"
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-line bg-white px-3 text-[12px] font-medium text-ink/75 hover:border-ink/20 hover:text-ink"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Объявления
            </Link>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "в работе", value: `${active.length}`, hint: "новые, оплаченные и в пути", icon: Package },
          { label: "выручка по заказам", value: money(revenue), hint: `${orders.length} заказов в демо`, icon: Banknote },
          { label: "доставка", value: money(delivery), hint: "расходы на логистику", icon: Truck },
          { label: "возвраты", value: `${returned.length}`, hint: returned[0]?.number ?? "нет активных", icon: RotateCcw },
        ].map((item) => (
          <div key={item.label} className="rounded-lg border border-line bg-white p-4">
            <div className="flex items-start justify-between">
              <p className="mono-label text-muted-foreground">{item.label}</p>
              <item.icon className="h-3.5 w-3.5 text-ink/30" strokeWidth={1.7} />
            </div>
            <p className="mt-2 font-display text-[22px] font-semibold leading-none tracking-tight tabular-nums">
              {item.value}
            </p>
            <p className="mt-2 truncate font-mono text-[9px] text-muted-foreground">{item.hint}</p>
          </div>
        ))}
      </div>

      {view === "board" ? (
        <div className="overflow-x-auto pb-2">
          <div className="grid min-w-[1080px] grid-cols-5 gap-3">
            {board.map((column) => {
              const meta = column.statuses[0] ? orderMeta[column.statuses[0]] : null;
              const sum = column.rows.reduce((s, o) => s + o.price, 0);
              return (
                <div key={column.id} className="rounded-lg border border-line bg-paper/70 p-2.5">
                  <div className="flex items-center justify-between px-0.5">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={cn(
                          "h-1.5 w-1.5 rounded-full",
                          meta?.dot ?? "bg-slate",
                        )}
                      />
                      <span className="text-[11.5px] font-medium">{column.label}</span>
                      <span className="rounded bg-white px-1.5 py-0.5 font-mono text-[8.5px] text-muted-foreground">
                        {column.rows.length}
                      </span>
                    </div>
                    <span className="font-mono text-[8.5px] text-muted-foreground">{money(sum)}</span>
                  </div>

                  <div className="mt-2.5 space-y-2">
                    {column.rows.map((order) => {
                      const product = products.find((p) => p.id === order.productId);
                      const next = flow[order.status];
                      return (
                        <div
                          key={order.id}
                          className="group rounded-md border border-line bg-white p-2.5 transition-all duration-300 hover:border-ink/20 hover:shadow-[0_8px_20px_-14px_rgba(11,14,16,.5)]"
                        >
                          <button
                            type="button"
                            onClick={() => setDetailId(order.id)}
                            className="block w-full text-left"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="font-mono text-[9px] font-medium text-muted-foreground">
                                {order.number}
                              </span>
                              <span className="font-mono text-[8.5px] text-muted-foreground">
                                {dateShort(order.createdAt)}
                              </span>
                            </div>
                            <div className="mt-2 flex items-center gap-2">
                              <ProductThumb
                                src={product?.photo}
                                alt={product?.title ?? ""}
                                className="h-8 w-8 shrink-0 rounded"
                                sizes="32px"
                              />
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-[11px] font-medium leading-tight">
                                  {product?.title}
                                </p>
                                <p className="truncate font-mono text-[8.5px] text-muted-foreground">
                                  {order.customer} · {order.city}
                                </p>
                              </div>
                            </div>
                            <div className="mt-2 flex items-center justify-between border-t border-line pt-2">
                              <span className="font-mono text-[8px] text-muted-foreground">
                                {order.channel}
                              </span>
                              <span className="text-[11px] font-semibold tabular-nums">
                                {money(order.price)}
                              </span>
                            </div>
                          </button>

                          {next ? (
                            <button
                              type="button"
                              onClick={() => {
                                advanceOrder(order.id);
                                toast.success(`${order.number} → ${orderMeta[next].label}`, {
                                  description: "Статус заказа обновлён",
                                });
                              }}
                              className="mt-2 flex w-full items-center justify-center gap-1 rounded border border-line py-1 font-mono text-[8.5px] text-muted-foreground opacity-0 transition-all hover:border-cobalt/30 hover:text-cobalt group-hover:opacity-100"
                            >
                              перевести в «{orderMeta[next].label.toLowerCase()}»
                              <ArrowRight className="h-2.5 w-2.5" />
                            </button>
                          ) : null}
                        </div>
                      );
                    })}

                    {column.rows.length === 0 ? (
                      <div className="grid h-20 place-items-center rounded-md border border-dashed border-line">
                        <span className="font-mono text-[8.5px] text-muted-foreground/60">пусто</span>
                      </div>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <Panel padded={false} title="Все заказы" hint={`${orders.length} записей · демо-данные`}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead>
                <tr className="border-b border-line bg-paper/70">
                  {["заказ", "товар", "покупатель", "канал", "создан", "статус", "сумма", ""].map(
                    (head) => (
                      <th
                        key={head}
                        className="px-4 py-2 font-mono text-[9px] font-normal uppercase tracking-[0.08em] text-muted-foreground"
                      >
                        {head}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => {
                  const product = products.find((p) => p.id === order.productId);
                  const meta = orderMeta[order.status];
                  return (
                    <tr
                      key={order.id}
                      onClick={() => setDetailId(order.id)}
                      className="group cursor-pointer border-b border-line transition-colors last:border-0 hover:bg-paper/70"
                    >
                      <td className="px-4 py-2.5">
                        <p className="font-mono text-[10.5px] font-medium">{order.number}</p>
                        <p className="font-mono text-[9px] text-muted-foreground">{order.tracking}</p>
                      </td>
                      <td className="max-w-[200px] px-4 py-2.5">
                        <div className="flex items-center gap-2">
                          <ProductThumb
                            src={product?.photo}
                            alt={product?.title ?? ""}
                            className="h-7 w-7 shrink-0 rounded"
                            sizes="28px"
                          />
                          <span className="truncate text-[11px]">{product?.title}</span>
                        </div>
                      </td>
                      <td className="px-4 py-2.5">
                        <p className="text-[11px]">{order.customer}</p>
                        <p className="font-mono text-[9px] text-muted-foreground">{order.city}</p>
                      </td>
                      <td className="px-4 py-2.5 font-mono text-[9px] text-muted-foreground">
                        {order.channel}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-[9px] text-muted-foreground">
                        {dateShort(order.createdAt)}
                      </td>
                      <td className="px-4 py-2.5">
                        <StatusBadge label={meta.label} className={meta.className} size="sm" dot={false} />
                      </td>
                      <td className="px-4 py-2.5 text-right text-[11px] font-semibold tabular-nums">
                        {money(order.price)}
                      </td>
                      <td className="px-3 py-2.5 text-right">
                        <ArrowUpRight className="ml-auto h-3 w-3 text-line group-hover:text-ink" />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Panel>
      )}

      {returned.length > 0 ? (
        <div className="flex flex-col gap-2 rounded-lg border border-orange/25 bg-orange-soft px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <RotateCcw className="h-4 w-4 shrink-0 text-orange" />
            <p className="text-[11.5px] text-orange">
              Возврат {returned[0].number} · {returned[0].customer} · товар ожидает проверки на складе
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDetailId(returned[0].id)}
            className="inline-flex items-center gap-1 font-mono text-[9.5px] text-orange underline-offset-2 hover:underline"
          >
            разобрать возврат <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      ) : null}

      <Dialog open={!!detail} onOpenChange={(open) => !open && setDetailId(null)}>
        <DialogContent className="gap-0 p-0 sm:max-w-[600px]">
          {detail ? (
            <OrderDetail
              order={detail}
              onAdvance={() => {
                const next = advanceOrder(detail.id);
                if (next) {
                  toast.success(`Статус: ${orderMeta[next].label}`, {
                    description: `Заказ ${detail.number} обновлён`,
                  });
                }
              }}
              onReturn={() => {
                setOrderStatus(detail.id, "returned");
                toast("Оформлен возврат", { description: `Заказ ${detail.number}` });
              }}
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function OrderDetail({
  order,
  onAdvance,
  onReturn,
}: {
  order: Order;
  onAdvance: () => void;
  onReturn: () => void;
}) {
  const { products } = useDemo();
  const product = products.find((p) => p.id === order.productId);
  const meta = orderMeta[order.status];
  const steps: OrderStatus[] = ["new", "paid", "shipped", "delivered", "done"];
  const activeIndex = steps.indexOf(order.status);
  const profit = order.price - (product?.cost ?? 0) - order.deliveryCost;

  return (
    <>
      <DialogHeader className="border-b border-line px-5 py-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">
              заказ · {dateLong(order.createdAt)}
            </p>
            <DialogTitle className="mt-1 font-display text-xl font-semibold tracking-tight">
              {order.number}
            </DialogTitle>
            <DialogDescription className="mt-1 flex flex-wrap items-center gap-2 text-[12px]">
              <span className="inline-flex items-center gap-1">
                <UserRound className="h-3 w-3" /> {order.customer}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3" /> {order.city}
              </span>
            </DialogDescription>
          </div>
          <StatusBadge label={meta.label} className={meta.className} />
        </div>
      </DialogHeader>

      <div className="max-h-[64vh] overflow-y-auto px-5 py-4">
        <div className="flex items-center gap-1">
          {steps.map((step, i) => {
            const reached = activeIndex >= i;
            return (
              <div
                key={step}
                className="flex flex-1 items-center gap-1 last:flex-none last:flex-row-reverse"
              >
                <div className="flex flex-col items-center gap-1.5">
                  <span
                    className={cn(
                      "grid h-6 w-6 place-items-center rounded-full border text-[9px]",
                      reached
                        ? "border-cobalt bg-cobalt text-white"
                        : "border-line bg-white text-muted-foreground",
                    )}
                  >
                    {reached ? <Check className="h-3 w-3" strokeWidth={2.6} /> : i + 1}
                  </span>
                  <span
                    className={cn(
                      "whitespace-nowrap font-mono text-[8px]",
                      reached ? "text-ink" : "text-muted-foreground",
                    )}
                  >
                    {orderMeta[step].label}
                  </span>
                </div>
                {i < steps.length - 1 ? (
                  <span
                    className={cn("mb-4 h-px flex-1", activeIndex > i ? "bg-cobalt" : "bg-line")}
                  />
                ) : null}
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex items-center gap-3 rounded-lg border border-line p-3">
          <ProductThumb
            src={product?.photo}
            alt={product?.title ?? ""}
            className="h-14 w-14 shrink-0 rounded-md"
            sizes="56px"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12.5px] font-medium">{product?.title}</p>
            <p className="mt-0.5 font-mono text-[9px] text-muted-foreground">
              {product?.sku} · {product?.sizes?.[0] ?? "—"} · 1 шт
            </p>
            <p className="mt-1 font-mono text-[9px] text-muted-foreground">{order.channel}</p>
          </div>
          <p className="text-[14px] font-semibold tabular-nums">{money(order.price)}</p>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            ["себестоимость", money(product?.cost ?? 0)],
            ["доставка", order.deliveryCost === 0 ? "самовывоз" : money(order.deliveryCost)],
            ["прибыль", money(profit)],
          ].map(([label, value], i) => (
            <div
              key={label}
              className={cn(
                "rounded-md border px-3 py-2.5",
                i === 2 ? "border-mint/25 bg-mint-soft" : "border-line bg-paper",
              )}
            >
              <p className="font-mono text-[8.5px] uppercase tracking-[0.08em] text-muted-foreground">
                {label}
              </p>
              <p
                className={cn(
                  "mt-1 text-[12px] font-semibold tabular-nums",
                  i === 2 && "text-mint",
                )}
              >
                {value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between rounded-md border border-line px-3 py-2.5">
          <div className="flex items-center gap-2">
            <Truck className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="font-mono text-[10px]">
              {order.tracking === "—" ? "трек появится после отправки" : order.tracking}
            </span>
          </div>
          <span className="font-mono text-[9px] text-muted-foreground">{order.channel}</span>
        </div>

        <div className="mt-3 flex items-start gap-2.5 rounded-lg bg-paper px-3 py-2.5">
          <Box className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          <p className="text-[10.5px] leading-relaxed text-muted-foreground">
            {order.status === "done"
              ? "Заказ завершён: деньги получены, товар списан со склада, прибыль учтена в отчёте."
              : order.status === "returned"
                ? "Возврат: товар ожидает проверки. Деньги вернутся покупателю, прибыль пересчитается."
                : "Пока заказ не завершён, товар зарезервирован. Списание со склада произойдёт при завершении."}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-5 py-3">
        <Button
          variant="outline"
          onClick={onReturn}
          disabled={["returned", "done", "cancelled"].includes(order.status)}
          className="h-9 px-3 text-[12px] text-orange hover:text-orange disabled:opacity-40"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Оформить возврат
        </Button>
        <Button
          onClick={onAdvance}
          disabled={!flow[order.status]}
          className="h-9 bg-ink px-4 text-[12px] text-white hover:bg-ink-soft disabled:opacity-40"
        >
          Следующий этап
          <ArrowRight className="h-3.5 w-3.5" />
        </Button>
      </div>
    </>
  );
}
