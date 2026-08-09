import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { Book, Calendar, Home, Mail, Pen, Settings, User } from "lucide-react";
import SideBarItem from "./SideBarItem/SideBarItem";

export function AppSidebar() {
  return (
    <Sidebar variant="floating" collapsible="offcanvas">
      <SidebarHeader />
      <SidebarContent>
        <SideBarItem Icon={Home} title="Dashboard" path="/" />
        <SideBarItem Icon={Book} title="Courses" path="/courses" />
        <SideBarItem Icon={Pen} title="Assignments" path="/assignments" />
        <SideBarItem Icon={Calendar} title="Calendar" path="/calendar" />
        <SideBarItem Icon={Mail} title="Messages" path="/messages" />
        <SideBarItem Icon={User} title="Community" path="/community" />
        <SideBarItem Icon={Settings} title="Settings" path="/settings" />
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}
