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
    <div className=" flex flex-col ">
      <header className="flex gap-3 py-5 px-3 shadow shadow-gray-300 justify-between items-center">
        <div className="flex gap-0.5 items-center">
          <GraduationCap className="w-10 h-10 text-purple-500" />
          EduBook
        </div>
        <div>
          <InputInline />
        </div>
        <div className="flex gap-3">
          <SwitchDemo />
          <Notification />
          <Avatarhandler />
          <SelectRole />
        </div>
      </header>
      <SidebarProvider
        className="[&_[data-slot=sidebar-container]]:inset-y-20 [&_[data-slot=sidebar-container]]:border-0"
        style={{ "--sidebar-width": "16rem" } as React.CSSProperties}
      >
        <AppSidebar />
        <SidebarTrigger className="absolute top-6 left-40" />
        <main className="bg-gray-100 w-full m-4 rounded-4xl">
          <Outlet />
        </main>
      </SidebarProvider>
    </div>
    // <ThemeProvider>
    //   <div className="flex h-svh flex-col overflow-hidden bg-background">
    //     <header className="z-30 flex shrink-0 items-center justify-between gap-3 border-b border-gray-200 bg-background px-3 py-4 shadow-sm dark:border-gray-700">
    //       <div className="flex items-center gap-0.5 font-medium text-foreground">
    //         <GraduationCap className="h-10 w-10 text-[var(--brand,#6366F1)]" />
    //         EduBook
    //       </div>
    //       <div>
    //         <InputInline />
    //       </div>
    //       <div className="flex items-center gap-3">
    //         <SwitchDemo />
    //         <Notification />
    //         <Avatarhandler />
    //         <SelectRole />
    //       </div>
    //     </header>

    //     <SidebarProvider
    //       className="min-h-0 flex-1 overflow-hidden
    //         [&_[data-slot=sidebar-container]]:!inset-y-auto
    //         [&_[data-slot=sidebar-container]]:!top-[73px]
    //         [&_[data-slot=sidebar-container]]:!bottom-0
    //         [&_[data-slot=sidebar-container]]:!h-auto
    //         [&_[data-slot=sidebar-container]]:border-0
    //         [&_[data-slot=sidebar]]:bg-background"
    //     >
    //       <AppSidebar />
    //       <main className="relative m-4 min-h-0 min-w-0 flex-1 overflow-auto rounded-4xl bg-muted scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
    //     <SidebarTrigger className="absolute top-5 left-10 z-100" />
    //         <Outlet />
    //       </main>
    //     </SidebarProvider>
    //   </div>
    // </ThemeProvider>
  );
}
