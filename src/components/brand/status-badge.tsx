import { cn } from "@/lib/utils";

export function StatusBadge({
  label,
  className,
  dot = true,
  size = "md",
}: {
  label: string;
  className?: string;
  dot?: boolean;
  size?: "sm" | "md";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-medium",
        size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs",
        className,
      )}
    >
      {dot ? <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" /> : null}
      {label}
    </span>
  );
}
