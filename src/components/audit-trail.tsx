import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Search, 
  Download, 
  Filter, 
  Calendar,
  User,
  Server,
  FileText,
  Shield,
  Workflow,
  Settings,
  Eye,
  Edit,
  Trash2,
  Play,
  Pause
} from "lucide-react";

interface AuditEvent {
  id: string;
  timestamp: string;
  user: string;
  userInitials: string;
  action: string;
  resource: string;
  resourceType: 'node' | 'policy' | 'compliance' | 'workflow' | 'settings' | 'user';
  details: string;
  environment?: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  outcome: 'success' | 'failure' | 'warning';
  ipAddress?: string;
}

const mockAuditEvents: AuditEvent[] = [
  {
    id: '1',
    timestamp: '2024-01-15T10:30:00Z',
    user: 'Alex Johnson',
    userInitials: 'AJ',
    action: 'Update Policy',
    resource: 'Apache Security Policy v2.1',
    resourceType: 'policy',
    details: 'Updated SSL configuration settings and added new security headers',
    environment: 'production',
    severity: 'medium',
    outcome: 'success',
    ipAddress: '192.168.1.100'
  },
  {
    id: '2',
    timestamp: '2024-01-15T09:45:00Z',
    user: 'Sarah Chen',
    userInitials: 'SC',
    action: 'Deploy Workflow',
    resource: 'Security Patch Deployment',
    resourceType: 'workflow',
    details: 'Initiated automated security patch deployment to 150 production nodes',
    environment: 'production',
    severity: 'high',
    outcome: 'success',
    ipAddress: '192.168.1.101'
  },
  {
    id: '3',
    timestamp: '2024-01-15T09:15:00Z',
    user: 'Mike Rodriguez',
    userInitials: 'MR',
    action: 'Compliance Scan',
    resource: 'CIS Benchmark v1.2',
    resourceType: 'compliance',
    details: 'Manual compliance scan triggered for database servers',
    environment: 'production',
    severity: 'medium',
    outcome: 'warning',
    ipAddress: '192.168.1.102'
  },
  {
    id: '4',
    timestamp: '2024-01-15T08:30:00Z',
    user: 'Emma Wilson',
    userInitials: 'EW',
    action: 'Node Registration',
    resource: 'web-server-045',
    resourceType: 'node',
    details: 'New web server node registered and added to production environment',
    environment: 'production',
    severity: 'low',
    outcome: 'success',
    ipAddress: '192.168.1.103'
  },
  {
    id: '5',
    timestamp: '2024-01-15T08:00:00Z',
    user: 'System',
    userInitials: 'SY',
    action: 'Backup Created',
    resource: 'Daily Configuration Backup',
    resourceType: 'settings',
    details: 'Automated daily backup of all configuration files and policies',
    severity: 'low',
    outcome: 'success'
  },
];

