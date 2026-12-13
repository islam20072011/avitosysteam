"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Bookmark,
  Eye,
  ExternalLink,
  Pause,
  Play,
  Plug,
  Plus,
  Sparkles,
  Tag,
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
import { dateShort, listingMeta, money } from "@/lib/format";
import { useDemo } from "@/lib/store";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const filters = [
  { id: "all", label: "Все" },
  { id: "active", label: "Активные" },
  { id: "paused", label: "На паузе" },
  { id: "sold", label: "Проданные" },
] as const;

export default function ListingsPage() {
  const { listings, products, toggleListing } = useDemo();
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const [connectOpen, setConnectOpen] = useState(false);

  const rows = useMemo(
    () => listings.filter((l) => filter === "all" || l.status === filter),
    [filter, listings],
  );

  const views = listings.reduce((s, l) => s + l.views, 0);
  const favorites = listings.reduce((s, l) => s + l.favorites, 0);
  const active = listings.filter((l) => l.status === "active");

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="продажи · объявления"
        title="Объявления на Авито"
        description="Карточки, которые видит покупатель. Цена и остаток связаны со складом, статус — с заказами."
        actions={
          <>
            <Button variant="outline" onClick={() => setConnectOpen(true)} className="h-9 px-3 text-[12px]">
              <Plug className="h-3.5 w-3.5" />
              Подключить Авито
            </Button>
            <Button
              onClick={() =>
                toast("Публикация объявления", {
                  description: "В демо-версии объявление не отправляется на Авито.",
                })
              }
              className="h-9 bg-cobalt px-3 text-[12px] text-white hover:bg-cobalt-deep"
            >
              <Plus className="h-3.5 w-3.5" />
              Новое объявление
            </Button>
          </>
        }
      />

      <div className="relative overflow-hidden rounded-lg border border-line bg-ink p-4 text-white sm:p-5">
        <div aria-hidden className="pointer-events-none absolute inset-0 grid-dark opacity-40" />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-white/10">
              <Plug className="h-4 w-4 text-white/70" />
            </span>
            <div>
              <p className="text-[13px] font-medium">Аккаунт Авито не подключён</p>
              <p className="mt-0.5 max-w-[58ch] text-[11.5px] leading-relaxed text-white/45">
                Сейчас здесь демонстрационные объявления. После подключения аккаунта просмотры,
                избранное и заказы будут обновляться автоматически.
              </p>
            </div>
          </div>
          <Button
            onClick={() => setConnectOpen(true)}
            className="h-9 shrink-0 bg-white px-4 text-[12px] text-ink hover:bg-white/90"
          >
            Как подключить
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "активных объявлений", value: `${active.length}`, hint: `из ${listings.length} карточек`, icon: Tag },
          { label: "просмотров", value: views.toLocaleString("ru-RU"), hint: "за всё время", icon: Eye },
          { label: "в избранном", value: favorites.toLocaleString("ru-RU"), hint: `${Math.round((favorites / views) * 100)}% конверсия в интерес`, icon: Bookmark },
          { label: "продвигается", value: `${listings.filter((l) => l.promoted).length}`, hint: "платное продвижение", icon: Sparkles },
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

      <div className="flex flex-wrap items-center gap-1">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            className={cn(
              "rounded-md px-2.5 py-1.5 text-[11.5px] font-medium transition-colors",
              filter === item.id
                ? "bg-ink text-white"
                : "text-muted-foreground hover:bg-white hover:text-ink",
            )}
          >
            {item.label}
          </button>
        ))}
        <span className="ml-auto font-mono text-[9px] text-muted-foreground">
          показы обновляются раз в 15 минут
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {rows.map((listing) => {
          const product = products.find((p) => p.id === listing.productId);
          const meta = listingMeta[listing.status];
          const interest = Math.round((listing.favorites / listing.views) * 100);
          return (
            <article
              key={listing.id}
              className="group overflow-hidden rounded-lg border border-line bg-white transition-all duration-300 hover:border-ink/20 hover:shadow-[0_20px_50px_-34px_rgba(11,14,16,.5)]"
            >
              <div className="relative">
                <ProductThumb
                  src={product?.photo}
                  alt={listing.title}
                  className="aspect-[4/3] w-full"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span className="absolute left-2.5 top-2.5">
                  <StatusBadge label={meta.label} className={meta.className} size="sm" />
                </span>
                {listing.promoted ? (
                  <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded bg-ink/85 px-1.5 py-0.5 font-mono text-[8px] text-white backdrop-blur">
                    <Sparkles className="h-2.5 w-2.5 text-cobalt" />
                    продвигается
                  </span>
                ) : null}
              </div>

              <div className="p-4">
                <p className="line-clamp-2 min-h-9 text-[12.5px] font-medium leading-snug">
                  {listing.title}
                </p>
                <p className="mt-1 font-mono text-[9px] text-muted-foreground">
                  {product?.sku} · опубликовано {dateShort(listing.publishedAt)}
                </p>

                <div className="mt-3 flex items-end justify-between border-b border-line pb-3">
                  <p className="font-display text-lg font-semibold tracking-tight tabular-nums">
                    {money(listing.price)}
                  </p>
                  <div className="text-right">
                    <p className="font-mono text-[9px] text-muted-foreground">
                      <Eye className="mr-1 inline h-2.5 w-2.5" />
                      {listing.views.toLocaleString("ru-RU")}
                    </p>
                    <p className="font-mono text-[9px] text-muted-foreground">
                      <Bookmark className="mr-1 inline h-2.5 w-2.5" />
                      {listing.favorites} · {interest}%
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[8.5px] text-muted-foreground">интерес</span>
                    <div className="h-1 w-16 overflow-hidden rounded-full bg-paper-deep">
                      <div
                        className={cn(
                          "h-full rounded-full",
                          interest >= 5 ? "bg-mint" : "bg-amber",
                        )}
                        style={{ width: `${Math.min(100, interest * 10)}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    {listing.status === "active" || listing.status === "paused" ? (
                      <button
                        type="button"
                        onClick={() => {
                          toggleListing(listing.id);
                          toast.success(
                            listing.status === "active" ? "Объявление на паузе" : "Объявление возобновлено",
                            { description: listing.title },
                          );
                        }}
                        className="inline-flex h-7 items-center gap-1 rounded border border-line px-2 font-mono text-[9px] text-muted-foreground transition-colors hover:border-ink/20 hover:text-ink"
                      >
                        {listing.status === "active" ? (
                          <>
                            <Pause className="h-2.5 w-2.5" /> пауза
                          </>
                        ) : (
                          <>
                            <Play className="h-2.5 w-2.5" /> запустить
                          </>
                        )}
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={() =>
                        toast("Открытие на Авито", {
                          description: "Ссылка появится после подключения аккаунта.",
                        })
                      }
                      className="grid h-7 w-7 place-items-center rounded border border-line text-muted-foreground transition-colors hover:border-ink/20 hover:text-ink"
                      aria-label="Открыть объявление"
                    >
                      <ExternalLink className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {rows.length === 0 ? (
        <Panel>
          <p className="py-10 text-center text-[12px] text-muted-foreground">
            В этом статусе объявлений нет.
          </p>
        </Panel>
      ) : null}

      <Dialog open={connectOpen} onOpenChange={setConnectOpen}>
        <DialogContent className="gap-0 p-0 sm:max-w-[520px]">
          <DialogHeader className="border-b border-line px-5 py-4">
            <DialogTitle className="font-display text-lg font-semibold tracking-tight">
              Подключение аккаунта Авито
            </DialogTitle>
            <DialogDescription className="text-[12px]">
              Интеграция появится на следующем этапе. Вот как это будет работать.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 px-5 py-4">
            {[
              ["01", "Авторизация", "Вы открываете окно Авито и подтверждаете доступ для AvitoMarketTrack. Пароль не передаётся."],
              ["02", "Выбор аккаунта", "Система показывает список аккаунтов и магазинов, доступных для подключения."],
              ["03", "Синхронизация", "Объявления, заказы, остатки и статистика подтягиваются автоматически."],
              ["04", "Связка с каталогом", "Объявление сопоставляется с товаром на складе — остаток меняется при продаже."],
            ].map(([step, title, text]) => (
              <div key={step} className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded bg-paper font-mono text-[9px] text-muted-foreground">
                  {step}
                </span>
                <div>
                  <p className="text-[12px] font-medium">{title}</p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </div>
            ))}
            <div className="rounded-lg border border-amber/25 bg-amber-soft px-3 py-2.5 text-[11px] leading-relaxed text-amber">
              Сейчас в интерфейсе используются демонстрационные объявления, чтобы показать, как будет
              выглядеть рабочий экран после подключения.
            </div>
          </div>
          <div className="flex justify-end border-t border-line px-5 py-3">
            <Button onClick={() => setConnectOpen(false)} className="h-9 bg-ink px-4 text-[12px] text-white hover:bg-ink-soft">
              Понятно
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
