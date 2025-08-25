import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Download,
  Search,
  Filter,
  TrendingUp,
  Calendar
} from "lucide-react";
import { StatusIndicator } from "@/components/status-indicator";
import { Input } from "@/components/ui/input";

export default function Compliance() {
  const [selectedControl, setSelectedControl] = useState<string | null>(null);

  const complianceStats = {
    overallScore: 92,
    totalControls: 200,
    passedControls: 184,
    failedControls: 16,
    warnings: 8,
    lastScan: "2 hours ago"
  };

  const frameworks = [
    { name: "SOC 2", score: 94, controls: 45, status: "compliant" },
    { name: "PCI-DSS", score: 88, controls: 32, status: "minor-issues" },
    { name: "HIPAA", score: 96, controls: 28, status: "compliant" },
    { name: "CIS Benchmarks", score: 90, controls: 95, status: "compliant" }
  ];

  const failedControls = [
    {
      id: "ctrl-001",
      title: "SSH Key Rotation",
      framework: "SOC 2", 
      severity: "high",
      affectedNodes: 12,
      description: "SSH keys older than 90 days detected",
      lastChecked: "1 hour ago"
    },
    {
      id: "ctrl-002",
      title: "Firewall Configuration",
      framework: "PCI-DSS",
      severity: "critical", 
      affectedNodes: 3,
      description: "Unnecessary ports open on payment processing servers",
      lastChecked: "30 minutes ago"
    },
    {
      id: "ctrl-003",
      title: "Log Retention Policy",
      framework: "HIPAA",
      severity: "medium",
      affectedNodes: 8,
      description: "Log files not retained for required 6 year period",
      lastChecked: "2 hours ago"
    },
    {
      id: "ctrl-004",
      title: "Password Complexity",
      framework: "CIS Benchmarks", 
      severity: "low",
      affectedNodes: 5,
      description: "Some user accounts not meeting password complexity requirements",
      lastChecked: "45 minutes ago"
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical": return "destructive";
      case "high": return "default";
      case "medium": return "warning";
      case "low": return "secondary";
      default: return "outline";
    }
  };

  const getFrameworkStatus = (status: string) => {
    switch (status) {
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
          <h1 className="text-3xl font-bold text-foreground">Compliance Dashboard</h1>
          <p className="text-muted-foreground">Monitor compliance across security frameworks</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export Report
          </Button>
          <Button variant="default" className="gap-2">
            <Shield className="w-4 h-4" />
            Run Scan
          </Button>
        </div>
      </div>

      {/* Overall Score Card */}
      <Card className="bg-gradient-to-r from-success/5 to-success/10 border-success/20">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Overall Compliance Score</h2>
              <p className="text-muted-foreground">Last updated: {complianceStats.lastScan}</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold text-success">{complianceStats.overallScore}%</div>
              <div className="flex items-center gap-1 text-sm text-success">
                <TrendingUp className="w-4 h-4" />
                +2% from last month
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-card rounded-lg border border-border">
              <div className="text-2xl font-bold text-success">{complianceStats.passedControls}</div>
              <div className="text-sm text-muted-foreground">Passed Controls</div>
            </div>
            <div className="text-center p-4 bg-card rounded-lg border border-border">
              <div className="text-2xl font-bold text-destructive">{complianceStats.failedControls}</div>
              <div className="text-sm text-muted-foreground">Failed Controls</div>
            </div>
            <div className="text-center p-4 bg-card rounded-lg border border-border">
              <div className="text-2xl font-bold text-warning">{complianceStats.warnings}</div>
              <div className="text-sm text-muted-foreground">Warnings</div>
            </div>
            <div className="text-center p-4 bg-card rounded-lg border border-border">
              <div className="text-2xl font-bold text-foreground">{complianceStats.totalControls}</div>
              <div className="text-sm text-muted-foreground">Total Controls</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Framework Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Compliance Frameworks</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {frameworks.map((framework, index) => (
              <div key={index} className="p-4 border border-border rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{framework.name}</h3>
                  <StatusIndicator status={getFrameworkStatus(framework.status)} />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Score</span>
                    <span className="font-semibold">{framework.score}%</span>
                  </div>
                  <Progress value={framework.score} className="h-2" />
                  <div className="text-xs text-muted-foreground">
                    {framework.controls} controls evaluated
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Failed Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <XCircle className="w-5 h-5 text-destructive" />
                  Failed Controls ({failedControls.length})
                </CardTitle>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input placeholder="Search..." className="pl-10 h-9" />
                  </div>
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Control</TableHead>
                    <TableHead>Framework</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Nodes</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {failedControls.map((control) => (
                    <TableRow 
                      key={control.id}
                      className={`cursor-pointer hover:bg-muted/50 ${selectedControl === control.id ? 'bg-muted/70' : ''}`}
                      onClick={() => setSelectedControl(control.id)}
                    >
                      <TableCell>
                        <div>
                          <div className="font-medium text-sm">{control.title}</div>
                          <div className="text-xs text-muted-foreground">{control.description}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{control.framework}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getSeverityColor(control.severity) as any}>
                          {control.severity}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <span className="font-semibold">{control.affectedNodes}</span>
                      </TableCell>
                      <TableCell>
                        <Button size="sm" variant="outline">
                          Remediate
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* Control Details */}
        <div className="space-y-4">
          {selectedControl ? (
            (() => {
              const control = failedControls.find(c => c.id === selectedControl)!;
              return (
                <>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <XCircle className="w-5 h-5 text-destructive" />
                        {control.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Framework:</span>
                          <Badge variant="outline">{control.framework}</Badge>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Severity:</span>
                          <Badge variant={getSeverityColor(control.severity) as any}>
                            {control.severity}
                          </Badge>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Affected Nodes:</span>
                          <span className="font-semibold">{control.affectedNodes}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Last Checked:</span>
                          <span>{control.lastChecked}</span>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-medium mb-2">Description</h4>
                        <p className="text-sm text-muted-foreground">{control.description}</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Remediation Steps</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3 text-sm">
                        <div className="flex items-start gap-2">
                          <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-semibold mt-0.5">
                            1
                          </div>
                          <p>Identify all affected nodes and current SSH key age</p>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-semibold mt-0.5">
                            2
                          </div>
                          <p>Generate new SSH key pairs for each affected system</p>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-semibold mt-0.5">
                            3
                          </div>
                          <p>Deploy keys using automation workflow</p>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-semibold mt-0.5">
                            4
                          </div>
                          <p>Verify connectivity and remove old keys</p>
                        </div>
                      </div>
                      
                      <div className="mt-4 space-y-2">
                        <Button variant="default" size="sm" className="w-full">
                          Auto-Remediate
                        </Button>
                        <Button variant="outline" size="sm" className="w-full">
                          Create Manual Task
                        </Button>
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
                  <Shield className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Select a control to view details</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Historical Trend */}
      <Card>
        <CardHeader>
          <CardTitle>Compliance Trend (Last 6 Months)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-40 bg-muted/20 rounded-md border border-border/50 flex items-end justify-center p-4">
            <div className="flex items-end gap-2 h-full w-full max-w-md">
              {[85, 87, 89, 90, 91, 92].map((value, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div 
                    className="w-full bg-success rounded-t-sm min-h-2"
                    style={{ height: `${value}%` }}
                  />
                  <span className="text-xs text-muted-foreground mt-1">{value}%</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}