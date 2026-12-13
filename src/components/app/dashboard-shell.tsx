"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Bell,
  ChevronDown,
  ChevronRight,
  LogOut,
  Menu,
  RotateCcw,
  Search,
  Settings,
  Sparkles,
} from "lucide-react";
import { Logo, LogoMark } from "@/components/brand/logo";
import { allNavItems, navGroups } from "@/components/app/nav";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useDemo } from "@/lib/store";
import { currentUser } from "@/lib/demo-data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { resetDemo, purchases, orders } = useDemo();

  const counts: Record<string, number> = {
    "/dashboard/purchases": purchases.filter((p) => p.status !== "received").length,
    "/dashboard/orders": orders.filter((o) => !["done", "returned", "cancelled"].includes(o.status))
      .length,
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 px-5">
        <Logo tone="light" compact />
        <span className="rounded border border-white/15 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-white/35">
          demo
        </span>
      </div>

      <div className="border-b border-white/10 p-3">
        <button
          type="button"
          className="flex w-full items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5 text-left transition-colors hover:bg-white/[0.07]"
        >
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-cobalt font-display text-[11px] font-bold text-white">
            ИП
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[12.5px] font-medium text-white">
              {currentUser.company}
            </span>
            <span className="block font-mono text-[9px] text-white/35">рабочее пространство</span>
          </span>
          <ChevronDown className="h-3.5 w-3.5 text-white/30" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 no-scrollbar" aria-label="Разделы кабинета">
        {navGroups.map((group) => (
          <div key={group.label} className="mb-5 last:mb-0">
            <p className="px-3 pb-2 font-mono text-[9px] uppercase tracking-[0.14em] text-white/25">
              {group.label}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active =
                  item.href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname.startsWith(item.href);
                const count = counts[item.href];
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group relative flex items-center gap-2.5 rounded-md px-3 py-2 text-[13px] transition-colors",
                        active
                          ? "bg-white/[0.09] text-white"
                          : "text-white/50 hover:bg-white/[0.045] hover:text-white/85",
                      )}
                    >
                      {active ? (
                        <motion.span
                          layoutId="sidebar-active"
                          className="absolute inset-y-1.5 left-0 w-0.5 rounded-full bg-cobalt"
                          transition={{ type: "spring", stiffness: 400, damping: 34 }}
                        />
                      ) : null}
                      <item.icon
                        className={cn(
                          "h-4 w-4 shrink-0 transition-colors",
                          active ? "text-cobalt" : "text-white/35 group-hover:text-white/60",
                        )}
                        strokeWidth={1.8}
                      />
                      <span className="flex-1">{item.label}</span>
                      {count ? (
                        <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] text-white/50">
                          {count}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="p-3">
        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-cobalt" />
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/40">
              демо-режим
            </span>
          </div>
          <p className="mt-2 text-[11px] leading-snug text-white/40">
            Изменения хранятся до перезагрузки страницы.
          </p>
          <button
            type="button"
            onClick={() => {
              resetDemo();
              toast.success("Демо-данные восстановлены");
            }}
            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-md border border-white/12 py-1.5 text-[11px] text-white/55 transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            <RotateCcw className="h-3 w-3" />
            Сбросить данные
          </button>
        </div>

        <div className="mt-3 flex items-center gap-2.5 rounded-lg px-2 py-2">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 font-display text-[11px] font-semibold text-white">
            АС
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[12px] font-medium text-white">
              {currentUser.name}
            </span>
            <span className="block font-mono text-[9px] text-white/30">{currentUser.role}</span>
          </span>
          <Link
            href="/dashboard/settings"
            className="grid h-7 w-7 place-items-center rounded-md text-white/30 hover:bg-white/10 hover:text-white"
            aria-label="Настройки"
          >
            <Settings className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function DashboardShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const reduce = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobileOpen(false);
    setProfileOpen(false);
  }

  const current = useMemo(
    () =>
      [...allNavItems]
        .sort((a, b) => b.href.length - a.href.length)
        .find((item) =>
          item.href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(item.href),
        ),
    [pathname],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((v) => !v);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allNavItems;
    return allNavItems.filter((item) => item.label.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[248px] border-r border-white/10 bg-ink lg:block">
        <SidebarContent />
      </aside>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            className="fixed inset-0 z-[70] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
          >
            <button
              type="button"
              aria-label="Закрыть меню"
              className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="absolute inset-y-0 left-0 w-[280px] max-w-[85vw] border-r border-white/10 bg-ink"
              initial={{ x: reduce ? 0 : -300 }}
              animate={{ x: 0 }}
              exit={{ x: reduce ? 0 : -300 }}
              transition={{ duration: reduce ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <SidebarContent onNavigate={() => setMobileOpen(false)} />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="lg:pl-[248px]">
        <header className="sticky top-0 z-30 border-b border-line bg-paper/85 backdrop-blur-xl">
          <div className="mx-auto flex h-14 max-w-[1500px] items-center gap-3 px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="grid h-9 w-9 place-items-center rounded-md border border-line bg-white text-ink lg:hidden"
              aria-label="Открыть меню"
            >
              <Menu className="h-4 w-4" />
            </button>

            <nav className="flex min-w-0 items-center gap-1.5 font-mono text-[10px]" aria-label="Хлебные крошки">
              <Link href="/dashboard" className="hidden text-muted-foreground hover:text-ink sm:block">
                кабинет
              </Link>
              <ChevronRight className="hidden h-3 w-3 text-line sm:block" />
              <span className="truncate text-ink">{current?.label ?? "Обзор"}</span>
              <span className="ml-2 hidden rounded bg-paper-deep px-1.5 py-0.5 text-[9px] text-muted-foreground md:block">
                демо
              </span>
            </nav>

            <div className="ml-auto flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                className="hidden h-9 w-[220px] items-center gap-2 rounded-md border border-line bg-white px-3 text-[12px] text-muted-foreground transition-colors hover:border-ink/20 md:flex"
              >
                <Search className="h-3.5 w-3.5" />
                <span className="flex-1 text-left">Поиск по кабинету</span>
                <kbd className="rounded border border-line bg-paper px-1 py-0.5 font-mono text-[9px]">
                  ⌘K
                </kbd>
              </button>

              <span className="hidden items-center gap-1.5 rounded-full border border-amber/20 bg-amber-soft px-2.5 py-1 font-mono text-[9px] text-amber xl:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                Авито не подключено
              </span>

              <button
                type="button"
                onClick={() => toast("Уведомления", { description: "Новых событий нет — всё под контролем." })}
                className="relative grid h-9 w-9 place-items-center rounded-md border border-line bg-white text-ink/60 transition-colors hover:text-ink"
                aria-label="Уведомления"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-orange" />
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileOpen((v) => !v)}
                  className="flex h-9 items-center gap-2 rounded-md border border-line bg-white pl-1 pr-2 text-[12px] font-medium transition-colors hover:border-ink/20"
                  aria-expanded={profileOpen}
                  aria-label="Артём · профиль"
                >
                  <span className="grid h-7 w-7 place-items-center rounded bg-ink font-display text-[10px] font-semibold text-white">
                    АС
                  </span>
                  <span className="hidden sm:block">Артём</span>
                  <ChevronDown className="h-3 w-3 text-muted-foreground" />
                </button>

                <AnimatePresence>
                  {profileOpen ? (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-11 w-52 overflow-hidden rounded-lg border border-line bg-white shadow-lg"
                    >
                      <div className="border-b border-line px-3.5 py-3">
                        <p className="text-[12.5px] font-medium">{currentUser.name}</p>
                        <p className="mt-0.5 font-mono text-[9px] text-muted-foreground">
                          {currentUser.company}
                        </p>
                      </div>
                      <div className="p-1">
                        <Link
                          href="/dashboard/settings"
                          className="flex items-center gap-2 rounded-md px-2.5 py-2 text-[12px] text-ink/75 hover:bg-paper-deep"
                        >
                          <Settings className="h-3.5 w-3.5" />
                          Настройки
                        </Link>
                        <Link
                          href="/"
                          className="flex items-center gap-2 rounded-md px-2.5 py-2 text-[12px] text-ink/75 hover:bg-paper-deep"
                        >
                          <LogOut className="h-3.5 w-3.5" />
                          На сайт
                        </Link>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>

        <footer className="mx-auto flex max-w-[1500px] flex-col gap-2 px-4 pb-8 pt-4 font-mono text-[9px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>amt · демо-версия · данные не сохраняются между сессиями</span>
          <span className="flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-mint" />
            система работает
          </span>
        </footer>
      </div>

      <Dialog open={commandOpen} onOpenChange={setCommandOpen}>
        <DialogContent className="top-[18%] max-w-[520px] translate-y-0 gap-0 overflow-hidden p-0">
          <DialogTitle className="sr-only">Поиск по кабинету</DialogTitle>
          <div className="flex items-center gap-2.5 border-b border-line px-4 py-3">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Раздел или действие…"
              className="w-full bg-transparent text-[13px] outline-none placeholder:text-muted-foreground"
            />
            <button
              type="button"
              onClick={() => setCommandOpen(false)}
              className="rounded border border-line px-1.5 py-0.5 font-mono text-[9px] text-muted-foreground"
            >
              esc
            </button>
          </div>
          <div className="max-h-[320px] overflow-y-auto p-2">
            {results.length === 0 ? (
              <p className="px-3 py-6 text-center text-[12px] text-muted-foreground">
                Ничего не найдено
              </p>
            ) : (
              results.map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => {
                    setCommandOpen(false);
                    setQuery("");
                    router.push(item.href);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left text-[12.5px] text-ink/75 transition-colors hover:bg-paper-deep hover:text-ink"
                >
                  <item.icon className="h-4 w-4 text-muted-foreground" strokeWidth={1.8} />
                  <span className="flex-1">{item.label}</span>
                  <ChevronRight className="h-3 w-3 text-line" />
                </button>
              ))
            )}
          </div>
          <div className="flex items-center justify-between border-t border-line bg-paper px-4 py-2 font-mono text-[9px] text-muted-foreground">
            <span>↑↓ навигация · ↵ открыть</span>
            <span className="flex items-center gap-1">
              <LogoMark className="h-3.5 w-3.5 rounded-[3px]" />
              AvitoMarketTrack
            </span>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
