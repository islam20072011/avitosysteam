"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Boxes,
  Download,
  Grid2X2,
  Package,
  Plus,
  Rows3,
  Search,
  TrendingUp,
} from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { Panel } from "@/components/app/panel";
import { StatusBadge } from "@/components/brand/status-badge";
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
import { money, productStatus, stockMeta } from "@/lib/format";
import { useDemo } from "@/lib/store";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const categories = ["Все", "Обувь", "Одежда", "Аксессуары", "Электроника"];

export default function ProductsPage() {
  const { products, addProduct, adjustStock } = useDemo();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Все");
  const [view, setView] = useState<"grid" | "table">("grid");
  const [openNew, setOpenNew] = useState(false);
  const [detailId, setDetailId] = useState<string | null>(null);
  const detail = products.find((p) => p.id === detailId) ?? null;

  const rows = useMemo(
    () =>
      products.filter(
        (p) =>
          (category === "Все" || p.category === category) &&
          (!query.trim() ||
            p.title.toLowerCase().includes(query.toLowerCase()) ||
            p.sku.toLowerCase().includes(query.toLowerCase())),
      ),
    [category, products, query],
  );

  const units = products.reduce((s, p) => s + p.stock, 0);
  const stockValue = products.reduce((s, p) => s + p.stock * p.cost, 0);
  const avgMargin = Math.round(
    products.reduce((s, p) => s + (p.price - p.cost) / p.price, 0) / products.length * 100,
  );
  const low = products.filter((p) => p.stock <= p.minStock);

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="операции · товары"
        title="Каталог товаров"
        description="Цены, размеры, себестоимость и остатки по каждому SKU. Фото и карточки позже подтянутся из Авито."
        actions={
          <>
            <Button
              variant="outline"
              onClick={() => toast("Экспорт", { description: "В демо-версии выгрузка недоступна." })}
              className="h-9 px-3 text-[12px]"
            >
              <Download className="h-3.5 w-3.5" />
              Экспорт
            </Button>
            <Button onClick={() => setOpenNew(true)} className="h-9 bg-cobalt px-3 text-[12px] text-white hover:bg-cobalt-deep">
              <Plus className="h-3.5 w-3.5" />
              Добавить товар
            </Button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "sku в каталоге", value: `${products.length}`, hint: "активных карточек", icon: Package },
          { label: "единиц на складе", value: `${units}`, hint: `${low.length} требуют пополнения`, icon: Boxes },
          { label: "склад по себестоимости", value: money(stockValue), hint: "заморожено в товаре", icon: TrendingUp },
          { label: "средняя маржа", value: `${avgMargin}%`, hint: "до логистики и комиссий", icon: TrendingUp },
        ].map((item) => (
          <div key={item.label} className="rounded-lg border border-line bg-white p-4">
            <div className="flex items-start justify-between">
              <p className="mono-label text-muted-foreground">{item.label}</p>
              <item.icon className="h-3.5 w-3.5 text-ink/30" strokeWidth={1.7} />
            </div>
            <p className="mt-2 font-display text-[22px] font-semibold leading-none tracking-tight tabular-nums">
              {item.value}
            </p>
            <p className="mt-2 font-mono text-[9px] text-muted-foreground">{item.hint}</p>
          </div>
        ))}
      </div>

      <Panel padded={false}>
        <div className="flex flex-col gap-3 border-b border-line p-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={cn(
                  "rounded-md px-2.5 py-1.5 text-[11.5px] font-medium transition-colors",
                  category === item
                    ? "bg-ink text-white"
                    : "text-muted-foreground hover:bg-paper hover:text-ink",
                )}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="flex flex-1 items-center gap-2 rounded-md border border-line bg-paper px-2.5 py-1.5 lg:w-56 lg:flex-none">
              <Search className="h-3.5 w-3.5 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Название или SKU"
                className="w-full bg-transparent text-[11.5px] outline-none placeholder:text-muted-foreground"
              />
            </div>
            <div className="flex items-center rounded-md border border-line bg-white p-0.5">
              <button
                type="button"
                onClick={() => setView("grid")}
                aria-label="Плитка"
                className={cn(
                  "grid h-6 w-7 place-items-center rounded",
                  view === "grid" ? "bg-ink text-white" : "text-muted-foreground hover:text-ink",
                )}
              >
                <Grid2X2 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setView("table")}
                aria-label="Таблица"
                className={cn(
                  "grid h-6 w-7 place-items-center rounded",
                  view === "table" ? "bg-ink text-white" : "text-muted-foreground hover:text-ink",
                )}
              >
                <Rows3 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {view === "grid" ? (
          <div className="grid gap-3 p-3 sm:grid-cols-2 xl:grid-cols-4">
            {rows.map((product) => {
              const status = productStatus(product.stock, product.minStock);
              const margin = Math.round(((product.price - product.cost) / product.price) * 100);
              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => setDetailId(product.id)}
                  className="group overflow-hidden rounded-lg border border-line bg-white text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-ink/20 hover:shadow-[0_18px_40px_-28px_rgba(11,14,16,.5)]"
                >
                  <div className="relative">
                    <ProductThumb
                      src={product.photo}
                      alt={product.title}
                      className="aspect-[4/3] w-full"
                      sizes="(max-width: 640px) 50vw, 25vw"
                    />
                    <span className="absolute left-2 top-2">
                      <StatusBadge
                        label={stockMeta[status].label}
                        className={stockMeta[status].className}
                        size="sm"
                      />
                    </span>
                    <span className="absolute right-2 top-2 rounded bg-white/90 px-1.5 py-0.5 font-mono text-[8px] text-ink/60 backdrop-blur">
                      {product.category}
                    </span>
                  </div>
                  <div className="p-3">
                    <p className="truncate text-[12.5px] font-medium">{product.title}</p>
                    <p className="mt-0.5 font-mono text-[9px] text-muted-foreground">{product.sku}</p>

                    {product.sizes ? (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {product.sizes.map((size) => (
                          <span
                            key={size}
                            className="rounded border border-line px-1.5 py-0.5 font-mono text-[8.5px] text-muted-foreground"
                          >
                            {size}
                          </span>
                        ))}
                      </div>
                    ) : null}

                    <div className="mt-3 flex items-end justify-between border-t border-line pt-2.5">
                      <div>
                        <p className="text-[13px] font-semibold tabular-nums">{money(product.price)}</p>
                        <p className="font-mono text-[8.5px] text-muted-foreground">
                          закупка {money(product.cost)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p
                          className={cn(
                            "font-mono text-[10px] font-medium",
                            product.stock <= product.minStock ? "text-orange" : "text-ink",
                          )}
                        >
                          {product.stock} шт
                        </p>
                        <p className="font-mono text-[8.5px] text-mint">+{margin}%</p>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-left">
              <thead>
                <tr className="border-b border-line bg-paper/70">
                  {["товар", "категория", "закупка", "цена", "маржа", "остаток", "статус", ""].map(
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
                {rows.map((product) => {
                  const status = productStatus(product.stock, product.minStock);
                  const margin = Math.round(((product.price - product.cost) / product.price) * 100);
                  return (
                    <tr
                      key={product.id}
                      onClick={() => setDetailId(product.id)}
                      className="group cursor-pointer border-b border-line transition-colors last:border-0 hover:bg-paper/70"
                    >
                      <td className="px-4 py-2.5">
                        <div className="flex items-center gap-2.5">
                          <ProductThumb
                            src={product.photo}
                            alt={product.title}
                            className="h-9 w-9 shrink-0 rounded-md"
                            sizes="36px"
                          />
                          <div>
                            <p className="text-[11.5px] font-medium">{product.title}</p>
                            <p className="font-mono text-[9px] text-muted-foreground">{product.sku}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-2.5 font-mono text-[10px] text-muted-foreground">
                        {product.category}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-[10px]">{money(product.cost)}</td>
                      <td className="px-4 py-2.5 text-[11px] font-semibold tabular-nums">
                        {money(product.price)}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-[10px] text-mint">+{margin}%</td>
                      <td className="px-4 py-2.5 font-mono text-[10px]">{product.stock} шт</td>
                      <td className="px-4 py-2.5">
                        <StatusBadge
                          label={stockMeta[status].label}
                          className={stockMeta[status].className}
                          size="sm"
                          dot={false}
                        />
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
        )}

        {rows.length === 0 ? (
          <p className="px-4 py-12 text-center text-[12px] text-muted-foreground">
            Ничего не найдено — измените фильтр или добавьте товар.
          </p>
        ) : null}
      </Panel>

      <Dialog open={!!detail} onOpenChange={(open) => !open && setDetailId(null)}>
        <DialogContent className="gap-0 overflow-hidden p-0 sm:max-w-[560px]">
          {detail ? (
            <ProductDetail
              product={detail}
              onAdjust={(delta) => {
                adjustStock(detail.id, delta, delta > 0 ? "Приёмка вручную" : "Списание вручную");
                toast.success(delta > 0 ? "Остаток увеличен" : "Остаток уменьшен", {
                  description: `${detail.title} · ${detail.stock + delta} шт`,
                });
              }}
            />
          ) : null}
        </DialogContent>
      </Dialog>

      <AddProductDialog
        open={openNew}
        onOpenChange={setOpenNew}
        onCreate={(input) => {
          const product = addProduct(input);
          toast.success("Товар добавлен", { description: `${product.title} · ${product.sku}` });
        }}
      />
    </div>
  );
}

function ProductDetail({
  product,
  onAdjust,
}: {
  product: ReturnType<typeof useDemo>["products"][number];
  onAdjust: (delta: number) => void;
}) {
  const margin = Math.round(((product.price - product.cost) / product.price) * 100);
  const status = productStatus(product.stock, product.minStock);

  return (
    <>
      <div className="relative">
        <ProductThumb
          src={product.photo}
          alt={product.title}
          className="aspect-[16/9] w-full"
          sizes="560px"
        />
        <span className="absolute left-4 top-4">
          <StatusBadge label={stockMeta[status].label} className={stockMeta[status].className} />
        </span>
      </div>

      <div className="px-5 py-4">
        <DialogHeader>
          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">
            {product.category} · {product.sku}
          </p>
          <DialogTitle className="mt-1 font-display text-xl font-semibold tracking-tight">
            {product.title}
          </DialogTitle>
          <DialogDescription className="text-[12px]">
            Карточка товара. Фото и описание в будущем подтягиваются из объявления Авито.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ["закупка", money(product.cost)],
            ["цена", money(product.price)],
            ["маржа", `${margin}%`],
            ["на складе", `${product.stock} шт`],
          ].map(([label, value]) => (
            <div key={label} className="rounded-md border border-line bg-paper px-3 py-2">
              <p className="font-mono text-[8.5px] uppercase tracking-[0.08em] text-muted-foreground">
                {label}
              </p>
              <p className="mt-1 text-[13px] font-semibold tabular-nums">{value}</p>
            </div>
          ))}
        </div>

        {product.sizes ? (
          <div className="mt-4">
            <p className="mono-label text-muted-foreground">размеры</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {product.sizes.map((size) => (
                <span
                  key={size}
                  className="rounded border border-line bg-white px-2.5 py-1 text-[11px] font-medium"
                >
                  {size}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        <div className="mt-4 flex items-center justify-between rounded-lg border border-line bg-paper px-3 py-2.5">
          <div>
            <p className="text-[11.5px] font-medium">Резерв под заказы</p>
            <p className="font-mono text-[9px] text-muted-foreground">
              {product.reserved} шт зарезервировано · мин. запас {product.minStock}
            </p>
          </div>
          <span className="font-mono text-[10px] text-muted-foreground">
            доступно {Math.max(0, product.stock - product.reserved)} шт
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-5 py-3">
        <p className="font-mono text-[9px] text-muted-foreground">
          изменение остатка попадёт в журнал склада
        </p>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => onAdjust(-1)} className="h-9 px-3 text-[12px]">
            Списать 1
          </Button>
          <Button onClick={() => onAdjust(5)} className="h-9 bg-cobalt px-3 text-[12px] text-white hover:bg-cobalt-deep">
            <Plus className="h-3.5 w-3.5" />
            Принять 5
          </Button>
        </div>
      </div>
    </>
  );
}

function AddProductDialog({
  open,
  onOpenChange,
  onCreate,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (input: {
    title: string;
    category: string;
    price: number;
    cost: number;
    stock: number;
    minStock: number;
    sizes?: string[];
  }) => void;
}) {
  const [form, setForm] = useState({
    title: "",
    category: "Одежда",
    price: 5000,
    cost: 3000,
    stock: 5,
    minStock: 3,
    sizes: "",
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-0 p-0 sm:max-w-[500px]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!form.title.trim()) return;
            onCreate({
              ...form,
              sizes: form.sizes
                ? form.sizes.split(",").map((s) => s.trim()).filter(Boolean)
                : undefined,
            });
            onOpenChange(false);
            setForm({ title: "", category: "Одежда", price: 5000, cost: 3000, stock: 5, minStock: 3, sizes: "" });
          }}
        >
          <DialogHeader className="border-b border-line px-5 py-4">
            <DialogTitle className="font-display text-lg font-semibold tracking-tight">
              Новый товар
            </DialogTitle>
            <DialogDescription className="text-[12px]">
              SKU присвоится автоматически. Фото можно будет загрузить позже.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3.5 px-5 py-4">
            <div className="space-y-1.5">
              <Label className="text-[11.5px]">Название</Label>
              <Input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Кроссовки Air Max 90"
                className="h-9 bg-white text-[12.5px]"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[11.5px]">Категория</Label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="h-9 w-full rounded-md border border-line bg-white px-2.5 text-[12.5px] outline-none focus:border-cobalt"
                >
                  {categories.slice(1).map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[11.5px]">Размеры</Label>
                <Input
                  value={form.sizes}
                  onChange={(e) => setForm({ ...form, sizes: e.target.value })}
                  placeholder="S, M, L"
                  className="h-9 bg-white text-[12.5px]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[11.5px]">Себестоимость, ₽</Label>
                <Input
                  type="number"
                  min={0}
                  value={form.cost}
                  onChange={(e) => setForm({ ...form, cost: Number(e.target.value) })}
                  className="h-9 bg-white text-[12.5px]"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[11.5px]">Цена продажи, ₽</Label>
                <Input
                  type="number"
                  min={0}
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                  className="h-9 bg-white text-[12.5px]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[11.5px]">Начальный остаток</Label>
                <Input
                  type="number"
                  min={0}
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })}
                  className="h-9 bg-white text-[12.5px]"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[11.5px]">Минимальный запас</Label>
                <Input
                  type="number"
                  min={0}
                  value={form.minStock}
                  onChange={(e) => setForm({ ...form, minStock: Number(e.target.value) })}
                  className="h-9 bg-white text-[12.5px]"
                />
              </div>
            </div>

            <div className="flex items-center justify-between rounded-lg bg-paper px-3 py-2.5">
              <span className="text-[11px] text-muted-foreground">маржа при этих ценах</span>
              <span className="font-mono text-[12px] font-semibold text-mint">
                +{form.price > 0 ? Math.round(((form.price - form.cost) / form.price) * 100) : 0}%
              </span>
            </div>
          </div>

          <div className="flex justify-end gap-2 border-t border-line px-5 py-3">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="h-9 px-4 text-[12px]">
              Отмена
            </Button>
            <Button type="submit" className="h-9 bg-cobalt px-4 text-[12px] text-white hover:bg-cobalt-deep">
              Добавить товар
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
