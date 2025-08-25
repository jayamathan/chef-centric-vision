import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Search, 
  Filter, 
  MoreHorizontal, 
  Plus, 
  Activity,
  Server,
  Clock,
  AlertTriangle
} from "lucide-react";
import { StatusIndicator } from "@/components/status-indicator";

export default function Nodes() {
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  const nodes = [
    {
      id: "node-001",
      name: "web-server-01",
      environment: "production",
      status: "healthy",
      lastCheckIn: "2 minutes ago",
      compliance: "compliant",
      ipAddress: "192.168.1.10",
      platform: "Ubuntu 20.04",
      cookbooks: ["nginx", "security-baseline", "monitoring"]
    },
    {
      id: "node-002", 
      name: "db-primary",
      environment: "production",
      status: "warning",
      lastCheckIn: "15 minutes ago",
      compliance: "minor-issues",
      ipAddress: "192.168.1.20",
      platform: "CentOS 8",
      cookbooks: ["postgresql", "backup", "security-baseline"]
    },
    {
      id: "node-003",
      name: "api-gateway",
      environment: "staging",
      status: "healthy",
      lastCheckIn: "1 minute ago", 
      compliance: "compliant",
      ipAddress: "192.168.2.15",
      platform: "Ubuntu 22.04",
      cookbooks: ["nodejs", "nginx", "ssl-config"]
    },
    {
      id: "node-004",
      name: "cache-redis-01",
      environment: "production",
      status: "critical",
      lastCheckIn: "45 minutes ago",
      compliance: "non-compliant", 
      ipAddress: "192.168.1.30",
      platform: "Alpine Linux",
      cookbooks: ["redis", "monitoring"]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "healthy": return "success";
      case "warning": return "warning";
      case "critical": return "danger";
      default: return "info";
    }
  };

  const getComplianceColor = (compliance: string) => {
    switch (compliance) {
      case "compliant": return "success";
      case "minor-issues": return "warning";
      case "non-compliant": return "danger";
      default: return "info";
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Node Inventory</h1>
          <p className="text-muted-foreground">Manage and monitor your infrastructure nodes</p>
        </div>
        <Button variant="default" className="gap-2">
          <Plus className="w-4 h-4" />
          Add Node
        </Button>
      </div>

      {/* Filters and Search */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input placeholder="Search nodes..." className="pl-10" />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="w-4 h-4" />
          Filters
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Nodes Table */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>All Nodes ({nodes.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Node</TableHead>
                    <TableHead>Environment</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last Check-in</TableHead>
                    <TableHead>Compliance</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {nodes.map((node) => (
                    <TableRow 
                      key={node.id}
                      className={`cursor-pointer hover:bg-muted/50 ${selectedNode === node.id ? 'bg-muted/70' : ''}`}
                      onClick={() => setSelectedNode(node.id)}
                    >
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Server className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <div className="font-medium">{node.name}</div>
                            <div className="text-sm text-muted-foreground">{node.ipAddress}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{node.environment}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <StatusIndicator status={getStatusColor(node.status) as any} />
                          <span className="capitalize">{node.status}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          {node.lastCheckIn}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant="outline" 
                          className={
                            node.compliance === 'compliant' ? 'border-success text-success' :
                            node.compliance === 'minor-issues' ? 'border-warning text-warning' :
                            'border-destructive text-destructive'
                          }
                        >
                          {node.compliance}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>Manage</DropdownMenuItem>
                            <DropdownMenuItem>Edit</DropdownMenuItem>
                            <DropdownMenuItem>Remediate</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* Node Details */}
        <div className="space-y-4">
          {selectedNode ? (
            (() => {
              const node = nodes.find(n => n.id === selectedNode)!;
              return (
                <>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Server className="w-5 h-5" />
                        {node.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Platform:</span>
                          <span className="font-medium">{node.platform}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Environment:</span>
                          <Badge variant="outline">{node.environment}</Badge>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">IP Address:</span>
                          <span className="font-medium">{node.ipAddress}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Status:</span>
                          <div className="flex items-center gap-2">
                            <StatusIndicator status={getStatusColor(node.status) as any} />
                            <span className="capitalize">{node.status}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Assigned Cookbooks</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {node.cookbooks.map((cookbook, index) => (
                          <div key={index} className="flex items-center justify-between p-2 rounded border">
                            <span className="text-sm font-medium">{cookbook}</span>
                            <Badge variant="outline" className="text-xs">v2.1.0</Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3 text-sm">
                        <div className="flex items-start gap-2">
                          <StatusIndicator status="success" size="sm" className="mt-1" />
                          <div>
                            <p>Chef client run completed</p>
                            <p className="text-muted-foreground text-xs">2 minutes ago</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <StatusIndicator status="info" size="sm" className="mt-1" />
                          <div>
                            <p>Cookbook updated: nginx v1.2.3</p>
                            <p className="text-muted-foreground text-xs">1 hour ago</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <StatusIndicator status="warning" size="sm" className="mt-1" />
                          <div>
                            <p>Compliance scan detected minor issue</p>
                            <p className="text-muted-foreground text-xs">3 hours ago</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </>
              );
            })()
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center py-12">
                <div className="text-center">
                  <Server className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Select a node to view details</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}