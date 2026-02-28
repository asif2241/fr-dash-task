import * as React from "react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { adminSidebarItems } from "@/routes/DashboardSidebarItems"
import { LayoutDashboard } from "lucide-react"
import { Button } from "./ui/button"
import { Link } from "react-router"
import { useAuth } from "@/context/useAuth"

// This is sample data.

const data = {
  navMain: adminSidebarItems
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { logout } = useAuth();

  return (
    <Sidebar {...props}>
      <SidebarHeader className="p-4">
        <Link to={"/"} className="flex items-center gap-2 px-2">
          {/* Donezo Logo Placeholder */}
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-600 text-white">
            <LayoutDashboard size={18} />
          </div>
          <span className="text-xl font-black tracking-tight text-zinc-900">Task App</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        {/* We create a SidebarGroup for each parent. */}
        {data.navMain.map((item) => (
          <SidebarGroup key={item.title}>
            <SidebarGroupLabel>{item.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {item.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild className="hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all rounded-xl">
                      <a href={item.url} className="flex items-center gap-3 py-6 px-4">
                        {/* Render the Icon here */}
                        {item.icon && <item.icon size={18} className="text-zinc-500" />}
                        <span className="font-medium text-zinc-600 dark:text-zinc-300">
                          {item.title}
                        </span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarRail />
      <SidebarFooter>
        <Button onClick={logout} variant={"destructive"}>
          Logout
        </Button>
      </SidebarFooter>
    </Sidebar>
  )
}
