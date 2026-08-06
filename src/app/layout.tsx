import { AppSidebar } from "@/components/app-sidebar";
import Avatarhandler from "@/components/Avater/Avatarmian";
import Notification from "@/components/Notif/Notif";
import { InputInline } from "@/components/searach/search";
import SelectRole from "@/components/selectrole/Selectrole";
import { SwitchDemo } from "@/components/switch/switch";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { GraduationCap } from "lucide-react";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className=" flex flex-col">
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
  );
}
