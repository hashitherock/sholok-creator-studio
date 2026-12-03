import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Globe,
  Info,
  Lock,
  ShieldCheck,
  Timer,
  Users,
} from "lucide-react";
import { ActivityFeed } from "@/components/studio/ActivityFeed";
import { SectionHeader } from "@/components/studio/PageHeader";
import { openAdminPanel, requestAccess } from "@/components/studio/ServiceCard";
import { ServiceIcon } from "@/components/studio/ServiceIcon";
import { ServiceStatusBadge } from "@/components/studio/StatusBadge";
import { UserAvatar } from "@/components/studio/UserAvatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  accessLabels,
  activity,
  getService,
  initialMembers,
} from "@/lib/studio/mock-data";

export const Route = createFileRoute("/services/$serviceId")({
  loader: ({ params }) => {
    const service = getService(params.serviceId);
    if (!service) throw notFound();
    return { serviceId: service.id, name: service.name, tagline: service.tagline };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.name} — Sholok Admin Studio` : "Service not found";
    const description = loaderData
      ? `${loaderData.tagline}. Status, your access and a shortcut to the ${loaderData.name} Admin Panel.`
      : "This service isn't part of Sholok Admin Studio.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  notFoundComponent: () => (
    <div className="surface mx-auto max-w-md p-8 text-center">
      <h1 className="text-lg font-semibold">Service not found</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        This service isn't part of Sholok Admin Studio.
      </p>
      <Button asChild variant="outline" className="mt-5">
        <Link to="/services">Back to services</Link>
      </Button>
    </div>
  ),
  component: ServiceDetail,
});

function ServiceDetail() {
  const { serviceId } = Route.useLoaderData();
  const service = getService(serviceId);
  if (!service) return null;
  const locked = service.access === "none";
  const team = initialMembers.filter((m) => m.services.includes(service.id));
  const events = activity.filter((a) => a.serviceId === service.id);

  const facts = [
    { label: "Monthly users", value: service.monthlyUsers, icon: Users },
    { label: "Uptime (30 days)", value: service.uptime, icon: ShieldCheck },
    { label: "Pending tasks", value: String(service.pendingTasks), icon: Timer },
  ];

  return (
    <div className="space-y-6">
      <Button asChild variant="ghost" size="sm" className="-ml-2 text-muted-foreground">
        <Link to="/services">
          <ArrowLeft /> All services
        </Link>
      </Button>

      <section className="surface rise-in relative overflow-hidden">
        <div className="h-24 bg-gradient-brand opacity-95 sm:h-28" />
        <div className="bg-grid-faint pointer-events-none absolute inset-x-0 top-0 h-28 opacity-40" />
        <div className="relative -mt-10 flex flex-col gap-5 px-5 pb-6 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <ServiceIcon
              icon={service.icon}
              tone={service.tone}
              size="lg"
              className="bg-card shadow-elevated ring-4 ring-card"
            />
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-semibold tracking-tight">{service.name}</h1>
                <ServiceStatusBadge status={service.status} />
              </div>
              <p className="text-sm text-muted-foreground">{service.tagline}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline">
              <a href={service.publicUrl} target="_blank" rel="noreferrer">
                <Globe /> Visit site
              </a>
            </Button>
            {locked ? (
              <Button variant="brand" onClick={() => requestAccess(service)}>
                <Lock /> Request access
              </Button>
            ) : (
              <Button variant="brand" onClick={() => openAdminPanel(service)}>
                Open Admin Panel <ArrowUpRight />
              </Button>
            )}
          </div>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="grid gap-4 sm:grid-cols-3">
            {facts.map((f, i) => (
              <div key={f.label} className="surface rise-in p-4" style={{ animationDelay: `${i * 60}ms` }}>
                <f.icon className="size-4 text-primary" strokeWidth={1.75} />
                <p className="tabular mt-3 text-2xl font-semibold tracking-tight">{f.value}</p>
                <p className="text-xs text-muted-foreground">{f.label}</p>
              </div>
            ))}
          </div>

          <div className="surface rise-in p-5 sm:p-6">
            <SectionHeader title="About this service" />
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {service.description}
            </p>
            <div className="mt-5 flex items-start gap-3 rounded-lg bg-primary-soft p-4 text-sm text-primary">
              <Info className="mt-0.5 size-4 shrink-0" />
              <p>
                Day-to-day administration for {service.name} happens in its own Admin Panel at{" "}
                <span className="font-medium">{service.adminUrl.replace("https://", "")}</span>.
                The studio is your entry point.
              </p>
            </div>
          </div>

          <div className="surface rise-in p-5 sm:p-6">
            <SectionHeader title="Recent activity" description={`Latest events on ${service.name}`} />
            <div className="mt-3">
              {events.length ? (
                <ActivityFeed events={events} />
              ) : (
                <p className="py-6 text-center text-sm text-muted-foreground">
                  No recent activity on this service.
                </p>
              )}
            </div>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="surface rise-in p-5">
            <SectionHeader title="Your access" />
            <div className="mt-4 flex items-center justify-between">
              <Badge variant={locked ? "muted" : "soft"} className="text-sm">
                {accessLabels[service.access]}
              </Badge>
              <span className="text-xs text-muted-foreground">
                {locked ? "Request to join" : `Last opened ${service.lastOpened}`}
              </span>
            </div>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Category</dt>
                <dd className="font-medium">{service.category}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Team size</dt>
                <dd className="tabular font-medium">{service.team} people</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Admin Panel</dt>
                <dd className="truncate font-medium">
                  <a
                    href={service.adminUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-primary hover:underline"
                  >
                    {service.adminUrl.replace("https://", "")}
                    <ExternalLink className="size-3" />
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="surface rise-in p-5">
            <SectionHeader title="Studio members" description="People with access via the studio" />
            <ul className="mt-4 space-y-3">
              {team.length ? (
                team.map((m) => (
                  <li key={m.id} className="flex items-center gap-3">
                    <UserAvatar name={m.name} online={m.online} />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{m.name}</p>
                      <p className="truncate text-xs text-muted-foreground">{m.title}</p>
                    </div>
                  </li>
                ))
              ) : (
                <li className="text-sm text-muted-foreground">No studio members yet.</li>
              )}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
