import { useState } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { ChefSidebar } from "@/components/chef-sidebar";
import { ChefHeader } from "@/components/chef-header";
import { RightPanelAnalytics } from "@/components/right-panel-analytics";
import { Outlet } from "react-router-dom";

export function Layout() {
  const [isRightPanelOpen, setIsRightPanelOpen] = useState(false);

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <ChefSidebar />
        <main className={`flex-1 flex flex-col transition-all duration-300 ${
          isRightPanelOpen ? 'mr-80' : 'mr-0'
        }`}>
          <ChefHeader 
            onToggleAnalytics={() => setIsRightPanelOpen(!isRightPanelOpen)}
            isAnalyticsOpen={isRightPanelOpen}
          />
          <div className="flex-1">
            <Outlet />
          </div>
        </main>
        <RightPanelAnalytics 
          isOpen={isRightPanelOpen} 
          onToggle={() => setIsRightPanelOpen(!isRightPanelOpen)} 
        />
      </div>
    </SidebarProvider>
  );
}