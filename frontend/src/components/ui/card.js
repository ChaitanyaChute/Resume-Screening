import { cn } from "@/lib/utils";

function Card({ className, ...props }) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-[hsl(var(--border))] bg-[linear-gradient(165deg,rgba(255,255,255,0.96),rgba(238,246,255,0.9))] shadow-[0_24px_58px_-36px_rgba(15,23,42,0.42)] dark:border-slate-700/80 dark:bg-[linear-gradient(165deg,rgba(19,30,52,0.95),rgba(10,16,34,0.92))] dark:shadow-[0_28px_74px_-40px_rgba(2,6,20,0.92)]",
        className
      )}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }) {
  return <div className={cn("flex flex-col space-y-2 p-6", className)} {...props} />;
}

function CardTitle({ className, ...props }) {
  return (
    <h3
      className={cn("text-xl font-semibold leading-none tracking-tight text-[hsl(var(--foreground))]", className)}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }) {
  return (
    <p
      className={cn("text-sm leading-relaxed text-[hsl(var(--muted-foreground))]", className)}
      {...props}
    />
  );
}

function CardContent({ className, ...props }) {
  return <div className={cn("p-6 pt-0", className)} {...props} />;
}

function CardFooter({ className, ...props }) {
  return <div className={cn("flex items-center p-6 pt-0", className)} {...props} />;
}

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };