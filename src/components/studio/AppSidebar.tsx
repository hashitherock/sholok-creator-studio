import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import { services } from "@/lib/studio/mock-data";
import { roleLabels, useWorkspace } from "@/lib/studio/workspace";
import { cn } from "@/lib/utils";
import { LogoMark, Wordmark } from "./Wordmark";
import { orgNav, primaryNav, type NavItem } from "./nav";

const itemClass =
  "h-9 gap-3 rounded-lg px-2.5 text-sidebar-foreground/80 transition-colors duration-200 hover:bg-sidebar-accent/70 hover:text-sidebar-accent-foreground data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground data-[active=true]:shadow-[inset_2px_0_0_var(--color-ember)] [&>svg]:size-[18px]";

function isActivePath(pathname: string, to: string) {
  return to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`);
}

function NavGroup({ label, items }: { label: string; items: NavItem[] }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { setOpenMobile } = useSidebar();
  return (
    <SidebarGroup>
      <SidebarGroupLabel className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-sidebar-muted">
        {label}
      </SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu className="gap-0.5">
          {items.map((item) => (
            <SidebarMenuItem key={item.to}>
              <SidebarMenuButton
                asChild
                isActive={isActivePath(pathname, item.to)}
                tooltip={item.label}
                className={itemClass}
              >
                <Link to={item.to} onClick={() => setOpenMobile(false)}>
                  <item.icon strokeWidth={1.75} />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
              {item.to === "/content" && (
                <SidebarMenuBadge className="rounded-full bg-ember px-1.5 text-[0.65rem] text-ember-foreground peer-hover/menu-button:text-ember-foreground peer-data-[active=true]/menu-button:text-ember-foreground">
                  4
                </SidebarMenuBadge>
              )}
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

export function AppSidebar() {
  const { user, role } = useWorkspace();
  const { setOpenMobile } = useSidebar();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const quick = services.filter((s) => s.access !== "none").slice(0, 4);

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      <SidebarHeader className="px-3 pb-2 pt-4">
        <Link
          to="/"
          onClick={() => setOpenMobile(false)}
          className="flex items-center rounded-lg px-1 py-1 outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
        >
          <Wordmark tone="light" className="group-data-[collapsible=icon]:hidden" />
          <LogoMark className="hidden group-data-[collapsible=icon]:grid" />
        </Link>
      </SidebarHeader>

      <SidebarContent className="gap-1 px-1">
        <NavGroup label="Workspace" items={primaryNav} />

        <SidebarGroup className="group-data-[collapsible=icon]:hidden">
          <SidebarGroupLabel className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-sidebar-muted">
            Quick launch
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
              {quick.map((s) => (
                <SidebarMenuItem key={s.id}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === `/services/${s.id}`}
                    className={itemClass}
                  >
                    <Link
                      to="/services/$serviceId"
                      params={{ serviceId: s.id }}
                      onClick={() => setOpenMobile(false)}
                    >
                      <s.icon strokeWidth={1.75} />
                      <span>{s.name.replace("Sholok ", "")}</span>
                      <span
                        className={cn(
                          "ml-auto size-1.5 shrink-0 rounded-full",
                          s.status === "operational" && "bg-success",
                          s.status === "degraded" && "bg-warning",
                          s.status === "maintenance" && "bg-info",
                        )}
                      />
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <NavGroup label="Organization" items={orgNav} />
      </SidebarContent>

      <SidebarFooter className="p-3">
        <div className="rounded-xl border border-sidebar-border bg-sidebar-accent/50 p-3 group-data-[collapsible=icon]:hidden">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-full bg-gradient-brand text-xs font-semibold text-primary-foreground">
              {user.initials}
            </span>
            <div className="min-w-0 leading-tight">
              <p className="truncate text-sm font-medium text-sidebar-accent-foreground">
                {user.name}
              </p>
              <p className="flex items-center gap-1 truncate text-xs text-sidebar-muted">
                <ShieldCheck className="size-3" />
                {roleLabels[role]}
              </p>
            </div>
          </div>
          <a
            href="https://sholok.com"
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex items-center justify-between rounded-md px-1 text-xs text-sidebar-muted transition-colors hover:text-sidebar-accent-foreground"
          >
            studio.sholok.com
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
