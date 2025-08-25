import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { 
  GitBranch, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  User,
  Calendar,
  MessageCircle
} from "lucide-react";
import { StatusIndicator } from "@/components/status-indicator";

export default function Workflows() {
  const [selectedWorkflow, setSelectedWorkflow] = useState<string | null>(null);
  const [showApprovalDialog, setShowApprovalDialog] = useState(false);

  const workflows = [
    {
      id: "wf-001",
      title: "Update nginx policy v2.1.3",
      author: "Sarah Chen",
      stage: "submitted",
      priority: "high",
      submittedAt: "2 hours ago",
      description: "Update nginx configuration to include new security headers and SSL improvements"
    },
    {
      id: "wf-002", 
      title: "Deploy security patches to production",
      author: "Mike Johnson",
      stage: "in-review",
      priority: "critical",
      submittedAt: "4 hours ago",
      description: "Critical security patches for OpenSSL vulnerabilities"
    },
    {
      id: "wf-003",
      title: "Add new compliance baseline for PCI-DSS",
      author: "Alex Kumar", 
      stage: "approved",
      priority: "medium",
      submittedAt: "1 day ago",
      description: "Implement PCI-DSS compliance requirements across all payment processing nodes"
    },
    {
      id: "wf-004",
      title: "Database migration scripts",
      author: "Lisa Wong",
      stage: "deployed",
      priority: "high",
      submittedAt: "3 days ago", 
      description: "Migration scripts for PostgreSQL 13 to 14 upgrade"
    },
    {
      id: "wf-005",
      title: "Remove deprecated cookbook",
      author: "David Park",
      stage: "rejected",
      priority: "low",
      submittedAt: "5 days ago",
      description: "Clean up legacy apache2 cookbook that's no longer used"
    }
  ];

  const getStageColor = (stage: string) => {
    switch (stage) {
      case "submitted": return "info";
      case "in-review": return "warning"; 
      case "approved": return "success";
      case "deployed": return "success";
      case "rejected": return "danger";
      default: return "info";
    }
  };

  const getStageIcon = (stage: string) => {
    switch (stage) {
      case "submitted": return Clock;
      case "in-review": return AlertCircle;
      case "approved": return CheckCircle;
      case "deployed": return CheckCircle;
      case "rejected": return XCircle;
      default: return Clock;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical": return "destructive";
      case "high": return "default";
      case "medium": return "secondary";
      case "low": return "outline";
      default: return "outline";
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Workflow Automation</h1>
          <p className="text-muted-foreground">Review and approve infrastructure changes</p>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 h-[700px]">
        {/* Submitted */}
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-info" />
            <h3 className="font-semibold">Submitted</h3>
            <Badge variant="secondary" className="ml-auto">
              {workflows.filter(w => w.stage === 'submitted').length}
            </Badge>
          </div>
          <div className="space-y-3 overflow-y-auto h-full pb-4">
            {workflows.filter(w => w.stage === 'submitted').map((workflow) => (
              <Card 
                key={workflow.id} 
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => setSelectedWorkflow(workflow.id)}
              >
                <CardContent className="p-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between">
                      <h4 className="font-medium text-sm leading-tight">{workflow.title}</h4>
                      <Badge variant={getPriorityColor(workflow.priority) as any} className="text-xs">
                        {workflow.priority}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <User className="w-3 h-3" />
                      {workflow.author}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {workflow.submittedAt}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* In Review */}
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-5 h-5 text-warning" />
            <h3 className="font-semibold">In Review</h3>
            <Badge variant="secondary" className="ml-auto">
              {workflows.filter(w => w.stage === 'in-review').length}
            </Badge>
          </div>
          <div className="space-y-3 overflow-y-auto h-full pb-4">
            {workflows.filter(w => w.stage === 'in-review').map((workflow) => (
              <Card 
                key={workflow.id} 
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => {
                  setSelectedWorkflow(workflow.id);
                  setShowApprovalDialog(true);
                }}
              >
                <CardContent className="p-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between">
                      <h4 className="font-medium text-sm leading-tight">{workflow.title}</h4>
                      <Badge variant={getPriorityColor(workflow.priority) as any} className="text-xs">
                        {workflow.priority}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <User className="w-3 h-3" />
                      {workflow.author}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {workflow.submittedAt}
                    </div>
                    <Button size="sm" variant="outline" className="w-full text-xs h-7">
                      Review Changes
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Approved */}
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle className="w-5 h-5 text-success" />
            <h3 className="font-semibold">Approved</h3>
            <Badge variant="secondary" className="ml-auto">
              {workflows.filter(w => w.stage === 'approved').length}
            </Badge>
          </div>
          <div className="space-y-3 overflow-y-auto h-full pb-4">
            {workflows.filter(w => w.stage === 'approved').map((workflow) => (
              <Card key={workflow.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between">
                      <h4 className="font-medium text-sm leading-tight">{workflow.title}</h4>
                      <Badge variant={getPriorityColor(workflow.priority) as any} className="text-xs">
                        {workflow.priority}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <User className="w-3 h-3" />
                      {workflow.author}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {workflow.submittedAt}
                    </div>
                    <Button size="sm" variant="default" className="w-full text-xs h-7">
                      Deploy Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Deployed */}
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle className="w-5 h-5 text-success" />
            <h3 className="font-semibold">Deployed</h3>
            <Badge variant="secondary" className="ml-auto">
              {workflows.filter(w => w.stage === 'deployed').length}
            </Badge>
          </div>
          <div className="space-y-3 overflow-y-auto h-full pb-4">
            {workflows.filter(w => w.stage === 'deployed').map((workflow) => (
              <Card key={workflow.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between">
                      <h4 className="font-medium text-sm leading-tight">{workflow.title}</h4>
                      <Badge variant="outline" className="text-xs bg-success/10 text-success border-success/20">
                        deployed
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <User className="w-3 h-3" />
                      {workflow.author}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {workflow.submittedAt}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Rejected */}
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center gap-2 mb-4">
            <XCircle className="w-5 h-5 text-destructive" />
            <h3 className="font-semibold">Rejected</h3>
            <Badge variant="secondary" className="ml-auto">
              {workflows.filter(w => w.stage === 'rejected').length}
            </Badge>
          </div>
          <div className="space-y-3 overflow-y-auto h-full pb-4">
            {workflows.filter(w => w.stage === 'rejected').map((workflow) => (
              <Card key={workflow.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between">
                      <h4 className="font-medium text-sm leading-tight">{workflow.title}</h4>
                      <Badge variant="destructive" className="text-xs">
                        rejected
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <User className="w-3 h-3" />
                      {workflow.author}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {workflow.submittedAt}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Approval Dialog */}
      <Dialog open={showApprovalDialog} onOpenChange={setShowApprovalDialog}>
        <DialogContent className="max-w-4xl h-[80vh]">
          <DialogHeader>
            <DialogTitle>Review Changes</DialogTitle>
          </DialogHeader>
          {selectedWorkflow && (
            <div className="grid grid-cols-2 gap-6 h-full">
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {workflows.find(w => w.id === selectedWorkflow)?.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      {workflows.find(w => w.id === selectedWorkflow)?.description}
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Author:</span>
                        <span>{workflows.find(w => w.id === selectedWorkflow)?.author}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Priority:</span>
                        <Badge variant={getPriorityColor(workflows.find(w => w.id === selectedWorkflow)?.priority || 'low') as any}>
                          {workflows.find(w => w.id === selectedWorkflow)?.priority}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Submitted:</span>
                        <span>{workflows.find(w => w.id === selectedWorkflow)?.submittedAt}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Code Changes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-muted rounded-md p-4 font-mono text-sm">
                      <div className="text-success">+ ssl_protocols TLSv1.2 TLSv1.3;</div>
                      <div className="text-success">+ add_header X-Frame-Options "SAMEORIGIN";</div>
                      <div className="text-success">+ add_header X-Content-Type-Options "nosniff";</div>
                      <div className="text-destructive">- ssl_protocols TLSv1 TLSv1.1 TLSv1.2;</div>
                    </div>
                  </CardContent>
                </Card>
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
                        <span className="font-semibold">45</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Risk Level:</span>
                        <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20">Medium</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Rollback Available:</span>
                        <StatusIndicator status="success" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Comments</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="border-l-2 border-border pl-3">
                        <div className="flex items-center gap-2 text-sm">
                          <User className="w-4 h-4" />
                          <span className="font-medium">Security Team</span>
                          <span className="text-muted-foreground">2 hours ago</span>
                        </div>
                        <p className="text-sm mt-1">Security changes look good. Please verify SSL configuration in staging first.</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Textarea placeholder="Add your review comments..." className="text-sm" />
                      <div className="flex gap-2">
                        <Button variant="default" size="sm">Approve</Button>
                        <Button variant="destructive" size="sm">Reject</Button>
                        <Button variant="outline" size="sm">Request Changes</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}