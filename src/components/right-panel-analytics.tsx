import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { ChevronRight, AlertTriangle, TrendingUp, Server, Shield, Clock } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const trendData = [
  { name: 'Mon', success: 95 },
  { name: 'Tue', success: 92 },
  { name: 'Wed', success: 98 },
  { name: 'Thu', success: 94 },
  { name: 'Fri', success: 97 },
  { name: 'Sat', success: 96 },
  { name: 'Sun', success: 99 },
];

const complianceData = [
  { name: 'Compliant', value: 95, color: 'hsl(var(--chart-1))' },
  { name: 'Non-compliant', value: 5, color: 'hsl(var(--chart-2))' },
];

const alerts = [
  { id: 1, type: 'critical', message: 'High-Risk Scan Detected on Node-127', time: '2 min ago' },
  { id: 2, type: 'warning', message: 'Failover Event Logged in Cluster-A', time: '15 min ago' },
  { id: 3, type: 'info', message: 'New Policy Update Available', time: '1 hour ago' },
  { id: 4, type: 'success', message: 'Deployment Completed Successfully', time: '2 hours ago' },
];

interface RightPanelAnalyticsProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function RightPanelAnalytics({ isOpen, onToggle }: RightPanelAnalyticsProps) {
  if (!isOpen) {
    return (
      <Button
        variant="outline"
        size="icon"
        className="fixed right-4 top-1/2 -translate-y-1/2 z-50 bg-background shadow-lg"
        onClick={onToggle}
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    );
  }

  return (
    <div className="fixed right-0 top-0 h-full w-80 bg-background border-l border-border z-40 flex flex-col">
      <div className="p-4 border-b border-border flex items-center justify-between">
        <h3 className="font-semibold text-foreground">Analytics & Insights</h3>
        <Button variant="ghost" size="icon" onClick={onToggle}>
          <ChevronRight className="h-4 w-4 rotate-180" />
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          {/* Quick Stats */}
          <div>
            <h4 className="text-sm font-medium text-muted-foreground mb-3">Quick Stats</h4>
            <div className="grid grid-cols-2 gap-3">
              <Card className="p-3">
                <div className="flex items-center gap-2">
                  <Server className="h-4 w-4 text-chart-1" />
                  <div>
                    <div className="text-lg font-semibold">1,200</div>
                    <div className="text-xs text-muted-foreground">Nodes Managed</div>
                  </div>
                </div>
              </Card>
              <Card className="p-3">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-chart-2" />
                  <div>
                    <div className="text-lg font-semibold">95%</div>
                    <div className="text-xs text-muted-foreground">Compliance</div>
                  </div>
                </div>
              </Card>
              <Card className="p-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-chart-3" />
                  <div>
                    <div className="text-lg font-semibold">99.9%</div>
                    <div className="text-xs text-muted-foreground">Uptime</div>
                  </div>
                </div>
              </Card>
              <Card className="p-3">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-chart-4" />
                  <div>
                    <div className="text-lg font-semibold">23</div>
                    <div className="text-xs text-muted-foreground">Pending Jobs</div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          <Separator />

          {/* Trends Chart */}
          <div>
            <h4 className="text-sm font-medium text-muted-foreground mb-3">Deployment Success Rate</h4>
            <Card className="p-3">
              <ResponsiveContainer width="100%" height={120}>
                <LineChart data={trendData}>
                  <XAxis dataKey="name" hide />
                  <YAxis hide />
                  <Line
                    type="monotone"
                    dataKey="success"
                    stroke="hsl(var(--chart-1))"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Compliance Overview */}
          <div>
            <h4 className="text-sm font-medium text-muted-foreground mb-3">Compliance Overview</h4>
            <Card className="p-3">
              <div className="flex items-center justify-between">
                <ResponsiveContainer width={80} height={80}>
                  <PieChart>
                    <Pie
                      data={complianceData}
                      cx="50%"
                      cy="50%"
                      innerRadius={20}
                      outerRadius={35}
                      dataKey="value"
                    >
                      {complianceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex-1 ml-4">
                  <div className="text-lg font-semibold text-chart-1">95%</div>
                  <div className="text-xs text-muted-foreground">Compliant</div>
                </div>
              </div>
            </Card>
          </div>

          <Separator />

          {/* Recent Alerts */}
          <div>
            <h4 className="text-sm font-medium text-muted-foreground mb-3">Recent Alerts</h4>
            <div className="space-y-2">
              {alerts.map((alert) => (
                <Card key={alert.id} className="p-3">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className={`h-4 w-4 mt-0.5 ${
                      alert.type === 'critical' ? 'text-destructive' :
                      alert.type === 'warning' ? 'text-chart-4' :
                      alert.type === 'success' ? 'text-chart-1' :
                      'text-chart-2'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-foreground leading-tight">{alert.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div>
            <h4 className="text-sm font-medium text-muted-foreground mb-3">Quick Actions</h4>
            <div className="space-y-2">
              <Button variant="outline" size="sm" className="w-full justify-start">
                Run Compliance Scan
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                Export Reports
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                View Audit Log
              </Button>
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}