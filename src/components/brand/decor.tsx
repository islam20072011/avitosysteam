import { cn } from "@/lib/utils";

const widths = [2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 2, 1, 3, 2, 4, 1, 2];

export function Barcode({
  className,
  bars = 24,
  label,
}: {
  className?: string;
  bars?: number;
  label?: string;
}) {
  return (
    <div className={cn("flex items-end gap-[3px]", className)} aria-hidden>
      {widths.slice(0, bars).map((w, i) => (
        <span
          key={i}
          className="block bg-current"
          style={{ width: `${w}px`, height: i % 5 === 0 ? "100%" : "82%" }}
        />
      ))}
      {label ? <span className="sr-only">{label}</span> : null}
    </div>
  );
}

export function RuleLabel({
  index,
  children,
  tone = "dark",
  className,
}: {
  index: string;
  children: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 border-t pt-4",
        tone === "light" ? "border-white/15 text-white/50" : "border-line text-muted-foreground",
        className,
      )}
    >
      <span className="mono-label">{index}</span>
      <span className="mono-label">{children}</span>
    </div>
  );
}
