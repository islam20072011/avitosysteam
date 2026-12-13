import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Barcode } from "@/components/brand/decor";
import { Counter } from "@/components/brand/motion";
import { ButtonLink } from "@/components/ui/button-link";

export function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-paper-deep pb-24 pt-24 lg:pb-32 lg:pt-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-paper opacity-70" />
      <div className="wrap relative">
        <div className="relative overflow-hidden rounded-2xl bg-ink px-6 py-12 text-white sm:px-10 lg:px-14 lg:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-[380px] w-[380px] rounded-full bg-cobalt/30 blur-[110px]"
          />
          <div aria-hidden className="pointer-events-none absolute inset-0 grid-dark opacity-40" />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="mono-label text-white/35">следующий шаг</p>
              <h2 className="display-lg mt-5 max-w-[16ch]">
                Начните с одной закупки<span className="text-cobalt">.</span>
              </h2>
              <p className="mt-5 max-w-[44ch] text-[15px] leading-relaxed text-white/55">
                Демо-кабинет уже наполнен реальными сценариями: закупка в пути, приёмка, продажа и
                возврат. Пройдите путь заказа целиком — без регистрации и настройки.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink
                  href="/dashboard"
                  className="group h-12 bg-white px-6 text-[15px] font-medium text-ink hover:bg-white/90"
                >
                  Открыть демо-кабинет
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </ButtonLink>
                <ButtonLink
                  href="/pricing"
                  variant="ghost"
                  className="h-12 border border-white/15 px-6 text-[15px] text-white hover:bg-white/[0.06] hover:text-white"
                >
                  Посмотреть тарифы
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-white/12 bg-white/[0.035] p-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">
                    в демо уже есть
                  </span>
                  <span className="font-mono text-[9px] text-white/25">данные · 13.12</span>
                </div>
                <dl className="mt-4 grid grid-cols-2 gap-y-5">
                  {[
                    ["товаров", 8],
                    ["поставщиков", 4],
                    ["закупок", 5],
                    ["заказов", 8],
                  ].map(([label, value]) => (
                    <div key={String(label)}>
                      <dd className="font-display text-2xl font-semibold tracking-tight">
                        <Counter value={Number(value)} />
                      </dd>
                      <dt className="mt-0.5 text-[11px] text-white/40">{label}</dt>
                    </div>
                  ))}
                </dl>
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <Barcode className="h-5 text-white/20" bars={16} />
                  <Link
                    href="/dashboard"
                    className="font-mono text-[9px] text-white/40 underline-offset-2 hover:text-white/70 hover:underline"
                  >
                    avitomarkettrack.demo / кабинет
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
