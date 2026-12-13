"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Bell,
  Building2,
  Check,
  CreditCard,
  Plug,
  RefreshCcw,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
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
import { useDemo } from "@/lib/store";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const tabs = [
  { id: "company", label: "Компания", icon: Building2 },
  { id: "integrations", label: "Интеграции", icon: Plug },
  { id: "team", label: "Команда", icon: Users },
  { id: "notifications", label: "Уведомления", icon: Bell },
  { id: "billing", label: "Тариф", icon: CreditCard },
] as const;

type TabId = (typeof tabs)[number]["id"];

const integrations = [
  {
    id: "avito",
    name: "Авито",
    description: "Объявления, заказы, остатки и статистика. OAuth-подключение аккаунта.",
    status: "не подключено",
    tone: "planned",
  },
  {
    id: "bank",
    name: "Банк · расчётный счёт",
    description: "Сверка входящих платежей и оплат поставщикам по выписке.",
    status: "не подключено",
    tone: "planned",
  },
  {
    id: "delivery",
    name: "Службы доставки",
    description: "Трекинг отправлений и статусы вручения из одного окна.",
    status: "не подключено",
    tone: "planned",
  },
  {
    id: "warehouse",
    name: "Сканер штрихкодов",
    description: "Приёмка и списание со склада по штрихкоду SKU.",
    status: "демо",
    tone: "demo",
  },
];

const team = [
  { name: "Алексей Ковалёв", email: "alex@avitomarkettrack.demo", role: "Владелец", initials: "АК", active: true },
  { name: "Мария Соколова", email: "maria@avitomarkettrack.demo", role: "Закупки", initials: "МС", active: true },
  { name: "Игорь Дёмин", email: "igor@avitomarkettrack.demo", role: "Склад", initials: "ИД", active: false },
];

