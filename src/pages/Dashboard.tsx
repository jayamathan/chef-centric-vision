import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Filter, Download } from "lucide-react";
import {
  InfrastructureHealthWidget,
  ComplianceStatusWidget,
  RecentActivitiesWidget,
  HAClusterWidget,
  PendingApprovalsWidget
} from "@/components/dashboard-widgets";

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Overview</h1>
          <p className="text-muted-foreground">Infrastructure management dashboard</p>
        </div>
        <div className="flex items-center gap-3">
          <Select defaultValue="24hrs">
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="24hrs">24 Hrs</SelectItem>
              <SelectItem value="7days">7 Days</SelectItem>
              <SelectItem value="30days">30 Days</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="default" className="gap-2">
            <Plus className="w-4 h-4" />
            Create Job
          </Button>
        </div>
      </div>

      {/* Status Timeline Mock */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">Infrastructure Timeline (Last 24 Hours)</h2>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-destructive"></div>
              <span>Failed Job Instances</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-info"></div>
              <span>Live Job Instances</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-success"></div>
              <span>Successful Job Instances</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-muted-foreground"></div>
              <span>Scheduled Job Instances</span>
            </div>
          </div>
        </div>
        
        {/* Timeline Grid */}
        <div className="h-48 bg-muted/20 rounded-md border border-border/50 relative overflow-hidden">
          <div className="absolute inset-0 p-4">
            {/* Grid lines */}
            <div className="grid grid-cols-24 h-full">
              {Array.from({length: 24}).map((_, i) => (
                <div key={i} className="border-r border-border/30 relative">
                  <div className="absolute bottom-0 left-0 right-0 text-xs text-center text-muted-foreground pb-1">
                    -{24-i}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Mock data points */}
            <div className="absolute inset-4">
              {/* Failed instances */}
              <div className="absolute top-4 left-[8%] w-2 h-2 bg-destructive rounded-full"></div>
              <div className="absolute top-6 left-[15%] w-2 h-2 bg-destructive rounded-full"></div>
              <div className="absolute top-3 left-[25%] w-2 h-2 bg-destructive rounded-full"></div>
              
              {/* Success instances */}
              <div className="absolute bottom-8 left-[10%] w-2 h-2 bg-success rounded-full"></div>
              <div className="absolute bottom-10 left-[18%] w-2 h-2 bg-success rounded-full"></div>
              <div className="absolute bottom-12 left-[30%] w-2 h-2 bg-success rounded-full"></div>
              <div className="absolute bottom-9 left-[45%] w-2 h-2 bg-success rounded-full"></div>
              
              {/* Live instances */}
              <div className="absolute top-1/2 left-[70%] w-2 h-2 bg-info rounded-full"></div>
              <div className="absolute top-1/2 left-[75%] w-2 h-2 bg-info rounded-full animate-pulse"></div>
              <div className="absolute top-1/2 left-[82%] w-2 h-2 bg-info rounded-full"></div>
              
              {/* Current time marker */}
              <div className="absolute top-0 bottom-0 right-[8%] w-0.5 bg-primary">
                <div className="absolute -top-1 -right-2 w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-primary-foreground rounded-full"></div>
                </div>
                <div className="absolute -bottom-6 -right-4 text-xs font-medium bg-primary text-primary-foreground px-2 py-1 rounded">
                  now
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-destructive"></div>
            <span className="text-sm text-muted-foreground">Failed Job Instances</span>
          </div>
          <div className="text-3xl font-bold">07<span className="text-lg text-muted-foreground">/35</span></div>
        </div>
        
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-info"></div>
            <span className="text-sm text-muted-foreground">Live Job Instances</span>
          </div>
          <div className="text-3xl font-bold">05<span className="text-lg text-muted-foreground">/35</span></div>
        </div>
        
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-warning"></div>
            <span className="text-sm text-muted-foreground">Skipped Job Instances</span>
          </div>
          <div className="text-3xl font-bold">01<span className="text-lg text-muted-foreground">/35</span></div>
        </div>
        
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-success"></div>
            <span className="text-sm text-muted-foreground">Successful Job Instances</span>
          </div>
          <div className="text-3xl font-bold">24<span className="text-lg text-muted-foreground">/35</span></div>
        </div>
        
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-muted-foreground"></div>
            <span className="text-sm text-muted-foreground">Scheduled Job Instances</span>
          </div>
          <div className="text-3xl font-bold">03<span className="text-lg text-muted-foreground">/03</span></div>
        </div>
      </div>

      {/* Widget Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        <InfrastructureHealthWidget />
        <ComplianceStatusWidget />
        <RecentActivitiesWidget />
        <HAClusterWidget />
        <div className="xl:col-span-1 lg:col-span-2">
          <PendingApprovalsWidget />
        </div>
      </div>

      {/* Summary */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-sm text-muted-foreground">31/35 Job instances have been completed</span>
          <div className="w-4 h-4 rounded-full bg-muted border border-border flex items-center justify-center">
            <span className="text-xs">ℹ</span>
          </div>
        </div>
      </div>
    </div>
  );
}