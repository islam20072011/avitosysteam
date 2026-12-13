import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Barcode } from "@/components/brand/decor";
import { Logo } from "@/components/brand/logo";

const columns = [
  {
    title: "Продукт",
    links: [
      { label: "Закупки", href: "/dashboard/purchases" },
      { label: "Склад", href: "/dashboard/warehouse" },
      { label: "Заказы", href: "/dashboard/orders" },
      { label: "Финансы", href: "/dashboard/finance" },
    ],
  },
  {
    title: "Разделы",
    links: [
      { label: "Поставщики", href: "/dashboard/suppliers" },
      { label: "Товары", href: "/dashboard/products" },
      { label: "Объявления", href: "/dashboard/listings" },
      { label: "Аналитика", href: "/dashboard/analytics" },
    ],
  },
  {
    title: "Сервис",
    links: [
      { label: "Тарифы", href: "/pricing" },
      { label: "Войти", href: "/login" },
      { label: "Создать аккаунт", href: "/register" },
      { label: "Демо-кабинет", href: "/dashboard" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink text-white">
      <div className="wrap py-14 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo tone="light" />
            <p className="mt-5 max-w-[34ch] text-[13.5px] leading-relaxed text-white/45">
              Автоматизированная система управления закупками, учётом товаров и продажами на
              интернет-площадке Авито.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-mint opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint" />
              </span>
              <span className="font-mono text-[10px] text-white/35">
                демо-данные · без подключения к аккаунту
              </span>
            </div>
          </div>

          {columns.map((column) => (
            <nav key={column.title} className="lg:col-span-2" aria-label={column.title}>
              <p className="mono-label text-white/30">{column.title}</p>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-[13px] text-white/60 transition-colors hover:text-white"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-60" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="lg:col-span-1">
            <p className="mono-label text-white/30">связь</p>
            <a
              href="mailto:hello@avitomarkettrack.ru"
              className="mt-4 inline-block text-[13px] text-white/60 underline-offset-2 hover:text-white hover:underline"
            >
              hello@avitomarkettrack.ru
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4 font-mono text-[10px] text-white/25">
            <span>© 2026 AvitoMarketTrack</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">ИП Смирнов А. В.</span>
          </div>
          <div className="flex items-center gap-4">
            <Barcode className="h-4 text-white/20" bars={16} />
            <span className="font-mono text-[10px] text-white/25">ОБР-2026 · учёт без таблиц</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
