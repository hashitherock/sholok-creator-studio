import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Eye,
  FilePen,
  LayoutGrid,
  Megaphone,
  PenSquare,
  Send,
  Timer,
} from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ActivityFeed } from "@/components/studio/ActivityFeed";
import { SectionHeader } from "@/components/studio/PageHeader";
import { ServiceCard } from "@/components/studio/ServiceCard";
import { ServiceIcon } from "@/components/studio/ServiceIcon";
import { StatCard } from "@/components/studio/StatCard";
import { ServiceStatusBadge } from "@/components/studio/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  activity,
  announcements,
  initialContent,
  services,
  workspaceTrend,
} from "@/lib/studio/mock-data";
import { useTodayLabel } from "@/lib/studio/use-today";
import { roleLabels, useWorkspace } from "@/lib/studio/workspace";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Overview — Sholok Admin Studio" },
      {
        name: "description",
        content:
          "Your central workspace for Sholok services: launch Admin Panels, track content and stay on top of service health.",
      },
      { property: "og:title", content: "Sholok Admin Studio" },
      {
        property: "og:description",
        content: "Services Administration & Creator Workspace for the Sholok team.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Overview,
});

const chartConfig = {
  sessions: { label: "Panel sessions", color: "var(--color-chart-1)" },
  published: { label: "Published", color: "var(--color-chart-2)" },
} satisfies ChartConfig;

