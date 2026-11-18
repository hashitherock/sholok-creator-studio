import { cn } from "@/lib/utils";

interface WordmarkProps {
  tone?: "dark" | "light";
  showProduct?: boolean;
  className?: string;
}

/** Sholok mark + wordmark. The wordmark uses Archivo Black per brand guidelines. */
export function Wordmark({ tone = "dark", showProduct = true, className }: WordmarkProps) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <LogoMark />
      <div className="flex min-w-0 flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.15rem] tracking-tight",
            tone === "light" ? "text-sidebar-primary" : "text-primary",
          )}
        >
          Sholok
        </span>
        {showProduct && (
          <span
            className={cn(
              "mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.18em]",
              tone === "light" ? "text-sidebar-muted" : "text-muted-foreground",
            )}
          >
            Admin Studio
          </span>
        )}
      </div>
    </div>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative grid size-8 shrink-0 place-items-center overflow-hidden rounded-lg bg-gradient-brand font-display text-base text-primary-foreground shadow-brand",
        className,
      )}
    >
      S
      <span className="absolute right-1 top-1 size-1.5 rounded-full bg-ember-foreground/90" />
    </span>
  );
}
