import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

function Sparkline({ data, positive = true }: { data: number[]; positive?: boolean }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const span = max - min || 1;
  const points = data
    .map((value, i) => {
      const x = (i / (data.length - 1)) * 100;
      const y = 26 - ((value - min) / span) * 22;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="h-7 w-20" aria-hidden>
      <polyline
        points={points}
        fill="none"
        stroke={positive ? "var(--mint)" : "var(--orange)"}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function StatCard({
  label,
  value,
  hint,
  delta,
  positive = true,
  icon: Icon,
  spark,
  className,
}: {
  label: string;
  value: string;
  hint?: string;
  delta?: string;
  positive?: boolean;
  icon?: LucideIcon;
  spark?: number[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-lg border border-line bg-white p-4 transition-colors hover:border-ink/15",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="mono-label text-muted-foreground">{label}</p>
        {Icon ? (
          <span className="grid h-7 w-7 place-items-center rounded-md border border-line bg-paper text-ink/45">
            <Icon className="h-3.5 w-3.5" strokeWidth={1.7} />
          </span>
        ) : null}
      </div>

      <div className="mt-2 flex items-end justify-between gap-2">
        <p className="font-display text-[26px] font-semibold leading-none tracking-tight tabular-nums">
          {value}
        </p>
        {spark ? <Sparkline data={spark} positive={positive} /> : null}
      </div>

      <div className="mt-3 flex items-center gap-1.5">
        {delta ? (
          <span
            className={cn(
              "inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 font-mono text-[9px] font-medium",
              positive ? "bg-mint-soft text-mint" : "bg-orange-soft text-orange",
            )}
          >
            {positive ? (
              <ArrowUpRight className="h-2.5 w-2.5" strokeWidth={2.4} />
            ) : (
              <ArrowDownRight className="h-2.5 w-2.5" strokeWidth={2.4} />
            )}
            {delta}
          </span>
        ) : null}
        {hint ? <span className="truncate font-mono text-[9px] text-muted-foreground">{hint}</span> : null}
      </div>
    </div>
  );
}
