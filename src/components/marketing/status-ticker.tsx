import { ArrowRight } from "lucide-react";
import { Marquee } from "@/components/brand/motion";

const statuses = [
  "заказано",
  "оплачено",
  "отправлено",
  "принято",
  "на складе",
  "выставлено",
  "зарезервировано",
  "продано",
  "доставлено",
  "завершено",
  "возврат",
];

export function StatusTicker() {
  return (
    <div className="border-y border-line bg-paper-deep">
      <div className="flex items-center">
        <div className="hidden shrink-0 items-center gap-3 border-r border-line px-6 py-4 md:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
          <span className="mono-label text-ink/50">жизненный цикл заказа</span>
        </div>
        <Marquee
          items={statuses}
          speed={38}
          className="flex-1 py-4"
          itemClassName="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/45"
        />
        <div className="hidden shrink-0 items-center gap-2 border-l border-line px-6 py-4 text-ink/40 lg:flex">
          <span className="mono-label">14 статусов</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </div>
      </div>
    </div>
  );
}
