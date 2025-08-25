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
import { InfrastructureTimeline } from "@/components/infrastructure-timeline";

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

      {/* Infrastructure Timeline */}
      <InfrastructureTimeline />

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