export default function SettingsPage() {
  const { resetDemo } = useDemo();
  const [tab, setTab] = useState<TabId>("company");
  const [resetOpen, setResetOpen] = useState(false);

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="система · настройки"
        title="Настройки пространства"
        description="Профиль компании, подключения и доступы. В демо-версии изменения сохраняются только в этой сессии."
        actions={
          <span className="inline-flex items-center gap-1.5 rounded-md border border-line bg-white px-2.5 py-1.5 font-mono text-[9px] text-muted-foreground">
            <ShieldCheck className="h-3 w-3 text-mint" />
            демо-режим
          </span>
        }
      />

      <div className="grid gap-4 xl:grid-cols-12">
        <nav className="min-w-0 xl:col-span-3">
          <div className="flex gap-1 overflow-x-auto rounded-lg border border-line bg-white p-1 xl:flex-col">
            {tabs.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-md px-3 py-2 text-left text-[12px] font-medium transition-colors",
                  tab === item.id
                    ? "bg-ink text-white"
                    : "text-muted-foreground hover:bg-paper hover:text-ink",
                )}
              >
                <item.icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-3 hidden rounded-lg border border-line bg-paper p-4 xl:block">
            <p className="mono-label text-muted-foreground">версия</p>
            <p className="mt-1 font-mono text-[10.5px]">amt 0.1 · демо</p>
            <p className="mt-3 text-[10.5px] leading-relaxed text-muted-foreground">
              Облачная версия с базой данных, фотохранилищем и Авито API появится на следующем
              этапе.
            </p>
            <Link
              href="/pricing"
              className="mt-3 inline-flex items-center gap-1 font-mono text-[9px] text-cobalt hover:underline"
            >
              тарифы <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </nav>

        <div className="space-y-4 xl:col-span-9">
          {tab === "company" ? <CompanyTab /> : null}
          {tab === "integrations" ? <IntegrationsTab /> : null}
          {tab === "team" ? <TeamTab /> : null}
          {tab === "notifications" ? <NotificationsTab /> : null}
          {tab === "billing" ? <BillingTab /> : null}

          <Panel
            title="Демо-данные"
            hint="сброс вернёт журнал к исходному состоянию"
            bodyClassName="p-4"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[12px] font-medium">Сбросить демо-журнал</p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                  Закупки, заказы, остатки и операции вернутся к демонстрационному набору от
                  13 декабря 2026.
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => setResetOpen(true)}
                className="h-9 shrink-0 border-orange/30 px-3 text-[12px] text-orange hover:bg-orange-soft hover:text-orange"
              >
                <RefreshCcw className="h-3.5 w-3.5" />
                Сбросить
              </Button>
            </div>
          </Panel>
        </div>
      </div>

      <Dialog open={resetOpen} onOpenChange={setResetOpen}>
        <DialogContent className="gap-0 p-0 sm:max-w-[420px]">
          <DialogHeader className="border-b border-line px-5 py-4">
            <DialogTitle className="font-display text-lg font-semibold tracking-tight">
              Сбросить демо-данные?
            </DialogTitle>
            <DialogDescription className="text-[12px]">
              Все изменения этой сессии — новые закупки, заказы и движения склада — будут
              потеряны.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2 px-5 py-3">
            <Button
              variant="outline"
              onClick={() => setResetOpen(false)}
              className="h-9 px-4 text-[12px]"
            >
              Отмена
            </Button>
            <Button
              onClick={() => {
                resetDemo();
                setResetOpen(false);
                toast.success("Демо-данные восстановлены", {
                  description: "Журнал операций вернулся к исходному состоянию.",
                });
              }}
              className="h-9 bg-orange px-4 text-[12px] text-white hover:bg-orange/90"
            >
              Сбросить всё
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function CompanyTab() {
  const [form, setForm] = useState({
    name: "ИП Ковалёв Алексей",
    inn: "770123456789",
    city: "Москва",
    address: "ул. Складовая, 14, склад 3",
    phone: "+7 900 000-00-00",
    email: "hello@avitomarkettrack.demo",
  });

  return (
    <>
      <Panel title="Профиль компании" hint="используется в документах и накладных">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            toast.success("Профиль сохранён", { description: "Изменения видны в этой сессии." });
          }}
          className="space-y-3.5"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <Field
              label="Название"
              value={form.name}
              onChange={(v) => setForm({ ...form, name: v })}
            />
            <Field
              label="ИНН"
              value={form.inn}
              onChange={(v) => setForm({ ...form, inn: v })}
            />
            <Field
              label="Город"
              value={form.city}
              onChange={(v) => setForm({ ...form, city: v })}
            />
            <Field
              label="Телефон"
              value={form.phone}
              onChange={(v) => setForm({ ...form, phone: v })}
            />
            <Field
              label="Email"
              value={form.email}
              onChange={(v) => setForm({ ...form, email: v })}
            />
            <Field
              label="Адрес склада"
              value={form.address}
              onChange={(v) => setForm({ ...form, address: v })}
            />
          </div>
          <div className="flex items-center justify-between border-t border-line pt-3">
            <p className="font-mono text-[9px] text-muted-foreground">
              реквизиты попадут в счёт и накладную
            </p>
            <Button type="submit" className="h-9 bg-cobalt px-4 text-[12px] text-white hover:bg-cobalt-deep">
              Сохранить
            </Button>
          </div>
        </form>
      </Panel>

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { icon: Building2, label: "склад", value: "1 адрес", hint: "Москва" },
          { icon: Wallet, label: "валюта", value: "₽ RUB", hint: "рубли" },
          { icon: Sparkles, label: "канал продаж", value: "Авито", hint: "будет подключён" },
        ].map((item) => (
          <div key={item.label} className="rounded-lg border border-line bg-white p-4">
            <item.icon className="h-3.5 w-3.5 text-ink/30" strokeWidth={1.7} />
            <p className="mt-2.5 mono-label text-muted-foreground">{item.label}</p>
            <p className="mt-1 text-[14px] font-semibold">{item.value}</p>
            <p className="mt-0.5 font-mono text-[9px] text-muted-foreground">{item.hint}</p>
          </div>
        ))}
      </div>
    </>
  );
}

