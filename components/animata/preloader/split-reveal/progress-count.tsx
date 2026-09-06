import { cn } from "@/lib/utils";

export function SplitRevealProgressCount({
  loaded,
  total,
  progress,
  foregroundColor,
  className,
}: {
  loaded?: number;
  total?: number;
  progress?: number;
  foregroundColor: string;
  className?: string;
}) {
  const percent =
    progress !== undefined
      ? progress
      : total && total > 0
        ? Math.round(((loaded ?? 0) / total) * 100)
        : 0;

  return (
    <p
      className={cn(
        "mt-3 text-center text-[11px] font-medium tabular-nums tracking-[0.14em]",
        className,
      )}
      style={{ color: `color-mix(in srgb, ${foregroundColor} 60%, transparent)` }}
    >
      {percent}%
    </p>
  );
}
