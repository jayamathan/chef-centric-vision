import { SidebarProvider } from "@/components/ui/sidebar";
import { ChefSidebar } from "@/components/chef-sidebar";
import { ChefHeader } from "@/components/chef-header";
import { Outlet } from "react-router-dom";

export function Layout() {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <ChefSidebar />
        <main className="flex-1 flex flex-col">
          <ChefHeader />
          <div className="flex-1">
            <Outlet />
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}