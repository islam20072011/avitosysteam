import type { ListingStatus, OrderStatus, ProductStatus, PurchaseStatus } from "./types";

export const money = (value: number, fraction = 0) =>
  new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: fraction,
    minimumFractionDigits: fraction,
  }).format(value);

export const compactMoney = (value: number) =>
  new Intl.NumberFormat("ru-RU", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value) + " ₽";

export const number = (value: number) => new Intl.NumberFormat("ru-RU").format(value);

export const dateShort = (iso: string) =>
  new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "short" }).format(new Date(iso));

export const dateLong = (iso: string) =>
  new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(iso),
  );

export const todayISO = () => new Date().toISOString().slice(0, 10);

export const addDays = (iso: string, days: number) => {
  const d = new Date(iso);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
};

export const productStatus = (stock: number, minStock: number): ProductStatus => {
  if (stock <= 0) return "out";
  if (stock <= minStock) return "low";
  return "in_stock";
};

export const purchaseMeta: Record<
  PurchaseStatus,
  { label: string; className: string; dot: string }
> = {
  ordered: { label: "Заказано", className: "bg-slate-soft text-slate", dot: "bg-slate" },
  paid: { label: "Оплачено", className: "bg-cobalt-soft text-cobalt-deep", dot: "bg-cobalt" },
  shipped: { label: "Отправлено", className: "bg-amber-soft text-amber", dot: "bg-amber" },
  received: { label: "Принято", className: "bg-mint-soft text-mint", dot: "bg-mint" },
  delayed: { label: "Задержано", className: "bg-orange-soft text-orange", dot: "bg-orange" },
  problem: { label: "Проблема", className: "bg-rose-soft text-rose", dot: "bg-rose" },
};

export const orderMeta: Record<OrderStatus, { label: string; className: string; dot: string }> = {
  new: { label: "Новый", className: "bg-cobalt-soft text-cobalt-deep", dot: "bg-cobalt" },
  paid: { label: "Оплачен", className: "bg-slate-soft text-slate", dot: "bg-slate" },
  shipped: { label: "Отправлен", className: "bg-amber-soft text-amber", dot: "bg-amber" },
  delivered: { label: "Доставлен", className: "bg-mint-soft text-mint", dot: "bg-mint" },
  done: { label: "Завершён", className: "bg-ink text-white", dot: "bg-white" },
  returned: { label: "Возврат", className: "bg-orange-soft text-orange", dot: "bg-orange" },
  cancelled: { label: "Отменён", className: "bg-rose-soft text-rose", dot: "bg-rose" },
};

export const listingMeta: Record<
  ListingStatus,
  { label: string; className: string; dot: string }
> = {
  active: { label: "Активно", className: "bg-mint-soft text-mint", dot: "bg-mint" },
  paused: { label: "На паузе", className: "bg-slate-soft text-slate", dot: "bg-slate" },
  moderation: { label: "На проверке", className: "bg-amber-soft text-amber", dot: "bg-amber" },
  sold: { label: "Продано", className: "bg-ink text-white", dot: "bg-white" },
};

export const stockMeta: Record<ProductStatus, { label: string; className: string }> = {
  in_stock: { label: "В наличии", className: "bg-mint-soft text-mint" },
  low: { label: "Мало", className: "bg-amber-soft text-amber" },
  out: { label: "Нет в наличии", className: "bg-rose-soft text-rose" },
};
