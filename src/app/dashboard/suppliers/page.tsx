"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  MapPin,
  Package,
  Plus,
  ShoppingCart,
  UserRound,
} from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { Panel } from "@/components/app/panel";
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
import { money } from "@/lib/format";
import { useDemo } from "@/lib/store";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function SuppliersPage() {
  const { suppliers, purchases, addSupplier } = useDemo();
  const [open, setOpen] = useState(false);

  const active = suppliers.filter((s) => s.active);
  const avgLead = Math.round(suppliers.reduce((s, supplier) => s + supplier.leadTime, 0) / suppliers.length);
  const turnover = suppliers.reduce((s, supplier) => s + supplier.turnover, 0);
  const openPurchases = purchases.filter((p) => p.status !== "received");

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="операции · поставщики"
        title="Справочник поставщиков"
        description="Кто поставляет товар, на каких условиях и как быстро. История закупок и оборот считаются автоматически."
        actions={
          <Button onClick={() => setOpen(true)} className="h-9 bg-cobalt px-3 text-[12px] text-white hover:bg-cobalt-deep">
            <Plus className="h-3.5 w-3.5" />
            Добавить поставщика
          </Button>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "активных", value: `${active.length}`, hint: `из ${suppliers.length} в справочнике`, icon: UserRound },
          { label: "средний срок", value: `${avgLead} дн.`, hint: "от заказа до склада", icon: Clock },
          { label: "оборот за год", value: money(turnover), hint: "по всем поставщикам", icon: Package },
          { label: "открытых закупок", value: `${openPurchases.length}`, hint: money(openPurchases.reduce((s, p) => s + p.total, 0)), icon: ShoppingCart },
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

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-2">
        {suppliers.map((supplier) => {
          const related = purchases.filter((p) => p.supplierId === supplier.id);
          const last = related[0];
          return (
            <article
              key={supplier.id}
              className="group relative overflow-hidden rounded-lg border border-line bg-white p-5 transition-colors hover:border-ink/20"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "grid h-11 w-11 place-items-center rounded-lg font-display text-[14px] font-bold tracking-tight",
                      supplier.active ? "bg-ink text-white" : "bg-paper-deep text-ink/40",
                    )}
                  >
                    {supplier.name.replace(/[«»]/g, "").trim().slice(0, 2).toUpperCase()}
                  </span>
                  <div>
                    <h2 className="font-display text-[15px] font-semibold tracking-tight">
                      {supplier.name}
                    </h2>
                    <p className="mt-0.5 flex items-center gap-1 font-mono text-[9.5px] text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {supplier.city}
                      <span className="mx-1 text-line">·</span>
                      {supplier.contact}
                    </p>
                  </div>
                </div>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-medium",
                    supplier.active ? "bg-mint-soft text-mint" : "bg-slate-soft text-slate",
                  )}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {supplier.active ? "активен" : "не работает"}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {supplier.categories.map((category) => (
                  <span
                    key={category}
                    className="rounded border border-line bg-paper px-2 py-0.5 font-mono text-[9px] text-muted-foreground"
                  >
                    {category}
                  </span>
                ))}
              </div>

              <dl className="mt-4 grid grid-cols-3 divide-x divide-line rounded-lg border border-line bg-paper/60">
                {[
                  ["закупок", `${supplier.ordersCount}`],
                  ["оборот", money(supplier.turnover)],
                  ["срок", `${supplier.leadTime} дн.`],
                ].map(([label, value]) => (
                  <div key={label} className="px-3 py-2.5">
                    <dt className="font-mono text-[8.5px] uppercase tracking-[0.08em] text-muted-foreground">
                      {label}
                    </dt>
                    <dd className="mt-1 text-[12px] font-semibold tabular-nums">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-3 flex items-center justify-between gap-3">
                <p className="truncate font-mono text-[9px] text-muted-foreground">
                  {supplier.terms}
                  {last ? ` · последняя ${last.number}` : ""}
                </p>
                <Link
                  href="/dashboard/purchases"
                  className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-cobalt"
                >
                  Закупка
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <Panel
        title="Условия работы"
        hint="сводка по действующим договорённостям"
        bodyClassName="p-0"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead>
              <tr className="border-b border-line bg-paper/70">
                {["поставщик", "категории", "условия оплаты", "срок поставки", "последняя закупка"].map(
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
              {suppliers.map((supplier) => {
                const last = purchases.find((p) => p.supplierId === supplier.id);
                return (
                  <tr key={supplier.id} className="border-b border-line last:border-0">
                    <td className="px-4 py-2.5 text-[11.5px] font-medium">{supplier.name}</td>
                    <td className="px-4 py-2.5 font-mono text-[10px] text-muted-foreground">
                      {supplier.categories.join(", ")}
                    </td>
                    <td className="px-4 py-2.5 text-[11px] text-muted-foreground">{supplier.terms}</td>
                    <td className="px-4 py-2.5 font-mono text-[10px]">{supplier.leadTime} дней</td>
                    <td className="px-4 py-2.5 font-mono text-[10px] text-muted-foreground">
                      {last ? `${last.number} · ${money(last.total)}` : "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>

      <AddSupplierDialog
        open={open}
        onOpenChange={setOpen}
        onCreate={(input) => {
          const supplier = addSupplier(input);
          toast.success("Поставщик добавлен", { description: supplier.name });
        }}
      />
    </div>
  );
}

function AddSupplierDialog({
  open,
  onOpenChange,
  onCreate,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (input: {
    name: string;
    city: string;
    contact: string;
    categories: string;
    leadTime: number;
    terms: string;
  }) => void;
}) {
  const [form, setForm] = useState({
    name: "",
    city: "",
    contact: "",
    categories: "Одежда",
    leadTime: 7,
    terms: "Без предоплаты",
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-0 p-0 sm:max-w-[480px]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!form.name.trim()) return;
            onCreate(form);
            onOpenChange(false);
            setForm({ name: "", city: "", contact: "", categories: "Одежда", leadTime: 7, terms: "Без предоплаты" });
          }}
        >
          <DialogHeader className="border-b border-line px-5 py-4">
            <DialogTitle className="font-display text-lg font-semibold tracking-tight">
              Новый поставщик
            </DialogTitle>
            <DialogDescription className="text-[12px]">
              Заполните карточку — закупки и оборот начнут считаться по этому поставщику.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3.5 px-5 py-4">
            <div className="space-y-1.5">
              <Label className="text-[11.5px]">Название</Label>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="ООО «Северный склад»"
                className="h-9 bg-white text-[12.5px]"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[11.5px]">Город</Label>
                <Input
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Москва"
                  className="h-9 bg-white text-[12.5px]"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[11.5px]">Контактное лицо</Label>
                <Input
                  value={form.contact}
                  onChange={(e) => setForm({ ...form, contact: e.target.value })}
                  placeholder="Имя"
                  className="h-9 bg-white text-[12.5px]"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[11.5px]">Категории</Label>
                <Input
                  value={form.categories}
                  onChange={(e) => setForm({ ...form, categories: e.target.value })}
                  placeholder="Одежда, Обувь"
                  className="h-9 bg-white text-[12.5px]"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[11.5px]">Срок поставки, дней</Label>
                <Input
                  type="number"
                  min={1}
                  value={form.leadTime}
                  onChange={(e) => setForm({ ...form, leadTime: Math.max(1, Number(e.target.value)) })}
                  className="h-9 bg-white text-[12.5px]"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-[11.5px]">Условия оплаты</Label>
              <select
                value={form.terms}
                onChange={(e) => setForm({ ...form, terms: e.target.value })}
                className="h-9 w-full rounded-md border border-line bg-white px-2.5 text-[12.5px] outline-none focus:border-cobalt"
              >
                {["Без предоплаты", "Предоплата 50%", "Полная предоплата", "Частичная предоплата"].map(
                  (option) => (
                    <option key={option}>{option}</option>
                  ),
                )}
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 border-t border-line px-5 py-3">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="h-9 px-4 text-[12px]">
              Отмена
            </Button>
            <Button type="submit" className="h-9 bg-cobalt px-4 text-[12px] text-white hover:bg-cobalt-deep">
              Добавить
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
