import { Link } from "@tanstack/react-router";
import { Bell, Check, LogOut, Search, Settings, UserRound } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { initialNotifications } from "@/lib/studio/mock-data";
import { roleLabels, useWorkspace, type WorkspaceRole } from "@/lib/studio/workspace";
import { cn } from "@/lib/utils";

function RoleSwitch() {
  const { role, setRole } = useWorkspace();
  const options: { value: WorkspaceRole; label: string }[] = [
    { value: "admin", label: "Administrator" },
    { value: "creator", label: "Creator" },
  ];
  return (
    <div
      role="radiogroup"
      aria-label="Workspace view"
      className="hidden items-center rounded-lg border bg-muted/60 p-0.5 lg:flex"
    >
      {options.map((o) => (
        <Button variant="ghost" size="sm"
          key={o.value}
          role="radio"
          aria-checked={role === o.value}
          onClick={() => {
            setRole(o.value);
            toast.success(`Switched to ${roleLabels[o.value]} view`);
          }}
          className={cn(
            "cursor-pointer rounded-md px-3 py-1 text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            role === o.value
              ? "bg-card text-primary shadow-xs"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {o.label}
        </Button>
      ))}
    </div>
  );
}

function Notifications() {
  const [items, setItems] = useState(initialNotifications);
  const unread = items.filter((n) => n.unread).length;
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
          <Bell className="size-[18px]" strokeWidth={1.75} />
          {unread > 0 && (
            <span className="absolute right-2 top-2 size-2 rounded-full bg-ember ring-2 ring-background" />
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <p className="text-sm font-semibold">Notifications</p>
          <Button variant="link" size="sm"
            className="cursor-pointer text-xs font-medium text-primary hover:underline disabled:cursor-default disabled:text-muted-foreground disabled:no-underline"
            disabled={unread === 0}
            onClick={() => setItems((all) => all.map((n) => ({ ...n, unread: false })))}
          >
            Mark all read
          </Button>
        </div>
        <ul className="max-h-80 overflow-auto py-1">
          {items.map((n) => (
            <li
              key={n.id}
              className="flex gap-3 px-4 py-3 transition-colors hover:bg-muted/60"
            >
              <span
                className={cn(
                  "mt-1.5 size-2 shrink-0 rounded-full",
                  n.unread ? "bg-ember" : "bg-border-strong",
                )}
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium leading-snug">{n.title}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{n.detail}</p>
              </div>
              <span className="text-xs text-muted-foreground">{n.time}</span>
            </li>
          ))}
        </ul>
        <div className="border-t px-4 py-2.5">
          <Link to="/activity" className="text-xs font-medium text-primary hover:underline">
            View all activity
          </Link>
        </div>
      </PopoverContent>
    </Popover>
  );
}

function UserMenu() {
  const { user, role, setRole } = useWorkspace();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost"
          className="flex cursor-pointer items-center gap-2 rounded-full p-0.5 pr-0.5 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:pr-3"
          aria-label="Account menu"
        >
          <span className="grid size-8 place-items-center rounded-full bg-gradient-brand text-xs font-semibold text-primary-foreground">
            {user.initials}
          </span>
          <span className="hidden text-sm font-medium sm:inline">{user.firstName}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="font-normal">
          <p className="text-sm font-semibold">{user.name}</p>
          <p className="text-xs text-muted-foreground">{user.email}</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuLabel className="text-xs font-medium text-muted-foreground">
          Workspace view
        </DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={role}
          onValueChange={(v) => setRole(v as WorkspaceRole)}
        >
          <DropdownMenuRadioItem value="admin">Service Administrator</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="creator">Content Creator</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem asChild>
            <Link to="/settings">
              <UserRound /> Profile
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link to="/settings">
              <Settings /> Settings
            </Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={() =>
            toast("Demo workspace", {
              description: "Sign-in isn't connected yet, so you stay in the demo.",
              icon: <Check className="size-4" />,
            })
          }
        >
          <LogOut /> Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function Topbar({ onOpenSearch }: { onOpenSearch: () => void }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b bg-background/80 px-3 backdrop-blur-md sm:gap-3 sm:px-6">
      <SidebarTrigger className="size-9 text-muted-foreground" />
      <span className="hidden h-5 w-px bg-border sm:block" />
      <Button variant="outline"
        onClick={onOpenSearch}
        className="group flex h-9 min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-lg border bg-card px-3 text-sm text-muted-foreground shadow-xs transition-all duration-200 hover:border-border-strong hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:max-w-sm"
      >
        <Search className="size-4 shrink-0" />
        <span className="truncate">Search services, pages…</span>
        <kbd className="ml-auto hidden rounded border bg-muted px-1.5 py-0.5 font-mono text-[0.65rem] font-medium sm:inline">
          ⌘K
        </kbd>
      </Button>
      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        <RoleSwitch />
        <Notifications />
        <UserMenu />
      </div>
    </header>
  );
}
