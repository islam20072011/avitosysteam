"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  BarChart3,
  Check,
  KeyRound,
  Link2,
  MessageSquare,
  Package,
  RefreshCw,
  ShieldCheck,
  Tag,
  Truck,
} from "lucide-react";
import { RuleLabel } from "@/components/brand/decor";
import { Reveal } from "@/components/brand/motion";
import { cn } from "@/lib/utils";

const scopes = [
  { icon: Tag, title: "Объявления", detail: "Публикация, цены, просмотры и избранное" },
  { icon: Package, title: "Заказы", detail: "Новые продажи и статусы доставки" },
  { icon: Truck, title: "Доставка", detail: "Треки, пункты выдачи и сроки" },
  { icon: MessageSquare, title: "Сообщения", detail: "Вопросы покупателей по объявлению" },
  { icon: BarChart3, title: "Статистика", detail: "Показы, контакты и конверсия" },
];

const log = [
  { time: "12:04:11", text: "OAuth: доступ подтверждён", tone: "mint" },
  { time: "12:04:12", text: "Загружено 14 объявлений", tone: "plain" },
  { time: "12:04:13", text: "Новый заказ АВ-2087 · 8 900 ₽", tone: "cobalt" },
  { time: "12:04:13", text: "Остаток AMT-SN-001: 12 → 11", tone: "plain" },
  { time: "12:04:14", text: "Синхронизация завершена · 0 ошибок", tone: "mint" },
];

