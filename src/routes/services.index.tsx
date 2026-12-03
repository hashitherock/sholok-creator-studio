import { createFileRoute } from "@tanstack/react-router";
import { Search, SearchX } from "lucide-react";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/studio/EmptyState";
import { PageHeader } from "@/components/studio/PageHeader";
import { ServiceCard } from "@/components/studio/ServiceCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { services, type Service } from "@/lib/studio/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Services — Sholok Admin Studio" },
      {
        name: "description",
        content: "Every Sholok service in one directory. Check status and open each service's Admin Panel.",
      },
      { property: "og:title", content: "Services — Sholok Admin Studio" },
      {
        property: "og:description",
        content: "Every Sholok service in one directory. Check status and open each Admin Panel.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

const categories: ("All" | Service["category"])[] = [
  "All",
  "Media",
  "Commerce",
  "Learning",
  "Careers",
  "Lifestyle",
];

function ServicesPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [mineOnly, setMineOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter(
      (s) =>
        (category === "All" || s.category === category) &&
        (!mineOnly || s.access !== "none") &&
        (!q || `${s.name} ${s.tagline} ${s.category}`.toLowerCase().includes(q)),
    );
  }, [query, category, mineOnly]);

  const reset = () => {
    setQuery("");
    setCategory("All");
    setMineOnly(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Directory"
        title="Sholok services"
        description="Each service is managed in its own Admin Panel. Find a service, check its status and open its panel from here."
      />

      <div className="surface rise-in flex flex-col gap-3 p-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services"
            className="h-10 border-transparent bg-muted/60 pl-9 shadow-none focus-visible:bg-card"
            aria-label="Search services"
          />
        </div>
        <div className="flex gap-1 overflow-x-auto pb-1 md:pb-0">
          {categories.map((c) => (
            <Button variant="ghost"
              key={c}
              onClick={() => setCategory(c)}
              className={cn(
                "cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                category === c
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {c}
            </Button>
          ))}
        </div>
        <label className="flex cursor-pointer items-center gap-2 whitespace-nowrap px-2 text-sm text-muted-foreground">
          <Switch checked={mineOnly} onCheckedChange={setMineOnly} />
          My access only
        </label>
      </div>

      <p className="text-sm text-muted-foreground">
        Showing <span className="tabular font-medium text-foreground">{filtered.length}</span> of{" "}
        {services.length} services
      </p>

      {filtered.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {filtered.map((s, i) => (
            <ServiceCard key={s.id} service={s} delay={i * 40} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={SearchX}
          title="No services match"
          description="Try a different search or clear the filters."
          action={
            <Button variant="outline" onClick={reset}>
              Clear filters
            </Button>
          }
        />
      )}
    </div>
  );
}
