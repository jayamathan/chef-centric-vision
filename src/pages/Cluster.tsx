import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { 
  Network, 
  Server, 
  Activity, 
  AlertTriangle, 
  CheckCircle,
  Clock,
  Zap,
  Database,
  Shield,
  TrendingUp
} from "lucide-react";
import { StatusIndicator } from "@/components/status-indicator";

export default function Cluster() {
  const [showFailoverDialog, setShowFailoverDialog] = useState(false);

  const clusterHealth = {
    status: "healthy",
    leader: "chef-server-01.prod.local",
    followers: 3,
    activeFollowers: 3,
    replicationLag: "< 5ms",
    lastFailover: "Never",
    uptimePercent: 99.9
  };

  const nodes = [
    {
      id: "node-001",
      hostname: "chef-server-01.prod.local",
      role: "leader",
      status: "healthy",
      uptime: "45 days",
      cpu: "23%",
      memory: "67%",
      disk: "45%",
      connections: 234,
      lastHeartbeat: "< 1s"
    },
    {
      id: "node-002", 
      hostname: "chef-server-02.prod.local",
      role: "follower",
      status: "healthy", 
      uptime: "45 days",
      cpu: "19%",
      memory: "52%",
      disk: "43%",
      connections: 187,
      lastHeartbeat: "< 1s"
    },
    {
      id: "node-003",
      hostname: "chef-server-03.prod.local", 
      role: "follower",
      status: "healthy",
      uptime: "32 days",
      cpu: "21%",
      memory: "58%", 
      disk: "41%",
      connections: 156,
      lastHeartbeat: "< 1s"
    },
    {
      id: "node-004",
      hostname: "chef-server-04.prod.local",
      role: "follower", 
      status: "warning",
      uptime: "12 days",
      cpu: "78%",
      memory: "89%",
      disk: "67%",
      connections: 89,
      lastHeartbeat: "3s"
    }
  ];

  const metrics = [
    { label: "Total Requests/sec", value: "1,247", trend: "up", icon: Activity },
    { label: "Average Response Time", value: "12ms", trend: "stable", icon: Clock },
    { label: "Active Connections", value: "666", trend: "up", icon: Network },
    { label: "Data Replicated/sec", value: "2.3MB", trend: "stable", icon: Database }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "healthy": return "success";
      case "warning": return "warning";
      case "critical": return "danger";
      default: return "info";
    }
  };

  const getRoleColor = (role: string) => {
    return role === "leader" ? "default" : "secondary";
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return TrendingUp;
      case "down": return TrendingUp;
      default: return Activity;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">High Availability Cluster</h1>
          <p className="text-muted-foreground">Monitor and manage Chef Server cluster</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2" onClick={() => setShowFailoverDialog(true)}>
            <Zap className="w-4 h-4" />
            Manual Failover
          </Button>
          <Button variant="default" className="gap-2">
            <Shield className="w-4 h-4" />
            Cluster Settings
          </Button>
        </div>
      </div>

      {/* Cluster Status Overview */}
      <Card className="bg-gradient-to-r from-success/5 to-success/10 border-success/20">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-success" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">Cluster Healthy</h2>
                <p className="text-muted-foreground">All nodes operational - Leader: {clusterHealth.leader}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-success">{clusterHealth.uptimePercent}%</div>
              <div className="text-sm text-muted-foreground">Uptime (30 days)</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-card rounded-lg border border-border">
              <div className="text-xl font-bold text-foreground">{clusterHealth.activeFollowers}/{clusterHealth.followers}</div>
              <div className="text-sm text-muted-foreground">Active Followers</div>
            </div>
            <div className="text-center p-4 bg-card rounded-lg border border-border">
              <div className="text-xl font-bold text-success">{clusterHealth.replicationLag}</div>
              <div className="text-sm text-muted-foreground">Replication Lag</div>
            </div>
            <div className="text-center p-4 bg-card rounded-lg border border-border">
              <div className="text-xl font-bold text-foreground">4</div>
              <div className="text-sm text-muted-foreground">Total Nodes</div>
            </div>
            <div className="text-center p-4 bg-card rounded-lg border border-border">
              <div className="text-xl font-bold text-muted-foreground">{clusterHealth.lastFailover}</div>
              <div className="text-sm text-muted-foreground">Last Failover</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          const TrendIcon = getTrendIcon(metric.trend);
          return (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <Icon className="w-5 h-5 text-muted-foreground" />
                  <TrendIcon className={`w-4 h-4 ${metric.trend === 'up' ? 'text-success' : 'text-muted-foreground'}`} />
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-bold">{metric.value}</div>
                  <div className="text-sm text-muted-foreground">{metric.label}</div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Cluster Visualization */}
      <Card>
        <CardHeader>
          <CardTitle>Cluster Topology</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80 bg-muted/20 rounded-md border border-border/50 relative overflow-hidden">
            <div className="absolute inset-4">
              {/* Leader Node */}
              <div className="absolute top-1/2 left-1/4 transform -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  <div className="w-20 h-20 rounded-lg bg-primary/10 border-2 border-primary flex items-center justify-center">
                    <Server className="w-8 h-8 text-primary" />
                  </div>
                  <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-center">
                    <div className="text-sm font-medium">chef-server-01</div>
                    <Badge variant="default" className="text-xs">Leader</Badge>
                  </div>
                </div>
              </div>

              {/* Follower Nodes */}
              {[
                { top: "20%", right: "20%" },
                { bottom: "20%", right: "20%" },  
                { bottom: "20%", right: "40%" }
              ].map((position, index) => (
                <div key={index} className="absolute" style={position}>
                  <div className="relative">
                    <div className={`w-16 h-16 rounded-lg ${index === 2 ? 'bg-warning/10 border-2 border-warning' : 'bg-success/10 border-2 border-success'} flex items-center justify-center`}>
                      <Server className={`w-6 h-6 ${index === 2 ? 'text-warning' : 'text-success'}`} />
                    </div>
                    <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-center">
                      <div className="text-xs font-medium">chef-server-0{index + 2}</div>
                      <Badge variant="secondary" className="text-xs">Follower</Badge>
                    </div>
                  </div>
                </div>
              ))}

              {/* Connection Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="7" 
                          refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="hsl(var(--primary))" />
                  </marker>
                </defs>
                {/* Leader to Followers */}
                <line x1="25%" y1="50%" x2="65%" y2="25%" 
                      stroke="hsl(var(--primary))" strokeWidth="2" 
                      markerEnd="url(#arrowhead)" strokeDasharray="5,5" />
                <line x1="25%" y1="50%" x2="65%" y2="75%" 
                      stroke="hsl(var(--primary))" strokeWidth="2" 
                      markerEnd="url(#arrowhead)" strokeDasharray="5,5" />
                <line x1="25%" y1="50%" x2="75%" y2="75%" 
                      stroke="hsl(var(--warning))" strokeWidth="2" 
                      markerEnd="url(#arrowhead)" strokeDasharray="5,5" />
              </svg>

              {/* Legend */}
              <div className="absolute top-4 right-4 bg-card border border-border rounded-lg p-3 space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-0.5 bg-primary"></div>
                  <span>Healthy Connection</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-0.5 bg-warning"></div>
                  <span>High Latency</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Node Details Table */}
      <Card>
        <CardHeader>
          <CardTitle>Cluster Nodes</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Node</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Resources</TableHead>
                <TableHead>Connections</TableHead>
                <TableHead>Uptime</TableHead>
                <TableHead>Heartbeat</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {nodes.map((node) => (
                <TableRow key={node.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Server className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <div className="font-medium text-sm">{node.hostname}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getRoleColor(node.role) as any}>
                      {node.role}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <StatusIndicator status={getStatusColor(node.status) as any} />
                      <span className="capitalize text-sm">{node.status}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm space-y-1">
                      <div>CPU: {node.cpu}</div>
                      <div>Mem: {node.memory}</div>
                      <div>Disk: {node.disk}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-mono text-sm">{node.connections}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">{node.uptime}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-muted-foreground">{node.lastHeartbeat}</span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Event Log */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Cluster Events</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
              <StatusIndicator status="success" className="mt-1" />
              <div className="flex-1">
                <p className="text-sm font-medium">Follower node chef-server-04 rejoined cluster</p>
                <p className="text-xs text-muted-foreground">Node recovered from high memory usage - 12 minutes ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
              <StatusIndicator status="warning" className="mt-1" />
              <div className="flex-1">
                <p className="text-sm font-medium">High memory usage detected on chef-server-04</p>
                <p className="text-xs text-muted-foreground">Memory usage exceeded 85% threshold - 45 minutes ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
              <StatusIndicator status="info" className="mt-1" />
              <div className="flex-1">
                <p className="text-sm font-medium">Cluster health check completed successfully</p>
                <p className="text-xs text-muted-foreground">All nodes responding normally - 2 hours ago</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Failover Dialog */}
      <Dialog open={showFailoverDialog} onOpenChange={setShowFailoverDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-warning" />
              Manual Failover
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
              <p className="text-sm">
                <strong>Warning:</strong> Manual failover will promote a follower node to leader and may cause temporary service interruption.
              </p>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Current Leader</label>
              <div className="p-3 bg-muted rounded-lg">
                <span className="font-mono text-sm">{clusterHealth.leader}</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Promote to Leader</label>
              <div className="space-y-2">
                {nodes.filter(n => n.role === 'follower' && n.status === 'healthy').map(node => (
                  <div key={node.id} className="flex items-center space-x-2">
                    <input type="radio" name="newLeader" value={node.id} />
                    <label className="text-sm">{node.hostname}</label>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="destructive" className="flex-1">
                Initiate Failover
              </Button>
              <Button variant="outline" className="flex-1" onClick={() => setShowFailoverDialog(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}