import {
  Activity,
  LayoutGrid,
  LayoutDashboard,
  PenSquare,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  to: "/" | "/services" | "/content" | "/activity" | "/team" | "/settings";
  label: string;
  icon: LucideIcon;
  description: string;
}

export const primaryNav: NavItem[] = [
  { to: "/", label: "Overview", icon: LayoutDashboard, description: "Your workspace at a glance" },
  { to: "/services", label: "Services", icon: LayoutGrid, description: "Launch service Admin Panels" },
  { to: "/content", label: "Creator Workspace", icon: PenSquare, description: "Drafts, reviews and schedules" },
  { to: "/activity", label: "Activity", icon: Activity, description: "Everything happening across Sholok" },
];

export const orgNav: NavItem[] = [
  { to: "/team", label: "Team", icon: Users, description: "Administrators and creators" },
  { to: "/settings", label: "Settings", icon: Settings, description: "Profile and preferences" },
];