export function IntegrationSection() {
  const reduce = useReducedMotion();
  const [connected, setConnected] = useState(false);
  const isConnected = connected || Boolean(reduce);

  useEffect(() => {
    if (reduce) return;
    const id = window.setTimeout(() => setConnected(true), 900);
    return () => window.clearTimeout(id);
  }, [reduce]);

  return (
    <section id="integration" className="scroll-mt-20 bg-paper py-24 lg:py-32">
      <div className="wrap">
        <RuleLabel index="05" className="mb-14">
          интеграция
        </RuleLabel>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <h2 className="display-lg max-w-[15ch]">
              Ваш аккаунт Авито — часть системы<span className="text-cobalt">.</span>
            </h2>
            <p className="mt-6 max-w-[42ch] text-[16px] leading-relaxed text-muted-foreground">
              Подключение по официальному API: вы подтверждаете доступ, дальше AvitoMarketTrack сам
              подтягивает объявления, заказы, остатки и статистику. Никаких ручных выгрузок и
              повторного ввода.
            </p>

            <ul className="mt-8 space-y-3">
              {[
                "Авторизация через Авито, без передачи пароля",
                "Двусторонняя синхронизация цен и остатков",
                "Журнал каждого изменения — видно, что и когда пришло",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[14px] text-ink/75">
                  <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-cobalt-soft text-cobalt">
                    <Check className="h-2.5 w-2.5" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-2">
              {["OAuth 2.0", "Webhooks", "REST API", "Rate limit safe"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line bg-white px-2.5 py-1 font-mono text-[10px] text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="mt-8 max-w-[40ch] border-l-2 border-line pl-4 font-mono text-[10.5px] leading-relaxed text-muted-foreground">
              Сейчас кабинет работает на демо-данных. Подключение аккаунта появится на следующем
              этапе — архитектура уже готова к нему.
            </p>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="overflow-hidden rounded-xl border border-line bg-white shadow-[0_24px_80px_-48px_rgba(11,14,16,.45)]">
                <div className="flex items-center justify-between border-b border-line bg-paper-deep/60 px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-line" />
                    <span className="h-2 w-2 rounded-full bg-line" />
                    <span className="h-2 w-2 rounded-full bg-line" />
                    <span className="ml-2 font-mono text-[10px] text-muted-foreground">
                      amt / подключение аккаунта
                    </span>
                  </div>
                  <span className="font-mono text-[9px] text-muted-foreground">demo</span>
                </div>

                <div className="grid md:grid-cols-[1fr_0.9fr]">
                  <div className="border-b border-line p-5 md:border-b-0 md:border-r">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#00aaff]/10">
                          <Tag className="h-5 w-5 text-[#0a8fd1]" strokeWidth={1.8} />
                        </span>
                        <div>
                          <p className="text-[13px] font-semibold leading-tight">Авито</p>
                          <p className="mt-0.5 font-mono text-[9px] text-muted-foreground">
                            api.avito.ru · v1
                          </p>
                        </div>
                      </div>
                      <motion.span
                        initial={false}
                        animate={
                          isConnected
                            ? { backgroundColor: "#e2f5ee", color: "#0f9d6e" }
                            : { backgroundColor: "#faf0dc", color: "#b7791f" }
                        }
                        className="rounded-full px-2 py-1 font-mono text-[9px] font-medium"
                      >
                        {isConnected ? "подключено" : "подключение…"}
                      </motion.span>
                    </div>

                    <div className="mt-5 space-y-2.5">
                      {scopes.map((scope, i) => (
                        <motion.div
                          key={scope.title}
                          initial={reduce ? false : { opacity: 0, x: -8 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}
                          className="flex items-center gap-3 rounded-md border border-line bg-paper/60 px-3 py-2.5"
                        >
                          <scope.icon className="h-3.5 w-3.5 shrink-0 text-ink/50" strokeWidth={1.7} />
                          <div className="min-w-0 flex-1">
                            <p className="text-[11.5px] font-medium leading-tight">{scope.title}</p>
                            <p className="truncate font-mono text-[8.5px] text-muted-foreground">
                              {scope.detail}
                            </p>
                          </div>
                          <ShieldCheck className="h-3.5 w-3.5 text-mint" strokeWidth={1.7} />
                        </motion.div>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between rounded-md bg-ink px-3 py-2.5 text-white">
                      <div className="flex items-center gap-2">
                        <KeyRound className="h-3.5 w-3.5 text-white/50" />
                        <span className="font-mono text-[9px] text-white/60">
                          client_id ·•••••• 7f2a
                        </span>
                      </div>
                      <span className="font-mono text-[9px] text-white/30">token active</span>
                    </div>
                  </div>

                  <div className="bg-[#0b0e10] p-5 text-white">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">
                        журнал синхронизации
                      </span>
                      <RefreshCw
                        className={cn(
                          "h-3 w-3 text-white/30",
                          isConnected && !reduce && "animate-[spin_4s_linear_infinite]",
                        )}
                      />
                    </div>

                    <div className="mt-4 space-y-3">
                      {log.map((line, i) => (
                        <motion.div
                          key={line.text}
                          initial={reduce ? false : { opacity: 0, y: 6 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.35, delay: 0.5 + i * 0.22 }}
                          className="flex gap-2.5 font-mono text-[9.5px] leading-relaxed"
                        >
                          <span className="shrink-0 text-white/25">{line.time}</span>
                          <span
                            className={cn(
                              line.tone === "mint" && "text-mint",
                              line.tone === "cobalt" && "text-[#7f95ff]",
                              line.tone === "plain" && "text-white/55",
                            )}
                          >
                            {line.text}
                          </span>
                        </motion.div>
                      ))}
                    </div>

                    <div className="mt-6 rounded-md border border-white/10 bg-white/[0.03] p-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[9px] text-white/35">следующий шаг</span>
                        <Link2 className="h-3 w-3 text-white/30" />
                      </div>
                      <p className="mt-2 text-[11px] leading-snug text-white/65">
                        Связать объявления с карточками товара, чтобы остатки менялись
                        автоматически при каждой продаже.
                      </p>
                    </div>

                    <div className="mt-4 flex items-center gap-2 font-mono text-[8.5px] text-white/25">
                      <span className="h-1 w-1 rounded-full bg-mint" />
                      webhook · order.created
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.16} className="mt-4">
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  ["14", "объявлений под контролем"],
                  ["0", "ручных выгрузок в неделю"],
                  ["< 1 мин", "задержка синхронизации"],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-lg border border-line bg-white p-4">
                    <p className="font-display text-xl font-semibold tracking-tight">{value}</p>
                    <p className="mt-1 text-[11px] leading-snug text-muted-foreground">{label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
