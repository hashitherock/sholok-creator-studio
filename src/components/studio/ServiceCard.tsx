import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Lock, Users } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { accessLabels, type Service } from "@/lib/studio/mock-data";
import { cn } from "@/lib/utils";
import { ServiceIcon } from "./ServiceIcon";
import { ServiceStatusBadge } from "./StatusBadge";

export function openAdminPanel(service: Service) {
  toast(`Opening ${service.name} Admin Panel`, {
    description: `${service.adminUrl.replace("https://", "")} — demo only, no panel is connected yet.`,
  });
}

export function requestAccess(service: Service) {
  toast.success(`Access requested for ${service.name}`, {
    description: "A workspace owner will review your request.",
  });
}

export function ServiceCard({ service, delay = 0 }: { service: Service; delay?: number }) {
  const locked = service.access === "none";
  return (
    <article
      className={cn(
        "surface surface-interactive rise-in group relative flex flex-col p-5",
        locked && "bg-muted/40",
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between gap-3">
        <ServiceIcon icon={service.icon} tone={service.tone} />
        <ServiceStatusBadge status={service.status} />
      </div>
      <Link
        to="/services/$serviceId"
        params={{ serviceId: service.id }}
        className="mt-4 rounded-sm outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-2 focus-visible:after:ring-ring"
      >
        <h3 className="text-[0.95rem] font-semibold tracking-tight text-foreground">
          {service.name}
        </h3>
      </Link>
      <p className="mt-1 text-sm text-muted-foreground">{service.tagline}</p>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <Badge variant={locked ? "muted" : "soft"}>
          {locked && <Lock className="size-3" />}
          {accessLabels[service.access]}
        </Badge>
        <span className="inline-flex items-center gap-1">
          <Users className="size-3.5" /> {service.monthlyUsers} monthly
        </span>
      </div>

      <div className="relative z-10 mt-5 flex items-center justify-between gap-2 border-t pt-4">
        <span className="text-xs text-muted-foreground">
          {locked ? "Not available to you" : `Opened ${service.lastOpened}`}
        </span>
        {locked ? (
          <Button size="sm" variant="outline" onClick={() => requestAccess(service)}>
            Request access
          </Button>
        ) : (
          <Button size="sm" variant="soft" onClick={() => openAdminPanel(service)}>
            Open panel <ArrowUpRight />
          </Button>
        )}
      </div>
    </article>
  );
}
