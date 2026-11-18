import { useState, type ReactNode } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppSidebar } from "./AppSidebar";
import { CommandMenu } from "./CommandMenu";
import { Topbar } from "./Topbar";

export function AppShell({ children }: { children: ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);
  return (
    <TooltipProvider delayDuration={200}>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset className="min-w-0">
          <Topbar onOpenSearch={() => setSearchOpen(true)} />
          <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
            {children}
          </div>
          <footer className="mx-auto flex w-full max-w-7xl flex-col gap-1 px-4 pb-6 text-xs text-muted-foreground sm:flex-row sm:justify-between sm:px-6 lg:px-8">
            <span>© 2026 Sholok · Services Administration & Creator Workspace</span>
            <span>Demo environment — sample data only</span>
          </footer>
        </SidebarInset>
        <CommandMenu open={searchOpen} onOpenChange={setSearchOpen} />
      </SidebarProvider>
    </TooltipProvider>
  );
}
