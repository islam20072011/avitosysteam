import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Barcode, RuleLabel } from "@/components/brand/decor";
import { Logo } from "@/components/brand/logo";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-ink text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-dark opacity-50" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-1/3 h-[520px] w-[520px] rounded-full bg-cobalt/20 blur-[140px]"
      />

      <div className="relative wrap flex h-[80px] items-center justify-between">
        <Logo tone="light" />
        <span className="font-mono text-[10px] text-white/35">ошибка 404</span>
      </div>

      <div className="relative wrap flex flex-1 flex-col justify-center py-16">
        <RuleLabel index="404" tone="light">
          страница не найдена
        </RuleLabel>
        <h1 className="mt-6 max-w-[16ch] font-display text-[clamp(2.4rem,6vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
          Такой полки
          <br />
          <span className="text-cobalt">на складе нет.</span>
        </h1>
        <p className="mt-5 max-w-[46ch] text-[14px] leading-relaxed text-white/50">
          Страница переехала, была удалена или адрес набран вручную. Вернитесь на главную или
          откройте демо-кабинет — журнал операций на месте.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-md bg-white px-5 text-[13.5px] font-medium text-ink transition-colors hover:bg-white/90"
          >
            <ArrowLeft className="h-4 w-4" />
            На главную
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex h-11 items-center gap-2 rounded-md border border-white/20 px-5 text-[13.5px] font-medium text-white transition-colors hover:bg-white/10"
          >
            Демо-кабинет
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-14 flex items-end justify-between gap-6 border-t border-white/10 pt-6">
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/30">
            оборот / ос · демо-версия
          </p>
          <Barcode className="h-10 text-white/20" bars={22} />
        </div>
      </div>
    </main>
  );
}