export function AuditTrail() {
  const [events, setEvents] = useState(mockAuditEvents);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEnvironment, setSelectedEnvironment] = useState("all");
  const [selectedResourceType, setSelectedResourceType] = useState("all");
  const [selectedOutcome, setSelectedOutcome] = useState("all");

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'node': return <Server className="h-4 w-4" />;
      case 'policy': return <FileText className="h-4 w-4" />;
      case 'compliance': return <Shield className="h-4 w-4" />;
      case 'workflow': return <Workflow className="h-4 w-4" />;
      case 'settings': return <Settings className="h-4 w-4" />;
      case 'user': return <User className="h-4 w-4" />;
      default: return <Eye className="h-4 w-4" />;
    }
  };

  const getActionIcon = (action: string) => {
    if (action.toLowerCase().includes('update') || action.toLowerCase().includes('edit')) {
      return <Edit className="h-3 w-3" />;
    }
    if (action.toLowerCase().includes('delete')) {
      return <Trash2 className="h-3 w-3" />;
    }
    if (action.toLowerCase().includes('deploy') || action.toLowerCase().includes('start')) {
      return <Play className="h-3 w-3" />;
    }
    if (action.toLowerCase().includes('pause') || action.toLowerCase().includes('stop')) {
      return <Pause className="h-3 w-3" />;
    }
    return <Eye className="h-3 w-3" />;
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-destructive';
      case 'high': return 'bg-chart-2';
      case 'medium': return 'bg-chart-4';
      case 'low': return 'bg-chart-1';
      default: return 'bg-muted';
    }
  };

  const getOutcomeColor = (outcome: string) => {
    switch (outcome) {
      case 'success': return 'text-chart-1';
      case 'failure': return 'text-destructive';
      case 'warning': return 'text-chart-4';
      default: return 'text-muted-foreground';
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return {
      date: date.toLocaleDateString(),
      time: date.toLocaleTimeString()
    };
  };

  const exportAuditLog = () => {
    // Simulate export functionality
    const csvContent = events.map(event => 
      `${event.timestamp},${event.user},${event.action},${event.resource},${event.outcome}`
    ).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'audit-trail.csv';
    a.click();
  };

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.resource.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.action.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesEnvironment = selectedEnvironment === 'all' || event.environment === selectedEnvironment;
    const matchesResourceType = selectedResourceType === 'all' || event.resourceType === selectedResourceType;
    const matchesOutcome = selectedOutcome === 'all' || event.outcome === selectedOutcome;
    
    return matchesSearch && matchesEnvironment && matchesResourceType && matchesOutcome;
  });

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Audit Trail & Compliance Log
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4 mb-4">
            <div className="flex-1 min-w-64">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by user, action, or resource..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedEnvironment} onValueChange={setSelectedEnvironment}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Environment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Environments</SelectItem>
                <SelectItem value="production">Production</SelectItem>
                <SelectItem value="staging">Staging</SelectItem>
                <SelectItem value="development">Development</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedResourceType} onValueChange={setSelectedResourceType}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Resource Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="node">Nodes</SelectItem>
                <SelectItem value="policy">Policies</SelectItem>
                <SelectItem value="compliance">Compliance</SelectItem>
                <SelectItem value="workflow">Workflows</SelectItem>
                <SelectItem value="settings">Settings</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedOutcome} onValueChange={setSelectedOutcome}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Outcome" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Outcomes</SelectItem>
                <SelectItem value="success">Success</SelectItem>
                <SelectItem value="failure">Failure</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={exportAuditLog} className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Audit Events */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Recent Activity ({filteredEvents.length} events)</CardTitle>
            <Badge variant="secondary">Last 24 hours</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-96">
            <div className="space-y-4">
              {filteredEvents.map((event, index) => {
                const { date, time } = formatTimestamp(event.timestamp);
                return (
                  <div key={event.id}>
                    <div className="flex items-start gap-4 p-4 rounded-lg hover:bg-muted/50 transition-colors">
                      {/* Timeline dot */}
                      <div className="flex flex-col items-center gap-1 mt-1">
                        <div className={`w-3 h-3 rounded-full ${getSeverityColor(event.severity)}`} />
                        {index < filteredEvents.length - 1 && (
                          <div className="w-px h-16 bg-border" />
                        )}
                      </div>

                      {/* Event content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback className="text-xs">
                              {event.userInitials}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-medium text-sm">{event.user}</span>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            {getActionIcon(event.action)}
                            <span className="text-sm">{event.action}</span>
                          </div>
                          <Badge variant="outline" className={`text-xs ${getOutcomeColor(event.outcome)}`}>
                            {event.outcome}
                          </Badge>
                        </div>

                        <div className="flex items-center gap-2 mb-2">
                          {getResourceIcon(event.resourceType)}
                          <span className="font-medium text-sm">{event.resource}</span>
                          {event.environment && (
                            <Badge variant="secondary" className="text-xs">
                              {event.environment}
                            </Badge>
                          )}
                        </div>

                        <p className="text-sm text-muted-foreground mb-2">
                          {event.details}
                        </p>

                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {date} at {time}
                          </div>
                          {event.ipAddress && (
                            <span>IP: {event.ipAddress}</span>
                          )}
                        </div>
                      </div>
                    </div>
                    {index < filteredEvents.length - 1 && <Separator className="my-2" />}
                  </div>
                );
              })}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}