import { useState } from "react";
import { Bell, User, Building, ChevronDown, Search, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { AdvancedSearch } from "@/components/advanced-search";

interface ChefHeaderProps {
  onToggleAnalytics: () => void;
  isAnalyticsOpen: boolean;
}

export function ChefHeader({ onToggleAnalytics, isAnalyticsOpen }: ChefHeaderProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  return (
    <header className="h-16 border-b border-border bg-card flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <nav className="flex items-center space-x-1 text-sm text-muted-foreground">
          <span>Chef 360</span>
          <span className="mx-1">/</span>
          <span className="text-foreground">Overview</span>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        {/* Advanced Search */}
        <Dialog open={isSearchOpen} onOpenChange={setIsSearchOpen}>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon">
              <Search className="h-5 w-5" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[80vh]">
            <DialogHeader>
              <DialogTitle>Advanced Search</DialogTitle>
            </DialogHeader>
            <AdvancedSearch />
          </DialogContent>
        </Dialog>

        {/* Analytics Panel Toggle */}
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onToggleAnalytics}
          className={isAnalyticsOpen ? "bg-muted" : ""}
        >
          <BarChart3 className="h-5 w-5" />
        </Button>

        {/* Organization Switcher */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="gap-2">
              <Building className="h-4 w-4" />
              <span className="hidden sm:inline">Apple Corp</span>
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <Building className="h-4 w-4 mr-2" />
              Apple Corp (Current)
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Building className="h-4 w-4 mr-2" />
              Test Organization
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          <Badge 
            variant="destructive" 
            className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
          >
            3
          </Badge>
        </Button>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="gap-2">
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">Admin</span>
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Profile Settings</DropdownMenuItem>
            <DropdownMenuItem>API Keys</DropdownMenuItem>
            <DropdownMenuItem>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}