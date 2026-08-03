import { AppSidebar } from "@/components/app-sidebar";
import Avatarhandler from "@/components/Avater/Avatarmian";
import Notification from "@/components/Notif/Notif";
import { InputInline } from "@/components/searach/search";
import SelectRole from "@/components/selectrole/Selectrole";
import { SwitchDemo } from "@/components/switch/switch";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { GraduationCap } from "lucide-react";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <ThemeProvider>
      <div className="flex h-svh flex-col overflow-hidden bg-background">
        <header className="z-30 flex shrink-0 items-center justify-between gap-3 border-b border-gray-200 bg-background px-3 py-4 shadow-sm dark:border-gray-700">
          <div className="flex items-center gap-0.5 font-medium text-foreground">
            <GraduationCap className="h-10 w-10 text-[var(--brand,#6366F1)]" />
            EduBook
          </div>
          <div>
            <InputInline />
          </div>
          <div className="flex items-center gap-3">
            <SwitchDemo />
            <Notification />
            <Avatarhandler />
            <SelectRole />
          </div>
        </header>

        <SidebarProvider
          className="min-h-0 flex-1 overflow-hidden
            [&_[data-slot=sidebar-container]]:!inset-y-auto
            [&_[data-slot=sidebar-container]]:!top-[73px]
            [&_[data-slot=sidebar-container]]:!bottom-0
            [&_[data-slot=sidebar-container]]:!h-auto
            [&_[data-slot=sidebar-container]]:border-0
            [&_[data-slot=sidebar]]:bg-background"
        >
          <AppSidebar />
          <main className="relative m-4 min-h-0 min-w-0 flex-1 overflow-auto rounded-4xl bg-muted [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            <SidebarTrigger className="absolute top-3 left-3 z-10" />
            <Outlet />
          </main>
        </SidebarProvider>
      </div>
    </ThemeProvider>
  );
}
