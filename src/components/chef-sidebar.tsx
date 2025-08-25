import { 
  LayoutDashboard, 
  Server, 
  FileText, 
  CheckCircle, 
  GitBranch, 
  Network, 
  Settings,
  Bell,
  User,
  Building
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

const navigationItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Nodes", url: "/nodes", icon: Server },
  { title: "Policies", url: "/policies", icon: FileText },
  { title: "Compliance", url: "/compliance", icon: CheckCircle },
  { title: "Workflows", url: "/workflows", icon: GitBranch },
  { title: "Cluster/HA", url: "/cluster", icon: Network },
  { title: "Settings", url: "/settings", icon: Settings },
];

export function ChefSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();

  return (
    <Sidebar className={`${collapsed ? "w-16" : "w-64"} border-sidebar-border bg-sidebar`} collapsible="icon">
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">C</span>
            </div>
            <div>
              <h1 className="text-sidebar-foreground font-semibold text-lg">Chef 360</h1>
              <p className="text-sidebar-foreground/70 text-xs">Infrastructure Management</p>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center mx-auto">
            <span className="text-primary-foreground font-bold text-sm">C</span>
          </div>
        )}
      </SidebarHeader>

      <SidebarContent className="p-2">
        <SidebarMenu>
          {navigationItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild>
                <NavLink
                  to={item.url}
                  end={item.url === "/"}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-sidebar-accent text-sidebar-primary"
                        : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                    }`
                  }
                >
                  <item.icon className="h-5 w-5" />
                  {!collapsed && <span>{item.title}</span>}
                </NavLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}