function IntegrationsTab() {
  const [connectOpen, setConnectOpen] = useState(false);

  return (
    <>
      <Panel
        title="Подключения"
        hint="внешние сервисы и данные"
        bodyClassName="p-0"
        action={
          <Button
            onClick={() => setConnectOpen(true)}
            className="h-7 bg-ink px-2.5 text-[11px] text-white hover:bg-ink-soft"
          >
            <Plug className="h-3 w-3" />
            Подключить
          </Button>
        }
      >
        <ul className="divide-y divide-line">
          {integrations.map((item) => (
            <li key={item.id} className="flex flex-col gap-2 px-4 py-3.5 sm:flex-row sm:items-center">
              <div className="flex min-w-0 flex-1 items-start gap-3">
                <span
                  className={cn(
                    "grid h-8 w-8 shrink-0 place-items-center rounded-md",
                    item.id === "avito" ? "bg-cobalt-soft text-cobalt" : "bg-paper text-ink/40",
                  )}
                >
                  <Plug className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-[12px] font-medium">{item.name}</p>
                    <span
                      className={cn(
                        "rounded-full px-1.5 py-0.5 font-mono text-[8px]",
                        item.tone === "demo"
                          ? "bg-mint-soft text-mint"
                          : "bg-paper-deep text-muted-foreground",
                      )}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-0.5 max-w-[60ch] text-[10.5px] leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setConnectOpen(true)}
                className="shrink-0 self-start rounded border border-line px-2.5 py-1.5 font-mono text-[9px] text-muted-foreground transition-colors hover:border-ink/20 hover:text-ink sm:self-auto"
              >
                настроить
              </button>
            </li>
          ))}
        </ul>
      </Panel>

      <div className="flex items-start gap-2.5 rounded-lg border border-amber/25 bg-amber-soft px-4 py-3">
        <Plug className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber" />
        <p className="text-[11px] leading-relaxed text-amber">
          Ключи доступа не хранятся в демо-версии. На следующем этапе появится подключение через
          OAuth Авито, облачная база данных и хранилище фотографий.
        </p>
      </div>

      <Dialog open={connectOpen} onOpenChange={setConnectOpen}>
        <DialogContent className="gap-0 p-0 sm:max-w-[460px]">
          <DialogHeader className="border-b border-line px-5 py-4">
            <DialogTitle className="font-display text-lg font-semibold tracking-tight">
              Подключение сервиса
            </DialogTitle>
            <DialogDescription className="text-[12px]">
              Интеграции появятся на следующем этапе — после подключения базы данных.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2.5 px-5 py-4">
            {[
              "OAuth-авторизация без передачи пароля",
              "Синхронизация объявлений, заказов и остатков",
              "Вебхуки о новых заказах и сообщениях",
              "Хранение фотографий товаров в облаке",
            ].map((row) => (
              <div key={row} className="flex items-center gap-2.5">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-mint-soft text-mint">
                  <Check className="h-2.5 w-2.5" strokeWidth={3} />
                </span>
                <span className="text-[11.5px] text-ink/75">{row}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-end border-t border-line px-5 py-3">
            <Button
              onClick={() => setConnectOpen(false)}
              className="h-9 bg-ink px-4 text-[12px] text-white hover:bg-ink-soft"
            >
              Понятно
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

function TeamTab() {
  return (
    <Panel
      padded={false}
      title="Команда"
      hint="доступ к пространству"
      action={
        <Button
          onClick={() =>
            toast("Приглашение", { description: "В демо-версии письма не отправляются." })
          }
          className="h-7 bg-cobalt px-2.5 text-[11px] text-white hover:bg-cobalt-deep"
        >
          Пригласить
        </Button>
      }
    >
      <ul className="divide-y divide-line">
        {team.map((member) => (
          <li key={member.email} className="flex items-center gap-3 px-4 py-3">
            <span
              className={cn(
                "grid h-8 w-8 shrink-0 place-items-center rounded-full font-mono text-[10px] font-medium",
                member.active ? "bg-ink text-white" : "bg-paper-deep text-ink/40",
              )}
            >
              {member.initials}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12px] font-medium">{member.name}</p>
              <p className="truncate font-mono text-[9px] text-muted-foreground">{member.email}</p>
            </div>
            <span className="rounded border border-line px-1.5 py-0.5 font-mono text-[8.5px] text-muted-foreground">
              {member.role}
            </span>
            <span
              className={cn(
                "font-mono text-[8.5px]",
                member.active ? "text-mint" : "text-muted-foreground",
              )}
            >
              {member.active ? "активен" : "ожидает"}
            </span>
          </li>
        ))}
      </ul>
      <div className="border-t border-line px-4 py-3">
        <p className="text-[10.5px] leading-relaxed text-muted-foreground">
          Роли ограничивают доступ: закупщик не видит финансы, кладовщик — только склад.
        </p>
      </div>
    </Panel>
  );
}

function NotificationsTab() {
  const [items, setItems] = useState([
    { id: "orders", title: "Новый заказ на Авито", text: "Пуш в кабинет и на почту", value: true },
    { id: "delay", title: "Задержка поставки", text: "Если поставщик сдвинул срок", value: true },
    { id: "stock", title: "Остаток ниже минимума", text: "Раз в день по низким SKU", value: true },
    { id: "return", title: "Возврат и брак", text: "Сразу после оформления", value: true },
    { id: "digest", title: "Утренняя сводка", text: "Выручка, заказы и кассовый разрыв", value: false },
  ]);

  return (
    <Panel title="Уведомления" hint="что и когда присылать">
      <ul className="divide-y divide-line">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
            <div className="min-w-0 flex-1">
              <p className="text-[12px] font-medium">{item.title}</p>
              <p className="mt-0.5 text-[10.5px] text-muted-foreground">{item.text}</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={item.value}
              onClick={() =>
                setItems((rows) =>
                  rows.map((row) => (row.id === item.id ? { ...row, value: !row.value } : row)),
                )
              }
              className={cn(
                "relative h-5 w-9 shrink-0 rounded-full transition-colors",
                item.value ? "bg-cobalt" : "bg-paper-deep",
              )}
              aria-label={item.title}
            >
              <span
                className={cn(
                  "absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-all",
                  item.value ? "left-[18px]" : "left-0.5",
                )}
              />
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
        <p className="font-mono text-[9px] text-muted-foreground">
          канал · кабинет{items[2].value ? " + email" : ""}
        </p>
        <Button
          onClick={() => toast.success("Настройки уведомлений сохранены")}
          className="h-8 bg-ink px-3 text-[11px] text-white hover:bg-ink-soft"
        >
          Сохранить
        </Button>
      </div>
    </Panel>
  );
}

function BillingTab() {
  return (
    <>
      <div className="relative overflow-hidden rounded-lg border border-line bg-ink p-5 text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0 grid-dark opacity-40" />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">
              текущий тариф
            </p>
            <p className="mt-1.5 font-display text-2xl font-semibold tracking-tight">Мастер</p>
            <p className="mt-1 max-w-[42ch] text-[11.5px] leading-relaxed text-white/45">
              1 склад, 3 сотрудника, закупки, склад, заказы и аналитика. Демо-режим без оплаты.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:text-right">
            <div>
              <p className="font-mono text-[8.5px] uppercase tracking-[0.1em] text-white/35">
                в месяц
              </p>
              <p className="mt-1 text-[15px] font-semibold">2 990 ₽</p>
            </div>
            <div>
              <p className="font-mono text-[8.5px] uppercase tracking-[0.1em] text-white/35">
                спишется
              </p>
              <p className="mt-1 text-[15px] font-semibold">—</p>
            </div>
          </div>
        </div>
        <div className="relative mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
          <Link
            href="/pricing"
            className="inline-flex h-8 items-center gap-1.5 rounded bg-white px-3 text-[11.5px] font-medium text-ink hover:bg-white/90"
          >
            Сравнить тарифы
            <ArrowUpRight className="h-3 w-3" />
          </Link>
          <span className="font-mono text-[9px] text-white/35">оплата появится в облачной версии</span>
        </div>
      </div>

      <Panel padded={false} title="Использование" hint="лимиты тарифа · демо">
        <ul className="divide-y divide-line">
          {[
            ["Склады", "1 из 1", 100],
            ["Сотрудники", "3 из 3", 100],
            ["SKU в каталоге", "8 из 500", 2],
            ["Закупки за месяц", "9 из 100", 9],
          ].map(([label, value, pct]) => (
            <li key={String(label)} className="px-4 py-3">
              <div className="flex items-baseline justify-between">
                <span className="text-[11.5px]">{label}</span>
                <span className="font-mono text-[10px] text-muted-foreground">{value}</span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-paper-deep">
                <div
                  className={cn(
                    "h-full rounded-full",
                    Number(pct) >= 100 ? "bg-orange" : "bg-cobalt",
                  )}
                  style={{ width: `${Math.max(2, Number(pct))}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </Panel>
    </>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-[11.5px]">{label}</Label>
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 bg-white text-[12.5px]"
      />
    </div>
  );
}
