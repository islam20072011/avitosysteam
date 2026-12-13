import { ArrowRight, FolderOpen, MessageSquare, Table2, Tag } from "lucide-react";
import { RuleLabel } from "@/components/brand/decor";
import { Reveal } from "@/components/brand/motion";

const sources = [
  {
    icon: Table2,
    source: "Excel",
    text: "Остатки обновляются вручную и расходятся с тем, что реально лежит на полке.",
  },
  {
    icon: MessageSquare,
    source: "Telegram",
    text: "Статус закупки и номер отправления приходится искать в переписке с поставщиком.",
  },
  {
    icon: FolderOpen,
    source: "Папка",
    text: "Накладные, счета и фото товара лежат отдельно от заказа и истории операций.",
  },
  {
    icon: Tag,
    source: "Авито",
    text: "Объявления не связаны со складом: продали вещь, а остаток остался прежним.",
  },
];

export function PainSection() {
  return (
    <section id="problem" className="scroll-mt-20 bg-paper py-24 lg:py-32">
      <div className="wrap">
        <RuleLabel index="01" className="mb-14">
          проблема
        </RuleLabel>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <h2 className="display-lg max-w-[12ch]">
              Товар движется. Учёт стоит<span className="text-cobalt">.</span>
            </h2>
            <p className="mt-6 max-w-[40ch] text-[17px] leading-relaxed text-muted-foreground">
              Пока заказ идёт от поставщика к покупателю, его данные живут в четырёх местах.
              В итоге неизвестен ни остаток, ни статус, ни реальная прибыль.
            </p>
            <p className="mt-8 max-w-[36ch] border-l-2 border-cobalt pl-4 font-display text-[19px] font-medium leading-snug tracking-tight">
              Одна операция должна оставлять один след — в одном журнале.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <ul className="border-t border-line">
              {sources.map((item) => (
                <li key={item.source}>
                  <div className="group flex items-start gap-4 border-b border-line py-5 transition-all duration-300 hover:bg-white sm:gap-6 sm:px-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-line bg-white text-ink/60 transition-colors group-hover:border-cobalt/30 group-hover:text-cobalt">
                      <item.icon className="h-4.5 w-4.5" strokeWidth={1.6} />
                    </span>
                    <div className="min-w-0 flex-1 pt-0.5">
                      <p className="font-display text-[15px] font-semibold tracking-tight">
                        {item.source}
                      </p>
                      <p className="mt-1.5 max-w-[46ch] text-[14px] leading-relaxed text-muted-foreground">
                        {item.text}
                      </p>
                    </div>
                    <ArrowRight className="mt-3 h-4 w-4 shrink-0 text-line transition-all group-hover:translate-x-1 group-hover:text-cobalt" />
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-start gap-4 rounded-lg bg-ink p-5 text-white sm:gap-6 sm:p-6">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-cobalt">
                <span className="font-display text-[12px] font-bold tracking-tight">О</span>
              </span>
              <div>
                <p className="font-display text-[15px] font-semibold tracking-tight">Оборот</p>
                <p className="mt-1 max-w-[42ch] text-[14px] leading-relaxed text-white/55">
                  Одна запись на весь путь: закупка, приёмка, склад, объявление, продажа,
                  доставка и деньги.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
