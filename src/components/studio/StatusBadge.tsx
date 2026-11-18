import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import {
  contentStatusLabels,
  statusLabels,
  type ContentStatus,
  type ServiceStatus,
} from "@/lib/studio/mock-data";

const pill = cva(
  "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium",
  {
    variants: {
      tone: {
        success: "bg-success-soft text-success",
        warning: "bg-warning-soft text-warning",
        info: "bg-info-soft text-info",
        primary: "bg-primary-soft text-primary",
        ember: "bg-ember-soft text-ember",
        muted: "bg-muted text-muted-foreground",
      },
    },
  },
);

type PillTone = "success" | "warning" | "info" | "primary" | "ember" | "muted";

function Pill({ tone, label, pulse }: { tone: PillTone; label: string; pulse?: boolean }) {
  return (
    <span className={pill({ tone })}>
      <span className={cn("size-1.5 rounded-full bg-current", pulse && "pulse-dot")} />
      {label}
    </span>
  );
}

const serviceTone: Record<ServiceStatus, PillTone> = {
  operational: "success",
  degraded: "warning",
  maintenance: "info",
};

export function ServiceStatusBadge({ status }: { status: ServiceStatus }) {
  return (
    <Pill tone={serviceTone[status]} label={statusLabels[status]} pulse={status !== "operational"} />
  );
}

const contentTone: Record<ContentStatus, PillTone> = {
  draft: "muted",
  review: "warning",
  scheduled: "info",
  published: "success",
};

export function ContentStatusBadge({ status }: { status: ContentStatus }) {
  return <Pill tone={contentTone[status]} label={contentStatusLabels[status]} />;
}
