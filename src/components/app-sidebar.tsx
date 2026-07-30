import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupAction,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
} from "@/components/ui/sidebar"
import { Book, Calendar, Home, Mail, Pen, Settings, User } from "lucide-react"


export function AppSidebar() {
    return (
        <Sidebar >
            <SidebarHeader />
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel className="flex gap-2"> <Home />  <span>Dashboard</span></SidebarGroupLabel>
                   
                </SidebarGroup>
                <SidebarGroup>
                    <SidebarGroupLabel className="flex gap-2"> <Book /><span>Courses</span></SidebarGroupLabel>
                    
                </SidebarGroup>
                <SidebarGroup >
                 
                    <SidebarGroupLabel className="flex gap-2"><Pen/><span> Assignments</span></SidebarGroupLabel>
                    
                </SidebarGroup>
                <SidebarGroup >
                 
                    <SidebarGroupLabel className="flex gap-2"><Calendar/><span> Calender</span></SidebarGroupLabel>
                    
                </SidebarGroup>
                <SidebarGroup >
                 
                    <SidebarGroupLabel className="flex gap-2"><Mail/><span> Message</span></SidebarGroupLabel>
                    
                </SidebarGroup>
                <SidebarGroup >
                 
                    <SidebarGroupLabel className="flex gap-2"><User/><span> Community</span></SidebarGroupLabel>
                    
                </SidebarGroup>
                <SidebarGroup >
                 
                    <SidebarGroupLabel className="flex gap-2"><Settings/><span> Setting</span></SidebarGroupLabel>
                    
                </SidebarGroup>
                <SidebarGroup />
            </SidebarContent>
            <SidebarFooter />
        </Sidebar>
    )
}