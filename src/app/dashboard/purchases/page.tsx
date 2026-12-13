"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleAlert,
  FileText,
  Package,
  Plus,
  Search,
  Truck,
} from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { Panel } from "@/components/app/panel";
import { StatusBadge } from "@/components/brand/status-badge";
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
import { Textarea } from "@/components/ui/textarea";
import { money, purchaseMeta, dateShort, dateLong } from "@/lib/format";
import { useDemo } from "@/lib/store";
import type { Purchase, PurchaseStatus } from "@/lib/types";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const filters = [
  { id: "all", label: "Все" },
  { id: "active", label: "В работе" },
  { id: "problem", label: "Проблемы" },
  { id: "closed", label: "Принято" },
] as const;

const pipeline: { status: PurchaseStatus; label: string }[] = [
  { status: "ordered", label: "Заказано" },
  { status: "paid", label: "Оплачено" },
  { status: "shipped", label: "Отправлено" },
  { status: "received", label: "Принято" },
];

export default function PurchasesPage() {
  const { purchases, products, suppliers, createPurchase, advancePurchase } = useDemo();
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const [query, setQuery] = useState("");
  const [openNew, setOpenNew] = useState(false);
  const [detailId, setDetailId] = useState<string | null>(null);
  const detail = purchases.find((p) => p.id === detailId) ?? null;

  const rows = useMemo(() => {
    return purchases.filter((p) => {
      const matchesQuery =
        !query.trim() ||
        p.number.toLowerCase().includes(query.toLowerCase()) ||
        (suppliers.find((s) => s.id === p.supplierId)?.name ?? "")
          .toLowerCase()
          .includes(query.toLowerCase());
      const matchesFilter =
        filter === "all"
          ? true
          : filter === "closed"
            ? p.status === "received"
            : filter === "problem"
              ? p.status === "delayed" || p.status === "problem"
              : !["received", "delayed", "problem"].includes(p.status);
      return matchesQuery && matchesFilter;
    });
  }, [filter, purchases, query, suppliers]);

  const totalOpen = purchases
    .filter((p) => p.status !== "received")
    .reduce((sum, p) => sum + p.total, 0);
  const totalPaid = purchases.reduce((sum, p) => sum + p.paid, 0);

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="операции · закупки"
        title="Закупки у поставщиков"
        description="От заказа до приёмки: договорённости, оплата, документы, трекинг и расхождения по количеству."
        actions={
          <>
            <div className="hidden items-center gap-2 rounded-md border border-line bg-white px-3 py-1.5 sm:flex">
              <span className="font-mono text-[9px] text-muted-foreground">в работе</span>
              <span className="text-[12px] font-semibold tabular-nums">{money(totalOpen)}</span>
            </div>
            <Button onClick={() => setOpenNew(true)} className="h-9 bg-cobalt px-3 text-[12px] text-white hover:bg-cobalt-deep">
              <Plus className="h-3.5 w-3.5" />
              Новая закупка
            </Button>
          </>
        }
      />

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {pipeline.map((stage, i) => {
          const rowsInStage = purchases.filter((p) => p.status === stage.status);
          const meta = purchaseMeta[stage.status];
          return (
            <div key={stage.status} className="relative overflow-hidden rounded-lg border border-line bg-white p-4">
              <div className="flex items-center justify-between">
                <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", meta.className)}>
                  {meta.label}
                </span>
                <span className="font-mono text-[9px] text-muted-foreground">0{i + 1}</span>
              </div>
              <p className="mt-3 font-display text-2xl font-semibold tracking-tight">
                {rowsInStage.length}
              </p>
              <div className="mt-1 flex items-baseline justify-between gap-2">
                <p className="font-mono text-[9.5px] text-muted-foreground">
                  {money(rowsInStage.reduce((s, p) => s + p.total, 0))}
                </p>
                <span className="font-mono text-[9px] text-muted-foreground">
                  {rowsInStage.reduce((s, p) => s + p.items.length, 0)} поз.
                </span>
              </div>
              <div className="mt-3 h-0.5 overflow-hidden rounded-full bg-paper-deep">
                <div
                  className="h-full rounded-full bg-cobalt"
                  style={{ width: `${((i + 1) / pipeline.length) * 100}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          ["Оплачено всего", money(totalPaid), `${purchases.length} закупок`],
          ["Ожидается поставка", money(totalOpen - totalPaid), "по открытым закупкам"],
          ["Документов", `${purchases.reduce((s, p) => s + p.docs, 0)}`, "счета и накладные"],
        ].map(([label, value, hint]) => (
          <div key={label} className="flex items-center justify-between rounded-lg border border-line bg-paper px-4 py-3">
            <div>
              <p className="mono-label text-muted-foreground">{label}</p>
              <p className="mt-1 text-[15px] font-semibold tabular-nums">{value}</p>
            </div>
            <p className="font-mono text-[9px] text-muted-foreground">{hint}</p>
          </div>
        ))}
      </div>

      <Panel
        padded={false}
        title="Журнал закупок"
        hint={`${rows.length} из ${purchases.length} · статус обновляется вручную`}
        action={
          <div className="flex items-center gap-1.5">
            <div className="hidden items-center gap-1 rounded-md border border-line bg-paper px-2 py-1 sm:flex">
              <Search className="h-3 w-3 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Номер или поставщик"
                className="w-32 bg-transparent text-[11px] outline-none placeholder:text-muted-foreground"
              />
            </div>
          </div>
        }
      >
        <div className="flex items-center gap-1 border-b border-line px-4 py-2">
          {filters.map((item) => {
            const count =
              item.id === "all"
                ? purchases.length
                : item.id === "closed"
                  ? purchases.filter((p) => p.status === "received").length
                  : item.id === "problem"
                    ? purchases.filter((p) => p.status === "delayed" || p.status === "problem").length
                    : purchases.filter((p) => !["received", "delayed", "problem"].includes(p.status)).length;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11.5px] font-medium transition-colors",
                  filter === item.id
                    ? "bg-ink text-white"
                    : "text-muted-foreground hover:bg-paper hover:text-ink",
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "font-mono text-[9px]",
                    filter === item.id ? "text-white/50" : "text-muted-foreground/60",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] border-collapse">
            <thead>
              <tr className="border-b border-line bg-paper/70 text-left">
                {["закупка", "поставщик", "состав", "срок", "оплата", "статус", "сумма", ""].map(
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
              {rows.map((purchase) => {
                const supplier = suppliers.find((s) => s.id === purchase.supplierId);
                const meta = purchaseMeta[purchase.status];
                const paidPct = Math.round((purchase.paid / purchase.total) * 100);
                return (
                  <tr
                    key={purchase.id}
                    className="group cursor-pointer border-b border-line transition-colors last:border-0 hover:bg-paper/70"
                    onClick={() => setDetailId(purchase.id)}
                  >
                    <td className="px-4 py-3">
                      <p className="font-mono text-[11px] font-medium">{purchase.number}</p>
                      <p className="mt-0.5 font-mono text-[9px] text-muted-foreground">
                        {dateShort(purchase.date)} · {purchase.docs} док.
                      </p>
                    </td>
                    <td className="max-w-[180px] px-4 py-3">
                      <p className="truncate text-[11.5px] font-medium">{supplier?.name}</p>
                      <p className="truncate font-mono text-[9px] text-muted-foreground">
                        {supplier?.city} · {supplier?.leadTime} дн.
                      </p>
                    </td>
                    <td className="max-w-[220px] px-4 py-3">
                      <p className="truncate text-[11px]">
                        {purchase.items
                          .map((item) => {
                            const product = products.find((p) => p.id === item.productId);
                            return `${product?.title ?? "Товар"} × ${item.qty}`;
                          })
                          .join(", ")}
                      </p>
                      <p className="mt-0.5 font-mono text-[9px] text-muted-foreground">
                        {purchase.items.length} позиции
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-mono text-[10px]">{dateShort(purchase.eta)}</p>
                      <p className="font-mono text-[9px] text-muted-foreground">план</p>
                    </td>
                    <td className="px-4 py-3">
                      <div className="w-20">
                        <div className="flex justify-between font-mono text-[8.5px] text-muted-foreground">
                          <span>{paidPct}%</span>
                          <span>{money(purchase.paid)}</span>
                        </div>
                        <div className="mt-1 h-1 overflow-hidden rounded-full bg-paper-deep">
                          <div
                            className={cn(
                              "h-full rounded-full",
                              paidPct === 100 ? "bg-mint" : paidPct > 0 ? "bg-cobalt" : "bg-line",
                            )}
                            style={{ width: `${paidPct}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge label={meta.label} className={meta.className} size="sm" />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <p className="text-[11.5px] font-semibold tabular-nums">{money(purchase.total)}</p>
                    </td>
                    <td className="px-3 py-3 text-right">
                      <span className="grid h-6 w-6 place-items-center rounded border border-line text-muted-foreground transition-colors group-hover:border-ink/20 group-hover:text-ink">
                        <ArrowUpRight className="h-3 w-3" />
                      </span>
                    </td>
                  </tr>
                );
              })}
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-[12px] text-muted-foreground">
                    По этому фильтру закупок нет
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </Panel>

      <NewPurchaseDialog
        open={openNew}
        onOpenChange={setOpenNew}
        suppliers={suppliers}
        products={products}
        onCreate={(input) => {
          const purchase = createPurchase(input);
          toast.success(`Закупка ${purchase.number} создана`, {
            description: `${money(purchase.total)} · статус «Заказано»`,
          });
        }}
      />

      <Dialog open={!!detail} onOpenChange={(open) => !open && setDetailId(null)}>
        <DialogContent className="gap-0 p-0 sm:max-w-[620px]">
          {detail ? (
            <PurchaseDetail
              purchase={detail}
              onAdvance={() => {
                const next = advancePurchase(detail.id);
                if (next) {
                  toast.success(`Статус: ${purchaseMeta[next].label}`, {
                    description: `Закупка ${detail.number} обновлена`,
                  });
                }
              }}
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function PurchaseDetail({
  purchase,
  onAdvance,
}: {
  purchase: Purchase;
  onAdvance: () => void;
}) {
  const { products, suppliers } = useDemo();
  const supplier = suppliers.find((s) => s.id === purchase.supplierId);
  const meta = purchaseMeta[purchase.status];
  const steps: PurchaseStatus[] = ["ordered", "paid", "shipped", "received"];
  const activeIndex = steps.indexOf(purchase.status);
  const paidPct = Math.round((purchase.paid / purchase.total) * 100);

  return (
    <>
      <DialogHeader className="border-b border-line px-5 py-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">
              закупка · {dateLong(purchase.date)}
            </p>
            <DialogTitle className="mt-1 font-display text-xl font-semibold tracking-tight">
              {purchase.number}
            </DialogTitle>
            <DialogDescription className="mt-1 text-[12px]">
              {supplier?.name} · {supplier?.city}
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
              <div key={step} className="flex flex-1 items-center gap-1 last:flex-none last:flex-row-reverse">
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
                    {purchaseMeta[step].label}
                  </span>
                </div>
                {i < steps.length - 1 ? (
                  <span
                    className={cn(
                      "mb-4 h-px flex-1",
                      activeIndex > i ? "bg-cobalt" : "bg-line",
                    )}
                  />
                ) : null}
              </div>
            );
          })}
        </div>

        <div className="mt-5 divide-y divide-line rounded-lg border border-line">
          {purchase.items.map((item) => {
            const product = products.find((p) => p.id === item.productId);
            return (
              <div key={item.productId} className="flex items-center gap-3 px-3 py-2.5">
                <span className="grid h-8 w-8 place-items-center rounded bg-paper text-ink/40">
                  <Package className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12px] font-medium">{product?.title}</p>
                  <p className="font-mono text-[9px] text-muted-foreground">
                    {product?.sku} · {item.qty} шт × {money(item.unitCost)}
                  </p>
                </div>
                <p className="text-[12px] font-semibold tabular-nums">
                  {money(item.qty * item.unitCost)}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-line bg-paper p-3">
            <p className="mono-label text-muted-foreground">оплата</p>
            <p className="mt-1.5 text-[15px] font-semibold tabular-nums">
              {money(purchase.paid)} <span className="text-[10px] font-normal text-muted-foreground">из {money(purchase.total)}</span>
            </p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white">
              <div
                className={cn("h-full rounded-full", paidPct === 100 ? "bg-mint" : "bg-cobalt")}
                style={{ width: `${paidPct}%` }}
              />
            </div>
          </div>
          <div className="rounded-lg border border-line bg-paper p-3">
            <p className="mono-label text-muted-foreground">доставка</p>
            <p className="mt-1.5 flex items-center gap-1.5 text-[12px] font-medium">
              <Truck className="h-3.5 w-3.5 text-ink/50" />
              {purchase.tracking === "—" ? "трек ещё не присвоен" : purchase.tracking}
            </p>
            <p className="mt-1 font-mono text-[9px] text-muted-foreground">
              ожидаемая дата · {dateLong(purchase.eta)}
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-line px-3 py-2.5">
          <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          <div>
            <p className="text-[11.5px] font-medium">Документы · {purchase.docs}</p>
            <p className="mt-0.5 text-[10.5px] leading-relaxed text-muted-foreground">
              Счёт, накладная и переписка прикреплены к закупке. В демо-версии файлы не загружаются.
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-start gap-2.5 rounded-lg bg-paper px-3 py-2.5">
          {purchase.status === "problem" || purchase.status === "delayed" ? (
            <CircleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange" />
          ) : (
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint" />
          )}
          <p className="text-[10.5px] leading-relaxed text-muted-foreground">{purchase.note}</p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-line px-5 py-3">
        <p className="font-mono text-[9px] text-muted-foreground">
          {purchase.items.reduce((s, i) => s + i.qty, 0)} единиц · {purchase.items.length} позиции
        </p>
        <Button
          onClick={onAdvance}
          disabled={purchase.status === "received"}
          className="h-9 bg-ink px-4 text-[12px] text-white hover:bg-ink-soft disabled:opacity-40"
        >
          Следующий этап
          <ArrowRight className="h-3.5 w-3.5" />
        </Button>
      </div>
    </>
  );
}

function NewPurchaseDialog({
  open,
  onOpenChange,
  suppliers,
  products,
  onCreate,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  suppliers: ReturnType<typeof useDemo>["suppliers"];
  products: ReturnType<typeof useDemo>["products"];
  onCreate: (input: {
    supplierId: string;
    productId: string;
    qty: number;
    unitCost: number;
    note: string;
  }) => void;
}) {
  const [supplierId, setSupplierId] = useState(suppliers[0]?.id ?? "");
  const [productId, setProductId] = useState(products[0]?.id ?? "");
  const [qty, setQty] = useState(10);
  const [note, setNote] = useState("");
  const product = products.find((p) => p.id === productId);
  const total = (product?.cost ?? 0) * qty;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-0 p-0 sm:max-w-[500px]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onCreate({
              supplierId,
              productId,
              qty,
              unitCost: product?.cost ?? 0,
              note,
            });
            onOpenChange(false);
            setNote("");
          }}
        >
          <DialogHeader className="border-b border-line px-5 py-4">
            <DialogTitle className="font-display text-lg font-semibold tracking-tight">
              Новая закупка
            </DialogTitle>
            <DialogDescription className="text-[12px]">
              Закупка создастся со статусом «Заказано». Товар попадёт на склад после приёмки.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 px-5 py-4">
            <div className="space-y-1.5">
              <Label htmlFor="purchase-supplier" className="text-[11.5px]">
                Поставщик
              </Label>
              <select
                id="purchase-supplier"
                value={supplierId}
                onChange={(e) => setSupplierId(e.target.value)}
                className="h-9 w-full rounded-md border border-line bg-white px-2.5 text-[12.5px] outline-none focus:border-cobalt"
              >
                {suppliers.map((supplier) => (
                  <option key={supplier.id} value={supplier.id}>
                    {supplier.name} · {supplier.city}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="purchase-product" className="text-[11.5px]">
                Товар
              </Label>
              <select
                id="purchase-product"
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
                className="h-9 w-full rounded-md border border-line bg-white px-2.5 text-[12.5px] outline-none focus:border-cobalt"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} · {p.sku}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="purchase-qty" className="text-[11.5px]">
                  Количество
                </Label>
                <Input
                  id="purchase-qty"
                  type="number"
                  min={1}
                  value={qty}
                  onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
                  className="h-9 bg-white text-[12.5px]"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[11.5px]">Себестоимость</Label>
                <div className="flex h-9 items-center justify-between rounded-md border border-line bg-paper px-2.5 font-mono text-[11.5px]">
                  <span>{money(product?.cost ?? 0)}</span>
                  <span className="text-[9px] text-muted-foreground">за ед.</span>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="purchase-note" className="text-[11.5px]">
                Комментарий
              </Label>
              <Textarea
                id="purchase-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Сроки, условия оплаты, пожелания по упаковке…"
                className="min-h-20 bg-white text-[12.5px]"
              />
            </div>

            <div className="flex items-center justify-between rounded-lg bg-ink px-3 py-2.5 text-white">
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/40">
                итого
              </span>
              <span className="font-display text-lg font-semibold tracking-tight tabular-nums">
                {money(total)}
              </span>
            </div>
          </div>

          <div className="flex justify-end gap-2 border-t border-line px-5 py-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="h-9 px-4 text-[12px]"
            >
              Отмена
            </Button>
            <Button type="submit" className="h-9 bg-cobalt px-4 text-[12px] text-white hover:bg-cobalt-deep">
              Создать закупку
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
