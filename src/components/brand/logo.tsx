import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[7px] bg-cobalt",
        className,
      )}
      aria-hidden
    >
      <svg viewBox="0 0 20 20" className="h-4 w-4 text-white" fill="currentColor">
        <rect x="2" y="3" width="2.2" height="14" rx="1" />
        <rect x="6.4" y="3" width="1.4" height="9" rx="0.7" />
        <rect x="6.4" y="14.5" width="1.4" height="2.5" rx="0.7" />
        <rect x="10.2" y="3" width="2.6" height="14" rx="1" />
        <rect x="15.2" y="3" width="1.4" height="6" rx="0.7" />
        <rect x="15.2" y="11" width="1.4" height="6" rx="0.7" />
      </svg>
    </span>
  );
}

export function Logo({
  className,
  tone = "dark",
  withMark = true,
  compact = false,
}: {
  className?: string;
  tone?: "dark" | "light";
  withMark?: boolean;
  compact?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center",
        compact ? "gap-1.5" : "gap-2.5",
        className,
      )}
      aria-label="AvitoMarketTrack — на главную"
    >
      {withMark ? <LogoMark className={compact ? "h-7 w-7 rounded-[6px]" : undefined} /> : null}
      <span
        className={cn(
          "font-display font-bold leading-none tracking-[-0.045em] transition-colors",
          compact ? "text-[11.5px]" : "text-[14.5px] sm:text-[16px]",
          tone === "light" ? "text-white" : "text-ink",
        )}
      >
        AvitoMarketTrack
      </span>
      {compact ? null : (
        <span
          className={cn(
            "mt-0.5 hidden font-mono text-[9px] leading-none tracking-[0.02em] sm:block",
            tone === "light" ? "text-white/40" : "text-muted-foreground",
          )}
        >
          / amt
        </span>
      )}
    </Link>
  );
}
