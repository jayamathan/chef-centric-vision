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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { 
  Search, 
  Filter, 
  MoreHorizontal, 
  Plus, 
  FileText,
  Code,
  GitBranch,
  Users,
  Calendar
} from "lucide-react";
import { StatusIndicator } from "@/components/status-indicator";

export default function Policies() {
  const [selectedPolicy, setSelectedPolicy] = useState<string | null>(null);
  const [showEditor, setShowEditor] = useState(false);

  const policies = [
    {
      id: "policy-001",
      name: "nginx-web-server",
      type: "cookbook",
      version: "v2.1.3",
      assignedNodes: 45,
      environments: ["production", "staging"],
      lastUpdated: "2 days ago",
      status: "active",
      author: "Sarah Chen"
    },
    {
      id: "policy-002",
      name: "security-baseline",
      type: "policy",
      version: "v1.8.2", 
      assignedNodes: 120,
      environments: ["production", "staging", "development"],
      lastUpdated: "1 week ago",
      status: "pending-approval",
      author: "Mike Johnson"
    },
    {
      id: "policy-003",
      name: "postgresql-database",
      type: "cookbook",
      version: "v3.0.1",
      assignedNodes: 8,
      environments: ["production"],
      lastUpdated: "3 days ago", 
      status: "active",
      author: "Alex Kumar"
    },
    {
      id: "policy-004",
      name: "compliance-audit",
      type: "policy",
      version: "v2.2.0",
      assignedNodes: 200,
      environments: ["production", "staging"],
      lastUpdated: "5 days ago",
      status: "deprecated",
      author: "Lisa Wong"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "success";
      case "pending-approval": return "warning";
      case "deprecated": return "danger";
      default: return "info";
    }
  };

  const getTypeIcon = (type: string) => {
    return type === "cookbook" ? Code : FileText;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Policy Management</h1>
          <p className="text-muted-foreground">Manage cookbooks, policies, and configurations</p>
        </div>
        <Button variant="default" className="gap-2" onClick={() => setShowEditor(true)}>
          <Plus className="w-4 h-4" />
          Create Policy
        </Button>
      </div>

      {/* Filters and Search */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input placeholder="Search policies..." className="pl-10" />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="w-4 h-4" />
          Filters
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Policies Table */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>All Policies ({policies.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Policy</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Version</TableHead>
                    <TableHead>Nodes</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {policies.map((policy) => {
                    const Icon = getTypeIcon(policy.type);
                    return (
                      <TableRow 
                        key={policy.id}
                        className={`cursor-pointer hover:bg-muted/50 ${selectedPolicy === policy.id ? 'bg-muted/70' : ''}`}
                        onClick={() => setSelectedPolicy(policy.id)}
                      >
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Icon className="w-4 h-4 text-muted-foreground" />
                            <div>
                              <div className="font-medium">{policy.name}</div>
                              <div className="text-sm text-muted-foreground">by {policy.author}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="capitalize">{policy.type}</Badge>
                        </TableCell>
                        <TableCell>
                          <span className="font-mono text-sm">{policy.version}</span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Users className="w-3 h-3 text-muted-foreground" />
                            <span>{policy.assignedNodes}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <StatusIndicator status={getStatusColor(policy.status) as any} />
                            <span className="capitalize text-sm">{policy.status.replace('-', ' ')}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => setShowEditor(true)}>Edit</DropdownMenuItem>
                              <DropdownMenuItem>Approve</DropdownMenuItem>
                              <DropdownMenuItem>Rollback</DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* Policy Details */}
        <div className="space-y-4">
          {selectedPolicy ? (
            (() => {
              const policy = policies.find(p => p.id === selectedPolicy)!;
              const Icon = getTypeIcon(policy.type);
              return (
                <>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Icon className="w-5 h-5" />
                        {policy.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Type:</span>
                          <Badge variant="outline" className="capitalize">{policy.type}</Badge>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Version:</span>
                          <span className="font-mono">{policy.version}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Author:</span>
                          <span className="font-medium">{policy.author}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Status:</span>
                          <div className="flex items-center gap-2">
                            <StatusIndicator status={getStatusColor(policy.status) as any} />
                            <span className="capitalize">{policy.status.replace('-', ' ')}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Deployment</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-muted-foreground">Assigned Nodes</span>
                          <span className="font-semibold">{policy.assignedNodes}</span>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Across {policy.environments.length} environments
                        </div>
                      </div>
                      
                      <div>
                        <span className="text-sm text-muted-foreground block mb-2">Environments:</span>
                        <div className="flex flex-wrap gap-1">
                          {policy.environments.map((env, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {env}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Dependencies</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center justify-between">
                          <span>base-configuration</span>
                          <Badge variant="outline" className="text-xs">v1.0.0</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>security-baseline</span>
                          <Badge variant="outline" className="text-xs">v1.8.2</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>monitoring-agent</span>
                          <Badge variant="outline" className="text-xs">v2.1.1</Badge>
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
                  <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Select a policy to view details</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Policy Editor Dialog */}
      <Dialog open={showEditor} onOpenChange={setShowEditor}>
        <DialogContent className="max-w-4xl h-[80vh]">
          <DialogHeader>
            <DialogTitle>Policy Editor</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-6 h-full">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Policy Name</label>
                <Input placeholder="my-awesome-policy" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Description</label>
                <Input placeholder="Brief description of the policy" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Code Editor</label>
                <Textarea 
                  className="h-64 font-mono text-sm" 
                  placeholder={`# Example Chef Recipe
package 'nginx' do
  action :install
end

service 'nginx' do
  action [:enable, :start]
end`}
                />
              </div>
              <div className="flex gap-2">
                <Button variant="default">Save Draft</Button>
                <Button variant="outline">Submit for Approval</Button>
              </div>
            </div>
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Impact Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Affected Nodes:</span>
                      <span className="font-semibold">0</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Dependencies:</span>
                      <span className="font-semibold">3</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Risk Level:</span>
                      <Badge variant="outline" className="bg-success/10 text-success border-success/20">Low</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Syntax Validation</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm">
                    <StatusIndicator status="success" />
                    <span className="text-success">No syntax errors detected</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}