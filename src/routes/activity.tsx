import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ActivityFeed, activityKindMeta } from "@/components/studio/ActivityFeed";
import { PageHeader } from "@/components/studio/PageHeader";
import { Button } from "@/components/ui/button";
import { activity, type ActivityKind } from "@/lib/studio/mock-data";
import { pageHead } from "@/lib/studio/page-head";
export const Route = createFileRoute("/activity")({ head: () => pageHead("Activity", "Workspace events across Sholok services, creators and team."), component: ActivityPage });
function ActivityPage() {
  const [filter, setFilter] = useState<ActivityKind | "all">("all");
  const events = activity.filter(e => filter === "all" || e.kind === filter);
  return <div className="space-y-6"><PageHeader title="Workspace activity" description="The latest from your services and team." />
    <div className="flex flex-wrap gap-2"><Button variant={filter === "all" ? "default" : "outline"} onClick={() => setFilter("all")}>All events</Button>
    {Object.entries(activityKindMeta).map(([key, meta]) => <Button key={key} variant={filter === key ? "default" : "outline"} onClick={() => setFilter(key as ActivityKind)}><meta.icon />{meta.label}</Button>)}</div>
    {(["Today", "Yesterday", "Earlier this week"] as const).map(day => { const rows = events.filter(e => e.day === day); return rows.length ? <section key={day}><h2 className="mb-3 text-sm font-semibold">{day}</h2><ActivityFeed events={rows} /></section> : null; })}
  </div>;
}
