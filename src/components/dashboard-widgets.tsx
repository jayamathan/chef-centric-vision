import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Activity, 
  CheckCircle, 
  AlertTriangle, 
  XCircle, 
  Clock,
  Cpu,
  Shield,
  GitBranch,
  Network
} from "lucide-react";
import { StatusIndicator } from "./status-indicator";

export function InfrastructureHealthWidget() {
  const metrics = [
    { label: "Nodes Online", value: "847", status: "success", icon: CheckCircle },
    { label: "Nodes Offline", value: "12", status: "danger", icon: XCircle },
    { label: "Pending Updates", value: "23", status: "warning", icon: Clock },
    { label: "CPU Avg Load", value: "67%", status: "info", icon: Cpu },
  ];

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold">Infrastructure Health</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {metrics.map((metric, index) => (
            <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div className="flex items-center gap-2">
                <StatusIndicator status={metric.status as any} />
                <span className="text-sm text-muted-foreground">{metric.label}</span>
              </div>
              <span className="font-semibold">{metric.value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function ComplianceStatusWidget() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold">Compliance Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Overall Score</span>
            <span className="text-2xl font-bold text-success">92%</span>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2">
                <StatusIndicator status="success" size="sm" />
                Passed Controls
              </span>
              <span>184/200</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2">
                <StatusIndicator status="danger" size="sm" />
                Failed Controls
              </span>
              <span>16/200</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2">
                <StatusIndicator status="warning" size="sm" />
                Warnings
              </span>
              <span>8</span>
            </div>
          </div>

          <Button variant="outline" size="sm" className="w-full">
            View Full Report
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export function RecentActivitiesWidget() {
  const activities = [
    { type: "success", message: "Policy 'web-server-config' deployed to prod", time: "2 min ago" },
    { type: "warning", message: "Node 'web-01' missing compliance scan", time: "15 min ago" },
    { type: "info", message: "Workflow 'database-backup' completed", time: "1 hour ago" },
    { type: "danger", message: "Node 'db-03' failed health check", time: "2 hours ago" },
  ];

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold">Recent Activities</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {activities.map((activity, index) => (
            <div key={index} className="flex items-start gap-3 p-2 rounded-md hover:bg-muted/50">
              <StatusIndicator status={activity.type as any} className="mt-1" />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground">{activity.message}</p>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
        <Button variant="ghost" size="sm" className="w-full mt-3">
          View All Activities
        </Button>
      </CardContent>
    </Card>
  );
}

export function HAClusterWidget() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold">HA Cluster Status</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Cluster Health</span>
            <Badge variant="outline" className="bg-success/10 text-success border-success/20">
              <StatusIndicator status="success" size="sm" className="mr-1" />
              Healthy
            </Badge>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>Leader Node</span>
              <span className="font-medium">chef-server-01</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span>Followers</span>
              <span className="font-medium">3/3 Active</span>
            </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Replication Lag</span>
            <span className="font-medium text-success">&lt; 10ms</span>
          </div>
          </div>

          <Button variant="outline" size="sm" className="w-full">
            <Network className="w-4 h-4 mr-2" />
            Manage Cluster
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export function PendingApprovalsWidget() {
  const approvals = [
    { title: "Update nginx policy v2.1.3", author: "Sarah Chen", priority: "high" },
    { title: "Deploy security patches", author: "Mike Johnson", priority: "critical" },
    { title: "Add new compliance baseline", author: "Alex Kumar", priority: "medium" },
  ];

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold">Pending Approvals</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {approvals.map((approval, index) => (
            <div key={index} className="p-3 rounded-lg border border-border">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-medium text-sm">{approval.title}</h4>
                <Badge 
                  variant={approval.priority === 'critical' ? 'destructive' : 
                          approval.priority === 'high' ? 'default' : 'secondary'}
                  className="text-xs"
                >
                  {approval.priority}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mb-3">by {approval.author}</p>
              <div className="flex gap-2">
                <Button size="sm" variant="default" className="text-xs h-7">Approve</Button>
                <Button size="sm" variant="outline" className="text-xs h-7">Review</Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}