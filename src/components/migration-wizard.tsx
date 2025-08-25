import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  ArrowRight, 
  Play, 
  Pause, 
  RotateCcw,
  Server,
  FileText,
  Shield,
  Workflow
} from "lucide-react";

interface MigrationStep {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'skipped';
  progress?: number;
  details?: string;
}

interface MigrationWizardProps {
  isOpen: boolean;
  onClose: () => void;
}

const migrationSteps: MigrationStep[] = [
  {
    id: 'pre-check',
    title: 'Pre-Migration Validation',
    description: 'Validate system requirements and compatibility',
    status: 'pending',
  },
  {
    id: 'backup',
    title: 'Backup Current Configuration',
    description: 'Create backups of existing policies and node configurations',
    status: 'pending',
  },
  {
    id: 'export-policies',
    title: 'Export Policies & Cookbooks',
    description: 'Export all policies, cookbooks, and dependencies',
    status: 'pending',
  },
  {
    id: 'migrate-nodes',
    title: 'Migrate Node Inventory',
    description: 'Transfer node configurations and assignments',
    status: 'pending',
  },
  {
    id: 'migrate-compliance',
    title: 'Migrate Compliance Rules',
    description: 'Transfer compliance policies and scan results',
    status: 'pending',
  },
  {
    id: 'verify',
    title: 'Verification & Testing',
    description: 'Verify migration integrity and run test deployments',
    status: 'pending',
  },
];

const impactAnalysis = {
  nodesAffected: 1200,
  policiesAffected: 45,
  complianceRules: 23,
  estimatedDowntime: '15-30 minutes',
  riskLevel: 'medium'
};

export function MigrationWizard({ isOpen, onClose }: MigrationWizardProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [steps, setSteps] = useState(migrationSteps);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const startMigration = () => {
    setIsRunning(true);
    simulateStep(0);
  };

  const pauseMigration = () => {
    setIsPaused(true);
    setIsRunning(false);
  };

  const resumeMigration = () => {
    setIsPaused(false);
    setIsRunning(true);
    simulateStep(currentStep);
  };

  const rollbackMigration = () => {
    setSteps(steps.map(step => ({ ...step, status: 'pending', progress: 0 })));
    setCurrentStep(0);
    setIsRunning(false);
    setIsPaused(false);
  };

  const simulateStep = (stepIndex: number) => {
    if (stepIndex >= steps.length) {
      setIsRunning(false);
      return;
    }

    const updatedSteps = [...steps];
    updatedSteps[stepIndex] = { ...updatedSteps[stepIndex], status: 'running', progress: 0 };
    setSteps(updatedSteps);
    setCurrentStep(stepIndex);

    // Simulate progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 20;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        updatedSteps[stepIndex] = { 
          ...updatedSteps[stepIndex], 
          status: 'completed', 
          progress: 100 
        };
        setSteps([...updatedSteps]);
        
        // Move to next step
        setTimeout(() => {
          if (!isPaused) {
            simulateStep(stepIndex + 1);
          }
        }, 500);
      } else {
        updatedSteps[stepIndex] = { ...updatedSteps[stepIndex], progress };
        setSteps([...updatedSteps]);
      }
    }, 200);
  };

  const getStepIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-5 w-5 text-chart-1" />;
      case 'failed': return <XCircle className="h-5 w-5 text-destructive" />;
      case 'running': return <div className="h-5 w-5 border-2 border-chart-2 border-t-transparent rounded-full animate-spin" />;
      default: return <div className="h-5 w-5 border-2 border-muted rounded-full" />;
    }
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low': return 'text-chart-1';
      case 'medium': return 'text-chart-4';
      case 'high': return 'text-destructive';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Workflow className="h-5 w-5" />
            Chef 360 Migration Wizard
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-3 gap-6">
          {/* Left Panel - Impact Analysis */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Impact Analysis</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Nodes Affected</span>
                  <Badge variant="secondary">{impactAnalysis.nodesAffected}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Policies</span>
                  <Badge variant="secondary">{impactAnalysis.policiesAffected}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Compliance Rules</span>
                  <Badge variant="secondary">{impactAnalysis.complianceRules}</Badge>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Est. Downtime</span>
                  <span className="text-sm font-medium">{impactAnalysis.estimatedDowntime}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Risk Level</span>
                  <Badge 
                    variant="outline" 
                    className={`capitalize ${getRiskColor(impactAnalysis.riskLevel)}`}
                  >
                    {impactAnalysis.riskLevel}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription className="text-sm">
                This migration will affect production systems. Ensure you have proper backups before proceeding.
              </AlertDescription>
            </Alert>

            {/* Migration Options */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Migration Options</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox id="backup" defaultChecked />
                  <label htmlFor="backup" className="text-sm">Create backup before migration</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="rollback" defaultChecked />
                  <label htmlFor="rollback" className="text-sm">Enable auto-rollback on failure</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="validate" defaultChecked />
                  <label htmlFor="validate" className="text-sm">Run validation after migration</label>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Center Panel - Migration Steps */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Migration Progress</h3>
              <div className="flex gap-2">
                {!isRunning && !isPaused && (
                  <Button onClick={startMigration} className="flex items-center gap-2">
                    <Play className="h-4 w-4" />
                    Start Migration
                  </Button>
                )}
                {isRunning && (
                  <Button variant="outline" onClick={pauseMigration} className="flex items-center gap-2">
                    <Pause className="h-4 w-4" />
                    Pause
                  </Button>
                )}
                {isPaused && (
                  <Button onClick={resumeMigration} className="flex items-center gap-2">
                    <Play className="h-4 w-4" />
                    Resume
                  </Button>
                )}
                <Button variant="outline" onClick={rollbackMigration} className="flex items-center gap-2">
                  <RotateCcw className="h-4 w-4" />
                  Reset
                </Button>
              </div>
            </div>

            <ScrollArea className="h-96">
              <div className="space-y-3">
                {steps.map((step, index) => (
                  <Card key={step.id} className={`transition-all ${
                    index === currentStep && isRunning ? 'ring-2 ring-chart-2' : ''
                  }`}>
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        {getStepIcon(step.status)}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium text-sm">{step.title}</h4>
                            <Badge variant="outline" className="text-xs capitalize">
                              {step.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{step.description}</p>
                          
                          {step.status === 'running' && step.progress !== undefined && (
                            <div className="space-y-1">
                              <Progress value={step.progress} className="h-2" />
                              <p className="text-xs text-muted-foreground">
                                {Math.round(step.progress)}% complete
                              </p>
                            </div>
                          )}
                          
                          {step.details && (
                            <p className="text-xs text-muted-foreground mt-2">{step.details}</p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>

            {/* Overall Progress */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Overall Progress</span>
                  <span className="text-sm text-muted-foreground">
                    {steps.filter(s => s.status === 'completed').length} of {steps.length} steps completed
                  </span>
                </div>
                <Progress 
                  value={(steps.filter(s => s.status === 'completed').length / steps.length) * 100} 
                  className="h-2"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}