function Overview() {
  const { user, role } = useWorkspace();
  const today = useTodayLabel();
  const accessible = services.filter((s) => s.access !== "none");
  const attention = services.filter((s) => s.status !== "operational");
  const inReview = initialContent.filter((c) => c.status === "review").length;
  const isAdmin = role === "admin";

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <section className="surface rise-in relative overflow-hidden bg-gradient-brand-soft p-6 sm:p-8">
        <div className="bg-grid-faint pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
        <div className="pointer-events-none absolute -right-16 -top-24 size-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-40 size-56 rounded-full bg-ember/10 blur-3xl" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="soft" className="bg-card/80">
                {roleLabels[role]}
              </Badge>
              {today && <span className="text-xs text-muted-foreground">{today}</span>}
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Welcome back, <span className="text-gradient-brand">{user.firstName}</span>
            </h1>
            <p className="text-[0.95rem] text-muted-foreground">
              {isAdmin
                ? `You manage ${accessible.length} Sholok services. ${attention.length} need your attention today.`
                : `${inReview} pieces of your content are waiting in review across Sholok services.`}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="brand" size="lg">
              <Link to={isAdmin ? "/services" : "/content"}>
                {isAdmin ? <LayoutGrid /> : <PenSquare />}
                {isAdmin ? "Launch a service" : "Open my workspace"}
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="bg-card/80">
              <Link to="/activity">
                View activity <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {isAdmin ? (
          <>
            <StatCard label="Services you manage" value={String(accessible.length)} icon={LayoutGrid} hint="of 8 on Sholok" trend={[4, 4, 5, 5, 5, 6, 6]} />
            <StatCard label="Pending tasks" value="33" icon={Timer} tone="ember" delta={{ value: "12%", direction: "down", good: true }} hint="vs last week" trend={[44, 41, 39, 40, 37, 35, 33]} delay={60} />
            <StatCard label="Panel sessions" value="68" icon={CheckCircle2} delta={{ value: "18%", direction: "up" }} hint="today" trend={[42, 51, 47, 56, 61, 64, 68]} delay={120} />
            <StatCard label="Open incidents" value={String(attention.length)} icon={AlertTriangle} tone="ember" hint="1 degraded · 1 maintenance" delay={180} />
          </>
        ) : (
          <>
            <StatCard label="Drafts" value="12" icon={FilePen} hint="3 updated today" trend={[8, 9, 9, 10, 11, 11, 12]} />
            <StatCard label="In review" value={String(inReview)} icon={Send} tone="ember" hint="avg. 4h to approve" delay={60} />
            <StatCard label="Published this week" value="38" icon={CheckCircle2} delta={{ value: "24%", direction: "up" }} hint="vs last week" trend={[18, 22, 19, 25, 28, 31, 38]} delay={120} />
            <StatCard label="Views this week" value="164K" icon={Eye} tone="ember" delta={{ value: "9%", direction: "up" }} trend={[90, 110, 104, 128, 140, 151, 164]} delay={180} />
          </>
        )}
      </section>

      {/* Chart + health */}
      <section className="grid gap-4 lg:grid-cols-3">
        <div className="surface rise-in p-5 lg:col-span-2 sm:p-6">
          <SectionHeader
            title="Workspace activity"
            description="Admin Panel sessions and published content, last 14 days"
          />
          <ChartContainer config={chartConfig} className="mt-6 aspect-auto h-64 w-full">
            <AreaChart data={workspaceTrend} margin={{ left: -18, right: 8, top: 4 }}>
              <defs>
                <linearGradient id="fill-sessions" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-sessions)" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="var(--color-sessions)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="fill-published" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-published)" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="var(--color-published)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} strokeDasharray="3 4" />
              <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={10} minTickGap={24} />
              <YAxis tickLine={false} axisLine={false} tickMargin={6} width={40} />
              <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
              <Area dataKey="sessions" type="monotone" stroke="var(--color-sessions)" strokeWidth={2} fill="url(#fill-sessions)" />
              <Area dataKey="published" type="monotone" stroke="var(--color-published)" strokeWidth={2} fill="url(#fill-published)" />
            </AreaChart>
          </ChartContainer>
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-chart-1" /> Panel sessions
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-chart-2" /> Published content
            </span>
          </div>
        </div>

        <div className="surface rise-in flex flex-col p-5 sm:p-6">
          <SectionHeader title="Service health" description="Live status across Sholok" />
          <ul className="mt-4 flex-1 divide-y">
            {services.slice(0, 6).map((s) => (
              <li key={s.id}>
                <Link
                  to="/services/$serviceId"
                  params={{ serviceId: s.id }}
                  className="-mx-2 flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-muted/60"
                >
                  <ServiceIcon icon={s.icon} tone={s.tone} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{s.name}</p>
                    <p className="tabular text-xs text-muted-foreground">{s.uptime} uptime</p>
                  </div>
                  <ServiceStatusBadge status={s.status} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Quick launch */}
      <section className="space-y-4">
        <SectionHeader
          title="Jump back in"
          description="Services you opened most recently"
          action={
            <Button asChild variant="ghost" size="sm" className="text-primary">
              <Link to="/services">
                All services <ArrowRight />
              </Link>
            </Button>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {accessible.slice(0, 4).map((s, i) => (
            <ServiceCard key={s.id} service={s} delay={i * 60} />
          ))}
        </div>
      </section>

      {/* Activity + announcements */}
      <section className="grid gap-4 lg:grid-cols-3">
        <div className="surface rise-in p-5 lg:col-span-2 sm:p-6">
          <SectionHeader
            title="Recent activity"
            action={
              <Button asChild variant="ghost" size="sm" className="text-primary">
                <Link to="/activity">
                  View all <ArrowRight />
                </Link>
              </Button>
            }
          />
          <div className="mt-3">
            <ActivityFeed events={activity.slice(0, 5)} />
          </div>
        </div>
        <div className="surface rise-in p-5 sm:p-6">
          <SectionHeader title="Announcements" />
          <ul className="mt-4 space-y-3">
            {announcements.map((a) => (
              <li
                key={a.id}
                className="rounded-lg border bg-background/60 p-3.5 transition-colors hover:border-border-strong"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={a.tag === "Notice" ? "ember" : "soft"}>
                    <Megaphone className="size-3" />
                    {a.tag}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{a.date}</span>
                </div>
                <p className="mt-2 text-sm font-medium">{a.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{a.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
