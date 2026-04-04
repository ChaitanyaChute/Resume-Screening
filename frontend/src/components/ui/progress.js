import { cn } from "@/lib/utils";

function Progress({ value = 0, className, indicatorClassName }) {
  const safeValue = Math.max(0, Math.min(100, value));

  return (
    <div
      className={cn("relative h-2 w-full overflow-hidden rounded-full bg-[hsl(var(--muted))]", className)}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={safeValue}
    >
      <div
        className={cn(
          "h-full rounded-full bg-[hsl(var(--primary))] transition-all duration-300 ease-out",
          indicatorClassName
        )}
        style={{ width: `${safeValue}%` }}
      />
    </div>
  );
}

export { Progress };