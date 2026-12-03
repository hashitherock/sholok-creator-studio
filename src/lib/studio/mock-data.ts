import {
  Briefcase,
  CalendarDays,
  Clapperboard,
  GraduationCap,
  HeartPulse,
  Newspaper,
  Plane,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";

/**
 * Demo data for the frontend-only studio. Everything here is fictional and lives in memory.
 * Real service administration happens inside each service's own Admin Panel (adminUrl).
 */

export type ServiceStatus = "operational" | "degraded" | "maintenance";
export type AccessLevel = "owner" | "administrator" | "editor" | "creator" | "none";
export type Tone = "primary" | "ember";

export interface Service {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: "Media" | "Commerce" | "Learning" | "Careers" | "Lifestyle";
  icon: LucideIcon;
  tone: Tone;
  status: ServiceStatus;
  adminUrl: string;
  publicUrl: string;
  access: AccessLevel;
  lastOpened: string;
  pendingTasks: number;
  monthlyUsers: string;
  uptime: string;
  team: number;
}

export const services: Service[] = [
  {
    id: "news",
    name: "Sholok News",
    tagline: "Newsroom & editorial publishing",
    description:
      "Breaking news, long-form features and opinion columns published to millions of readers every day.",
    category: "Media",
    icon: Newspaper,
    tone: "primary",
    status: "operational",
    adminUrl: "https://admin.news.sholok.com",
    publicUrl: "https://news.sholok.com",
    access: "administrator",
    lastOpened: "12 min ago",
    pendingTasks: 8,
    monthlyUsers: "2.4M",
    uptime: "99.98%",
    team: 34,
  },
  {
    id: "bazaar",
    name: "Sholok Shopping",
    tagline: "Marketplace & seller operations",
    description:
      "A curated marketplace connecting local sellers with shoppers, with catalog, orders and seller support.",
    category: "Commerce",
    icon: ShoppingBag,
    tone: "ember",
    status: "operational",
    adminUrl: "https://admin.bazaar.sholok.com",
    publicUrl: "https://bazaar.sholok.com",
    access: "administrator",
    lastOpened: "1 hr ago",
    pendingTasks: 14,
    monthlyUsers: "860K",
    uptime: "99.71%",
    team: 21,
  },
  {
    id: "academy",
    name: "Sholok Academy",
    tagline: "Courses, lessons & instructors",
    description:
      "Video courses and live classes for students and professionals, taught by verified instructors.",
    category: "Learning",
    icon: GraduationCap,
    tone: "primary",
    status: "operational",
    adminUrl: "https://admin.academy.sholok.com",
    publicUrl: "https://academy.sholok.com",
    access: "editor",
    lastOpened: "Yesterday",
    pendingTasks: 5,
    monthlyUsers: "312K",
    uptime: "99.95%",
    team: 12,
  },
  {
    id: "tv",
    name: "Sholok TV",
    tagline: "Video streaming & shows",
    description: "Original shows, live broadcasts and on-demand video across mobile, web and TV.",
    category: "Media",
    icon: Clapperboard,
    tone: "ember",
    status: "operational",
    adminUrl: "https://admin.tv.sholok.com",
    publicUrl: "https://tv.sholok.com",
    access: "creator",
    lastOpened: "2 days ago",
    pendingTasks: 3,
    monthlyUsers: "1.1M",
    uptime: "99.92%",
    team: 18,
  },
  {
    id: "jobs",
    name: "Sholok Jobs",
    tagline: "Careers & recruitment",
    description: "Job listings, employer profiles and candidate matching for the Bangladeshi workforce.",
    category: "Careers",
    icon: Briefcase,
    tone: "primary",
    status: "maintenance",
    adminUrl: "https://admin.jobs.sholok.com",
    publicUrl: "https://jobs.sholok.com",
    access: "administrator",
    lastOpened: "3 days ago",
    pendingTasks: 2,
    monthlyUsers: "540K",
    uptime: "99.80%",
    team: 9,
  },
  {
    id: "health",
    name: "Sholok Health",
    tagline: "Health guides & clinics",
    description: "Doctor-reviewed health articles, clinic directory and appointment requests.",
    category: "Lifestyle",
    icon: HeartPulse,
    tone: "ember",
    status: "operational",
    adminUrl: "https://admin.health.sholok.com",
    publicUrl: "https://health.sholok.com",
    access: "creator",
    lastOpened: "Last week",
    pendingTasks: 1,
    monthlyUsers: "420K",
    uptime: "99.97%",
    team: 7,
  },
  {
    id: "travel",
    name: "Sholok Travel",
    tagline: "Destinations & bookings",
    description: "Travel guides, curated packages and partner hotel listings across South Asia.",
    category: "Lifestyle",
    icon: Plane,
    tone: "primary",
    status: "operational",
    adminUrl: "https://admin.travel.sholok.com",
    publicUrl: "https://travel.sholok.com",
    access: "none",
    lastOpened: "Never",
    pendingTasks: 0,
    monthlyUsers: "190K",
    uptime: "99.94%",
    team: 6,
  },
  {
    id: "events",
    name: "Sholok Events",
    tagline: "Events & ticketing",
    description: "Concerts, conferences and community events with organiser tools and ticket check-in.",
    category: "Lifestyle",
    icon: CalendarDays,
    tone: "ember",
    status: "operational",
    adminUrl: "https://admin.events.sholok.com",
    publicUrl: "https://events.sholok.com",
    access: "none",
    lastOpened: "Never",
    pendingTasks: 0,
    monthlyUsers: "95K",
    uptime: "99.90%",
    team: 5,
  },
];

export const accessLabels: Record<AccessLevel, string> = {
  owner: "Owner",
  administrator: "Administrator",
  editor: "Editor",
  creator: "Creator",
  none: "No access",
};

export const statusLabels: Record<ServiceStatus, string> = {
  operational: "Operational",
  degraded: "Degraded",
  maintenance: "Maintenance",
};

export function getService(id: string) {
  return services.find((s) => s.id === id);
}

/* ---------- Content (creator workspace) ---------- */

export type ContentStatus = "draft" | "review" | "scheduled" | "published";
export type ContentType = "Article" | "Video" | "Lesson" | "Listing" | "Guide";

export interface ContentItem {
  id: string;
  title: string;
  serviceId: string;
  type: ContentType;
  status: ContentStatus;
  author: string;
  updated: string;
  views: number | null;
}

export const contentStatusLabels: Record<ContentStatus, string> = {
  draft: "Draft",
  review: "In review",
  scheduled: "Scheduled",
  published: "Published",
};

export const initialContent: ContentItem[] = [
  { id: "c-1042", title: "Dhaka Metro Line 6 extension: what changes for commuters", serviceId: "news", type: "Article", status: "review", author: "Hasina Begum", updated: "8 min ago", views: null },
  { id: "c-1041", title: "Monsoon travel checklist for Sylhet tea gardens", serviceId: "travel", type: "Guide", status: "draft", author: "Hasina Begum", updated: "34 min ago", views: null },
  { id: "c-1039", title: "Intro to Data Analysis with Python — Lesson 4", serviceId: "academy", type: "Lesson", status: "scheduled", author: "Tanvir Ahmed", updated: "2 hr ago", views: null },
  { id: "c-1036", title: "Behind the scenes: Shapla Nights, Episode 12", serviceId: "tv", type: "Video", status: "published", author: "Farhana Akter", updated: "Today, 09:12", views: 48210 },
  { id: "c-1033", title: "Handloom Jamdani collection — seller spotlight", serviceId: "bazaar", type: "Listing", status: "published", author: "Rafiq Hasan", updated: "Yesterday", views: 12904 },
  { id: "c-1031", title: "Recognising early signs of dengue fever", serviceId: "health", type: "Article", status: "review", author: "Dr. Sadia Rahman", updated: "Yesterday", views: null },
  { id: "c-1028", title: "Budget 2026–27: five numbers that matter", serviceId: "news", type: "Article", status: "published", author: "Hasina Begum", updated: "2 days ago", views: 103482 },
  { id: "c-1025", title: "Interview prep: answering salary questions", serviceId: "jobs", type: "Guide", status: "draft", author: "Imran Chowdhury", updated: "3 days ago", views: null },
  { id: "c-1022", title: "Pohela Boishakh street food trail", serviceId: "tv", type: "Video", status: "scheduled", author: "Farhana Akter", updated: "4 days ago", views: null },
];

/* ---------- Activity ---------- */

export type ActivityKind = "access" | "content" | "system" | "team";

export interface ActivityEvent {
  id: string;
  kind: ActivityKind;
  actor: string;
  action: string;
  target: string;
  serviceId?: string;
  time: string;
  day: "Today" | "Yesterday" | "Earlier this week";
}

export const activity: ActivityEvent[] = [
  { id: "a1", kind: "content", actor: "Hasina Begum", action: "submitted for review", target: "Dhaka Metro Line 6 extension", serviceId: "news", time: "09:41", day: "Today" },
  { id: "a2", kind: "access", actor: "You", action: "opened the admin panel of", target: "Sholok News", serviceId: "news", time: "09:28", day: "Today" },
  { id: "a3", kind: "system", actor: "Status monitor", action: "confirmed healthy checkout on", target: "Sholok Shopping", serviceId: "bazaar", time: "08:55", day: "Today" },
  { id: "a4", kind: "team", actor: "Tanvir Ahmed", action: "was granted Editor access to", target: "Sholok Academy", serviceId: "academy", time: "08:10", day: "Today" },
  { id: "a5", kind: "content", actor: "Farhana Akter", action: "published", target: "Shapla Nights, Episode 12", serviceId: "tv", time: "Yesterday 18:32", day: "Yesterday" },
  { id: "a6", kind: "system", actor: "Platform", action: "scheduled maintenance for", target: "Sholok Jobs", serviceId: "jobs", time: "Yesterday 14:00", day: "Yesterday" },
  { id: "a7", kind: "access", actor: "Rafiq Hasan", action: "signed in from a new device", target: "Chattogram, BD", time: "Yesterday 11:47", day: "Yesterday" },
  { id: "a8", kind: "content", actor: "Dr. Sadia Rahman", action: "updated", target: "Recognising early signs of dengue", serviceId: "health", time: "Mon 16:20", day: "Earlier this week" },
  { id: "a9", kind: "team", actor: "Imran Chowdhury", action: "joined the workspace as", target: "Content Creator", time: "Mon 10:05", day: "Earlier this week" },
];

/* ---------- Team ---------- */

export interface Member {
  id: string;
  name: string;
  email: string;
  title: string;
  role: "Service Administrator" | "Content Creator";
  services: string[];
  online: boolean;
}

export const initialMembers: Member[] = [
  { id: "m1", name: "Hasina Begum", email: "hasina@sholok.com", title: "Head of Digital Services", role: "Service Administrator", services: ["news", "bazaar", "jobs"], online: true },
  { id: "m2", name: "Tanvir Ahmed", email: "tanvir@sholok.com", title: "Learning Producer", role: "Content Creator", services: ["academy"], online: true },
  { id: "m3", name: "Farhana Akter", email: "farhana@sholok.com", title: "Video Lead", role: "Content Creator", services: ["tv", "news"], online: false },
  { id: "m4", name: "Rafiq Hasan", email: "rafiq@sholok.com", title: "Marketplace Operations", role: "Service Administrator", services: ["bazaar"], online: true },
  { id: "m5", name: "Dr. Sadia Rahman", email: "sadia@sholok.com", title: "Medical Editor", role: "Content Creator", services: ["health"], online: false },
  { id: "m6", name: "Imran Chowdhury", email: "imran@sholok.com", title: "Careers Writer", role: "Content Creator", services: ["jobs"], online: false },
];

/* ---------- Overview metrics ---------- */

export const workspaceTrend = [
  { day: "Nov 5", sessions: 42, published: 18 },
  { day: "Nov 6", sessions: 51, published: 22 },
  { day: "Nov 7", sessions: 47, published: 19 },
  { day: "Nov 8", sessions: 38, published: 12 },
  { day: "Nov 9", sessions: 33, published: 10 },
  { day: "Nov 10", sessions: 56, published: 25 },
  { day: "Nov 11", sessions: 61, published: 28 },
  { day: "Nov 12", sessions: 58, published: 31 },
  { day: "Nov 13", sessions: 64, published: 27 },
  { day: "Nov 14", sessions: 70, published: 34 },
  { day: "Nov 15", sessions: 49, published: 21 },
  { day: "Nov 16", sessions: 45, published: 19 },
  { day: "Nov 17", sessions: 73, published: 36 },
  { day: "Nov 18", sessions: 68, published: 38 },
];

export interface Announcement {
  id: string;
  title: string;
  body: string;
  tag: string;
  date: string;
}

export const announcements: Announcement[] = [
  { id: "n1", title: "The studio workspace is here", body: "The Sholok team is previewing a central directory of services and creator activity.", tag: "New", date: "Nov 16" },
  { id: "n2", title: "Editorial style guide v3", body: "Updated Bangla and English style rules for headlines and captions.", tag: "Guide", date: "Nov 12" },
  { id: "n3", title: "Sholok Jobs maintenance window", body: "Friday 02:00–04:00 BST. The Jobs Admin Panel will be read-only.", tag: "Notice", date: "Nov 11" },
];

export interface Notification {
  id: string;
  title: string;
  detail: string;
  time: string;
  unread: boolean;
}

export const initialNotifications: Notification[] = [
  { id: "x1", title: "3 articles await your review", detail: "Sholok News · Editorial queue", time: "5m", unread: true },
  { id: "x2", title: "Sholok Shopping is operational", detail: "Status monitor · resolved", time: "46m", unread: true },
  { id: "x3", title: "Tanvir Ahmed accepted your invite", detail: "Sholok Academy · Editor", time: "1h", unread: false },
];
