"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button-link";
import { cn } from "@/lib/utils";

const links = [
  { href: "/#product", label: "Возможности" },
  { href: "/#process", label: "Процесс" },
  { href: "/#analytics", label: "Аналитика" },
  { href: "/pricing", label: "Тарифы" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const light = !scrolled;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-line bg-paper/85 backdrop-blur-xl"
            : "border-b border-white/10 bg-transparent",
        )}
      >
        <div className="wrap flex h-[72px] items-center justify-between gap-6">
          <Logo tone={light ? "light" : "dark"} />

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Основная навигация">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "group relative text-[14px] font-medium transition-colors",
                  light ? "text-white/70 hover:text-white" : "text-ink/70 hover:text-ink",
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-1.5 left-0 h-px w-0 transition-all duration-300 group-hover:w-full",
                    light ? "bg-white/60" : "bg-cobalt",
                  )}
                />
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <ButtonLink
              href="/login"
              variant="ghost"
              className={cn(
                "h-10 px-4 text-[14px]",
                light && "text-white hover:bg-white/10 hover:text-white",
              )}
            >
              Войти
            </ButtonLink>
            <ButtonLink
              href="/dashboard"
              className={cn(
                "group h-10 rounded-md px-4 text-[14px] font-medium transition-transform hover:-translate-y-px active:translate-y-0",
                light
                  ? "bg-white text-ink hover:bg-white/90"
                  : "bg-cobalt text-white hover:bg-cobalt-deep",
              )}
            >
              Открыть демо
              <ArrowUpRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className={cn(
              "grid h-10 w-10 place-items-center rounded-md border lg:hidden",
              light ? "border-white/20 text-white" : "border-line text-ink",
            )}
            aria-label="Открыть меню"
            aria-expanded={open}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-ink text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25 }}
          >
            <div className="wrap flex h-[72px] items-center justify-between">
              <Logo tone="light" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-md border border-white/20"
                aria-label="Закрыть меню"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav
              className="wrap flex flex-1 flex-col justify-center gap-2"
              aria-label="Мобильная навигация"
            >
              {links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.05, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-white/10 py-5 font-display text-3xl font-semibold tracking-tight"
                  >
                    {link.label}
                    <ArrowUpRight className="h-5 w-5 text-white/40" />
                  </Link>
                </motion.div>
              ))}
              <div className="mt-8 flex flex-col gap-3">
                <ButtonLink
                  href="/dashboard"
                  onClick={() => setOpen(false)}
                  className="h-12 bg-white text-[15px] text-ink hover:bg-white/90"
                >
                  Открыть демо-кабинет
                </ButtonLink>
                <ButtonLink
                  href="/login"
                  onClick={() => setOpen(false)}
                  variant="outline"
                  className="h-12 border-white/20 bg-transparent text-[15px] text-white hover:bg-white/10 hover:text-white"
                >
                  Войти
                </ButtonLink>
              </div>
            </nav>
            <div className="wrap flex items-center justify-between py-8 font-mono text-[11px] text-white/40">
              <span>оборот / ос</span>
              <span>демо-версия</span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
