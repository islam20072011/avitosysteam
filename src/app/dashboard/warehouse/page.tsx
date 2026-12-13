"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpDown,
  Boxes,
  CircleAlert,
  Package,
  Plus,
  TrendingDown,
  Warehouse,
} from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { Panel } from "@/components/app/panel";
import { StatCard } from "@/components/app/stat-card";
import { ProductThumb } from "@/components/brand/product-thumb";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { dateShort, money, productStatus, stockMeta } from "@/lib/format";
import { useDemo } from "@/lib/store";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function WarehousePage() {
  const { products, stockMoves, adjustStock } = useDemo();
  const [type, setType] = useState<"all" | "in" | "out" | "return">("all");
  const [open, setOpen] = useState(false);

  const units = products.reduce((s, p) => s + p.stock, 0);
  const reserved = products.reduce((s, p) => s + p.reserved, 0);
  const value = products.reduce((s, p) => s + p.stock * p.cost, 0);
  const low = products.filter((p) => p.stock <= p.minStock);

  const moves = useMemo(
    () => stockMoves.filter((move) => type === "all" || move.type === type),
    [stockMoves, type],
  );

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="операции · склад"
        title="Остатки и движение"
        description="Сколько товара реально на полке, что зарезервировано под заказы и какие позиции пора пополнять."
        actions={
          <Button onClick={() => setOpen(true)} className="h-9 bg-cobalt px-3 text-[12px] text-white hover:bg-cobalt-deep">
            <ArrowUpDown className="h-3.5 w-3.5" />
            Движение товара
          </Button>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="единиц всего" value={`${units}`} hint={`${products.length} SKU`} icon={Boxes} />
        <StatCard label="по себестоимости" value={money(value)} hint="заморожено на складе" icon={Package} />
        <StatCard label="в резерве" value={`${reserved}`} hint="под активные заказы" icon={Warehouse} />
        <StatCard
          label="ниже минимума"
          value={`${low.length}`}
          hint={low.map((p) => p.title).slice(0, 2).join(", ")}
          icon={CircleAlert}
          delta={low.length > 0 ? "пополнить" : undefined}
          positive={false}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-12">
        <Panel
          className="xl:col-span-8"
          padded={false}
          title="Остатки по SKU"
          hint={`${products.length} карточек · значение по себестоимости`}
          action={
            <Link
              href="/dashboard/purchases"
              className="inline-flex items-center gap-1 font-mono text-[9.5px] text-muted-foreground hover:text-ink"
            >
              заказать <ArrowRight className="h-3 w-3" />
            </Link>
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="border-b border-line bg-paper/70">
                  {["товар", "остаток", "резерв", "минимум", "стоимость", ""].map((head) => (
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
                {products.map((product) => {
                  const status = productStatus(product.stock, product.minStock);
                  const ratio = Math.min(100, (product.stock / Math.max(product.minStock * 3, 1)) * 100);
                  return (
                    <tr key={product.id} className="border-b border-line last:border-0">
                      <td className="px-4 py-2.5">
                        <div className="flex items-center gap-2.5">
                          <ProductThumb
                            src={product.photo}
                            alt={product.title}
                            className="h-8 w-8 shrink-0 rounded"
                            sizes="32px"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-[11.5px] font-medium">{product.title}</p>
                            <p className="font-mono text-[9px] text-muted-foreground">{product.sku}</p>
                          </div>
                        </div>
                      </td>
                      <td className="w-32 px-4 py-2.5">
                        <div className="flex items-baseline justify-between">
                          <span
                            className={cn(
                              "text-[11.5px] font-semibold tabular-nums",
                              status !== "in_stock" && "text-orange",
                            )}
                          >
                            {product.stock} шт
                          </span>
                          <span className={cn("rounded px-1 py-0.5 font-mono text-[8px]", stockMeta[status].className)}>
                            {status === "in_stock" ? "норма" : status === "low" ? "мало" : "нет"}
                          </span>
                        </div>
                        <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-paper-deep">
                          <div
                            className={cn(
                              "h-full rounded-full",
                              status === "in_stock" ? "bg-mint" : "bg-orange",
                            )}
                            style={{ width: `${ratio}%` }}
                          />
                        </div>
                      </td>
                      <td className="px-4 py-2.5 font-mono text-[10px] text-muted-foreground">
                        {product.reserved}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-[10px] text-muted-foreground">
                        {product.minStock}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-[10px]">
                        {money(product.stock * product.cost)}
                      </td>
                      <td className="px-2 py-2.5">
                        <div className="flex justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => adjustStock(product.id, -1, "Списание со склада")}
                            className="grid h-6 w-6 place-items-center rounded border border-line font-mono text-[11px] text-muted-foreground hover:border-orange/40 hover:text-orange"
                            aria-label={`Списать ${product.title}`}
                          >
                            −
                          </button>
                          <button
                            type="button"
                            onClick={() => adjustStock(product.id, 1, "Приёмка на склад")}
                            className="grid h-6 w-6 place-items-center rounded border border-line font-mono text-[11px] text-muted-foreground hover:border-mint/40 hover:text-mint"
                            aria-label={`Принять ${product.title}`}
                          >
                            +
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Panel>

        <div className="space-y-4 xl:col-span-4">
          <Panel
            title="Пора пополнить"
            hint={`${low.length} позиции ниже минимума`}
            bodyClassName="p-0"
            action={
              <span className="rounded-full bg-orange-soft px-2 py-0.5 font-mono text-[9px] text-orange">
                {low.length}
              </span>
            }
          >
            {low.length === 0 ? (
              <p className="px-4 py-8 text-center text-[12px] text-muted-foreground">
                Все позиции в норме
              </p>
            ) : (
              <ul className="divide-y divide-line">
                {low.map((product) => (
                  <li key={product.id} className="flex items-center gap-2.5 px-4 py-2.5">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded bg-orange-soft text-orange">
                      <TrendingDown className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11.5px] font-medium">{product.title}</p>
                      <p className="font-mono text-[9px] text-muted-foreground">
                        {product.stock} из мин. {product.minStock} · нужно ещё{" "}
                        {Math.max(0, product.minStock * 2 - product.stock)}
                      </p>
                    </div>
                    <Link
                      href="/dashboard/purchases"
                      className="rounded border border-line px-1.5 py-1 font-mono text-[9px] text-muted-foreground hover:border-ink/20 hover:text-ink"
                    >
                      заказ
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Panel>

          <div className="rounded-lg border border-line bg-ink p-4 text-white">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">
              оборачиваемость
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <p className="font-display text-xl font-semibold tracking-tight">18</p>
                <p className="font-mono text-[9px] text-white/35">дней в среднем</p>
              </div>
              <div>
                <p className="font-display text-xl font-semibold tracking-tight">4,2×</p>
                <p className="font-mono text-[9px] text-white/35">оборотов за квартал</p>
              </div>
            </div>
            <p className="mt-3 border-t border-white/10 pt-3 text-[10.5px] leading-relaxed text-white/45">
              Быстрее всего уходят аксессуары, медленнее — верхняя одежда. Залежавшийся товар
              стоит денег.
            </p>
          </div>
        </div>
      </div>

      <Panel
        padded={false}
        title="Журнал движения"
        hint={`${moves.length} операций · приёмка, продажи, возвраты`}
        action={
          <div className="flex items-center gap-1">
            {(
              [
                ["all", "Все"],
                ["in", "Приход"],
                ["out", "Расход"],
                ["return", "Возврат"],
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
        <div className="divide-y divide-line">
          {moves.map((move) => {
            const product = products.find((p) => p.id === move.productId);
            return (
              <div key={move.id} className="flex items-center gap-3 px-4 py-2.5">
                <span
                  className={cn(
                    "grid h-7 w-7 shrink-0 place-items-center rounded font-mono text-[10px] font-semibold",
                    move.type === "in" || move.type === "return"
                      ? "bg-mint-soft text-mint"
                      : "bg-paper-deep text-ink/60",
                  )}
                >
                  {move.type === "out" ? "−" : "+"}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11.5px] font-medium">{product?.title ?? "Товар"}</p>
                  <p className="truncate font-mono text-[9px] text-muted-foreground">{move.note}</p>
                </div>
                <span className="hidden rounded border border-line px-1.5 py-0.5 font-mono text-[8.5px] text-muted-foreground sm:block">
                  {move.type === "in" ? "приход" : move.type === "out" ? "расход" : move.type === "return" ? "возврат" : "списание"}
                </span>
                <span className="w-12 text-right font-mono text-[10px] font-medium">
                  {move.type === "out" ? "−" : "+"}
                  {move.qty}
                </span>
                <span className="w-14 text-right font-mono text-[9px] text-muted-foreground">
                  {dateShort(move.date)}
                </span>
              </div>
            );
          })}
        </div>
      </Panel>

      <AdjustDialog
        open={open}
        onOpenChange={setOpen}
        onSubmit={(productId, qty, direction, note) => {
          adjustStock(productId, direction === "in" ? qty : -qty, note);
          const product = products.find((p) => p.id === productId);
          toast.success("Остаток обновлён", {
            description: `${product?.title} · ${direction === "in" ? "+" : "−"}${qty} шт`,
          });
        }}
      />
    </div>
  );
}

function AdjustDialog({
  open,
  onOpenChange,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (productId: string, qty: number, direction: "in" | "out", note: string) => void;
}) {
  const { products } = useDemo();
  const [productId, setProductId] = useState(products[0]?.id ?? "");
  const [qty, setQty] = useState(1);
  const [direction, setDirection] = useState<"in" | "out">("in");
  const [note, setNote] = useState("");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-0 p-0 sm:max-w-[440px]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit(productId, qty, direction, note || (direction === "in" ? "Приёмка вручную" : "Списание вручную"));
            onOpenChange(false);
            setNote("");
          }}
        >
          <DialogHeader className="border-b border-line px-5 py-4">
            <DialogTitle className="font-display text-lg font-semibold tracking-tight">
              Движение товара
            </DialogTitle>
            <DialogDescription className="text-[12px]">
              Операция сразу изменит остаток и добавится в журнал склада.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3.5 px-5 py-4">
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  ["in", "Принять на склад", Plus],
                  ["out", "Списать со склада", TrendingDown],
                ] as const
              ).map(([id, label, Icon]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setDirection(id)}
                  className={cn(
                    "flex items-center gap-2 rounded-md border px-3 py-2.5 text-left text-[11.5px] transition-colors",
                    direction === id
                      ? "border-cobalt bg-cobalt-soft text-cobalt-deep"
                      : "border-line text-muted-foreground hover:text-ink",
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              ))}
            </div>

            <div className="space-y-1.5">
              <Label className="text-[11.5px]">Товар</Label>
              <select
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
                className="h-9 w-full rounded-md border border-line bg-white px-2.5 text-[12.5px] outline-none focus:border-cobalt"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} · сейчас {p.stock} шт
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[11.5px]">Количество</Label>
                <Input
                  type="number"
                  min={1}
                  value={qty}
                  onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
                  className="h-9 bg-white text-[12.5px]"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[11.5px]">Комментарий</Label>
                <Input
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Причина"
                  className="h-9 bg-white text-[12.5px]"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 border-t border-line px-5 py-3">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="h-9 px-4 text-[12px]">
              Отмена
            </Button>
            <Button type="submit" className="h-9 bg-cobalt px-4 text-[12px] text-white hover:bg-cobalt-deep">
              Применить
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
