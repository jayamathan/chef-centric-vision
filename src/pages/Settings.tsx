import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  Settings as SettingsIcon, 
  User, 
  Shield, 
  Database, 
  Bell, 
  Key,
  Server,
  Globe,
  Save,
  RefreshCw,
  Workflow,
  FileText
} from "lucide-react";
import { MigrationWizard } from "@/components/migration-wizard";
import { AuditTrail } from "@/components/audit-trail";

export default function Settings() {
  const [activeTab, setActiveTab] = useState("general");
  const [isMigrationWizardOpen, setIsMigrationWizardOpen] = useState(false);
  
  const organizationSettings = {
    name: "Apple Corp",
    region: "us-east-1",
    timezone: "America/New_York",
    retentionDays: 90
  };

  const integrationSettings = [
    { name: "Slack", status: "connected", description: "Notifications and alerts" },
    { name: "AWS CloudWatch", status: "connected", description: "Metrics and monitoring" },
    { name: "Splunk", status: "disconnected", description: "Log aggregation" },
    { name: "Datadog", status: "pending", description: "Application monitoring" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "connected": return "success";
      case "pending": return "warning";
      case "disconnected": return "destructive";
      default: return "secondary";
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground">Configure Chef 360 platform settings</p>
        </div>
        <Button variant="default" className="gap-2">
          <Save className="w-4 h-4" />
          Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Settings Navigation */}
        <div className="space-y-2">
          <Card>
            <CardContent className="p-4">
              <nav className="space-y-2">
                <button 
                  onClick={() => setActiveTab("general")}
                  className={`flex items-center gap-3 w-full p-2 rounded-md font-medium text-left ${
                    activeTab === "general" ? "bg-primary/10 text-primary" : "hover:bg-muted"
                  }`}
                >
                  <SettingsIcon className="w-4 h-4" />
                  General
                </button>
                <button 
                  onClick={() => setActiveTab("users")}
                  className={`flex items-center gap-3 w-full p-2 rounded-md text-left ${
                    activeTab === "users" ? "bg-primary/10 text-primary font-medium" : "hover:bg-muted"
                  }`}
                >
                  <User className="w-4 h-4" />
                  Users & Permissions
                </button>
                <button 
                  onClick={() => setActiveTab("security")}
                  className={`flex items-center gap-3 w-full p-2 rounded-md text-left ${
                    activeTab === "security" ? "bg-primary/10 text-primary font-medium" : "hover:bg-muted"
                  }`}
                >
                  <Shield className="w-4 h-4" />
                  Security
                </button>
                <button 
                  onClick={() => setActiveTab("backup")}
                  className={`flex items-center gap-3 w-full p-2 rounded-md text-left ${
                    activeTab === "backup" ? "bg-primary/10 text-primary font-medium" : "hover:bg-muted"
                  }`}
                >
                  <Database className="w-4 h-4" />
                  Backup & Recovery
                </button>
                <button 
                  onClick={() => setActiveTab("migration")}
                  className={`flex items-center gap-3 w-full p-2 rounded-md text-left ${
                    activeTab === "migration" ? "bg-primary/10 text-primary font-medium" : "hover:bg-muted"
                  }`}
                >
                  <Workflow className="w-4 h-4" />
                  Migration
                </button>
                <button 
                  onClick={() => setActiveTab("audit")}
                  className={`flex items-center gap-3 w-full p-2 rounded-md text-left ${
                    activeTab === "audit" ? "bg-primary/10 text-primary font-medium" : "hover:bg-muted"
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  Audit Trail
                </button>
                <button 
                  onClick={() => setActiveTab("notifications")}
                  className={`flex items-center gap-3 w-full p-2 rounded-md text-left ${
                    activeTab === "notifications" ? "bg-primary/10 text-primary font-medium" : "hover:bg-muted"
                  }`}
                >
                  <Bell className="w-4 h-4" />
                  Notifications
                </button>
                <button 
                  onClick={() => setActiveTab("integrations")}
                  className={`flex items-center gap-3 w-full p-2 rounded-md text-left ${
                    activeTab === "integrations" ? "bg-primary/10 text-primary font-medium" : "hover:bg-muted"
                  }`}
                >
                  <Globe className="w-4 h-4" />
                  Integrations
                </button>
              </nav>
            </CardContent>
          </Card>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-2 space-y-6">
          {activeTab === "general" && (
            <>
              {/* Organization Settings */}
              <Card>
            <CardHeader>
              <CardTitle>Organization Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="org-name">Organization Name</Label>
                  <Input id="org-name" defaultValue={organizationSettings.name} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="region">Region</Label>
                  <Input id="region" defaultValue={organizationSettings.region} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Input id="timezone" defaultValue={organizationSettings.timezone} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="retention">Data Retention (Days)</Label>
                  <Input id="retention" type="number" defaultValue={organizationSettings.retentionDays} />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Chef Server Configuration */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Server className="w-5 h-5" />
                Chef Server Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="chef-url">Chef Server URL</Label>
                  <Input id="chef-url" defaultValue="https://chef-server.apple.corp" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="org-key">Organization Key</Label>
                  <Input id="org-key" type="password" defaultValue="••••••••••••••••" />
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <Label>Features & Toggles</Label>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="auto-remediation">Auto-Remediation</Label>
                      <p className="text-sm text-muted-foreground">Automatically fix compliance issues when possible</p>
                    </div>
                    <Switch id="auto-remediation" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="workflow-approval">Workflow Approval</Label>
                      <p className="text-sm text-muted-foreground">Require approval for policy deployments</p>
                    </div>
                    <Switch id="workflow-approval" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="real-time-monitoring">Real-time Monitoring</Label>
                      <p className="text-sm text-muted-foreground">Enable continuous compliance monitoring</p>
                    </div>
                    <Switch id="real-time-monitoring" defaultChecked />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* API Keys */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Key className="w-5 h-5" />
                API Keys
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <div className="font-medium">Production API Key</div>
                    <div className="text-sm text-muted-foreground">chef-prod-••••-••••-••••-8f2a</div>
                    <div className="text-xs text-muted-foreground">Last used: 2 hours ago</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-success/10 text-success border-success/20">Active</Badge>
                    <Button variant="outline" size="sm">Rotate</Button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <div className="font-medium">Staging API Key</div>
                    <div className="text-sm text-muted-foreground">chef-stage-••••-••••-••••-1a4b</div>
                    <div className="text-xs text-muted-foreground">Last used: 1 day ago</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-success/10 text-success border-success/20">Active</Badge>
                    <Button variant="outline" size="sm">Rotate</Button>
                  </div>
                </div>
              </div>

              <Button variant="outline" className="w-full">
                Generate New API Key
              </Button>
            </CardContent>
          </Card>

          {/* Integrations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                External Integrations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {integrationSettings.map((integration, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                        <Globe className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div>
                        <div className="font-medium">{integration.name}</div>
                        <div className="text-sm text-muted-foreground">{integration.description}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={getStatusColor(integration.status) as any}>
                        {integration.status}
                      </Badge>
                      <Button variant="outline" size="sm">
                        {integration.status === 'connected' ? 'Configure' : 'Connect'}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* System Information */}
          <Card>
            <CardHeader>
              <CardTitle>System Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Chef 360 Version:</span>
                  <span className="font-medium">v2.1.3</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Database Version:</span>
                  <span className="font-medium">PostgreSQL 14.8</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Backup:</span>
                  <span className="font-medium">2 hours ago</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Uptime:</span>
                  <span className="font-medium">45 days, 12 hours</span>
                </div>
              </div>
              
              <Separator className="my-4" />
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="gap-2">
                  <RefreshCw className="w-4 h-4" />
                  Check for Updates
                </Button>
                <Button variant="outline" size="sm">
                  Download Logs
                </Button>
                <Button variant="outline" size="sm">
                  System Health Check
                </Button>
              </div>
            </CardContent>
          </Card>
            </>
          )}

          {activeTab === "migration" && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Workflow className="w-5 h-5" />
                  Migration Tools
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 rounded-lg border border-border">
                  <h4 className="font-medium mb-2">Chef 360 Migration Wizard</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Migrate your Chef infrastructure configuration, policies, and node management from legacy systems to Chef 360.
                  </p>
                  <Button onClick={() => setIsMigrationWizardOpen(true)} className="gap-2">
                    <Workflow className="w-4 h-4" />
                    Start Migration
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Last Migration:</span>
                    <span className="font-medium">Never</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Migration Status:</span>
                    <Badge variant="secondary">Ready</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "audit" && (
            <AuditTrail />
          )}

          {activeTab === "users" && (
            <Card>
              <CardHeader>
                <CardTitle>Users & Permissions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">User management features coming soon...</p>
              </CardContent>
            </Card>
          )}

          {activeTab === "security" && (
            <Card>
              <CardHeader>
                <CardTitle>Security Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Security configuration features coming soon...</p>
              </CardContent>
            </Card>
          )}

          {activeTab === "backup" && (
            <Card>
              <CardHeader>
                <CardTitle>Backup & Recovery</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Backup management features coming soon...</p>
              </CardContent>
            </Card>
          )}

          {activeTab === "notifications" && (
            <Card>
              <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Notification preferences coming soon...</p>
              </CardContent>
            </Card>
          )}

          {activeTab === "integrations" && (
            <>
              {/* Integrations */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="w-5 h-5" />
                    External Integrations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {integrationSettings.map((integration, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                            <Globe className="w-5 h-5 text-muted-foreground" />
                          </div>
                          <div>
                            <div className="font-medium">{integration.name}</div>
                            <div className="text-sm text-muted-foreground">{integration.description}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={getStatusColor(integration.status) as any}>
                            {integration.status}
                          </Badge>
                          <Button variant="outline" size="sm">
                            {integration.status === 'connected' ? 'Configure' : 'Connect'}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>

      {/* Migration Wizard Modal */}
      <MigrationWizard 
        isOpen={isMigrationWizardOpen} 
        onClose={() => setIsMigrationWizardOpen(false)} 
      />
    </div>
  );
}