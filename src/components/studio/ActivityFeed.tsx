import { FileText, KeyRound, ServerCog, UserPlus, type LucideIcon } from "lucide-react";
import type { ActivityEvent, ActivityKind } from "@/lib/studio/mock-data";
import { cn } from "@/lib/utils";

export const activityKindMeta: Record<ActivityKind, { icon: LucideIcon; label: string; tone: string }> = {
  content: { icon: FileText, label: "Content", tone: "bg-primary-soft text-primary" },
  access: { icon: KeyRound, label: "Access", tone: "bg-info-soft text-info" },
  system: { icon: ServerCog, label: "System", tone: "bg-ember-soft text-ember" },
  team: { icon: UserPlus, label: "Team", tone: "bg-success-soft text-success" },
};

export function ActivityFeed({ events }: { events: ActivityEvent[] }) {
  return (
    <ol className="relative space-y-1">
      {events.map((e, i) => {
        const meta = activityKindMeta[e.kind];
        return (
          <li
            key={e.id}
            className="group relative flex gap-3 rounded-lg p-2.5 transition-colors hover:bg-muted/60"
          >
            {i < events.length - 1 && (
              <span className="absolute left-[1.55rem] top-11 bottom-[-0.5rem] w-px bg-border" />
            )}
            <span
              className={cn(
                "relative z-10 grid size-8 shrink-0 place-items-center rounded-lg [&_svg]:size-4",
                meta.tone,
              )}
            >
              <meta.icon strokeWidth={1.75} />
            </span>
            <div className="min-w-0 flex-1 pt-0.5">
              <p className="text-sm leading-snug text-foreground">
                <span className="font-medium">{e.actor}</span>{" "}
                <span className="text-muted-foreground">{e.action}</span>{" "}
                <span className="font-medium">{e.target}</span>
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">{e.time}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
