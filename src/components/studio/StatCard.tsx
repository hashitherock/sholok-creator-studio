import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  delta?: { value: string; direction: "up" | "down"; good?: boolean };
  hint?: string;
  icon: LucideIcon;
  trend?: number[];
  tone?: "primary" | "ember";
  delay?: number;
}

export function StatCard({
  label,
  value,
  delta,
  hint,
  icon: Icon,
  trend,
  tone = "primary",
  delay = 0,
}: StatCardProps) {
  const data = trend?.map((v, i) => ({ i, v }));
  const color = tone === "primary" ? "var(--color-primary)" : "var(--color-ember)";
  const gradId = `spark-${label.replace(/\W/g, "")}`;
  const good = delta ? (delta.good ?? delta.direction === "up") : true;

  return (
    <div
      className="surface surface-interactive rise-in relative overflow-hidden p-5"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <p className="tabular text-3xl font-semibold tracking-tight text-foreground">{value}</p>
        </div>
        <span
          className={cn(
            "grid size-9 place-items-center rounded-lg [&_svg]:size-[18px]",
            tone === "primary" ? "bg-primary-soft text-primary" : "bg-ember-soft text-ember",
          )}
        >
          <Icon strokeWidth={1.75} />
        </span>
      </div>
      <div className="mt-3 flex items-end justify-between gap-3">
        <div className="flex items-center gap-2 text-xs">
          {delta && (
            <span
              className={cn(
                "inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 font-semibold",
                good ? "bg-success-soft text-success" : "bg-ember-soft text-ember",
              )}
            >
              {delta.direction === "up" ? (
                <ArrowUpRight className="size-3" />
              ) : (
                <ArrowDownRight className="size-3" />
              )}
              {delta.value}
            </span>
          )}
          {hint && <span className="text-muted-foreground">{hint}</span>}
        </div>
        {data && (
          <div className="h-9 w-24 shrink-0" aria-hidden>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 2, right: 0, bottom: 0, left: 0 }}>
                <defs>
                  <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={color} stopOpacity={0.28} />
                    <stop offset="100%" stopColor={color} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="v"
                  stroke={color}
                  strokeWidth={1.75}
                  fill={`url(#${gradId})`}
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}
