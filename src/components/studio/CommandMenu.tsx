import { useNavigate } from "@tanstack/react-router";
import { Repeat } from "lucide-react";
import { useEffect } from "react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { services } from "@/lib/studio/mock-data";
import { roleLabels, useWorkspace } from "@/lib/studio/workspace";
import { orgNav, primaryNav } from "./nav";

export function CommandMenu({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const navigate = useNavigate();
  const { role, setRole } = useWorkspace();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  const run = (fn: () => void) => {
    onOpenChange(false);
    fn();
  };
  const other = role === "admin" ? "creator" : "admin";

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search pages, services and actions…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Pages">
          {[...primaryNav, ...orgNav].map((item) => (
            <CommandItem
              key={item.to}
              value={`${item.label} ${item.description}`}
              onSelect={() => run(() => navigate({ to: item.to }))}
            >
              <item.icon className="text-muted-foreground" />
              <span>{item.label}</span>
              <span className="ml-auto hidden text-xs text-muted-foreground sm:inline">
                {item.description}
              </span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Services">
          {services.map((s) => (
            <CommandItem
              key={s.id}
              value={`${s.name} ${s.tagline}`}
              onSelect={() =>
                run(() => navigate({ to: "/services/$serviceId", params: { serviceId: s.id } }))
              }
            >
              <s.icon className="text-muted-foreground" />
              <span>{s.name}</span>
              <span className="ml-auto hidden text-xs text-muted-foreground sm:inline">
                {s.tagline}
              </span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem value="switch role" onSelect={() => run(() => setRole(other))}>
            <Repeat className="text-muted-foreground" />
            <span>Switch to {roleLabels[other]} view</span>
            <CommandShortcut>Demo</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
