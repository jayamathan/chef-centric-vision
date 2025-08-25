import { useState } from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { RefreshCw, Download, Filter } from "lucide-react";

interface TimelineEvent {
  id: string;
  timestamp: Date;
  type: 'failed' | 'success' | 'live' | 'scheduled';
  title: string;
  description?: string;
  nodeCount?: number;
}

const mockEvents: TimelineEvent[] = [
  { id: '1', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), type: 'failed', title: 'Deployment Failed', description: 'Failed to deploy cookbook v2.1', nodeCount: 3 },
  { id: '2', timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), type: 'success', title: 'Compliance Check', description: 'All nodes passed security scan', nodeCount: 12 },
  { id: '3', timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000), type: 'success', title: 'Configuration Update', description: 'Updated nginx configuration', nodeCount: 5 },
  { id: '4', timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000), type: 'failed', title: 'Network Issue', description: 'Connection timeout during chef-client run', nodeCount: 2 },
  { id: '5', timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), type: 'live', title: 'Active Deployment', description: 'Currently deploying v2.2', nodeCount: 8 },
  { id: '6', timestamp: new Date(Date.now() - 30 * 60 * 1000), type: 'live', title: 'Ongoing Scan', description: 'Security compliance scan in progress', nodeCount: 15 },
  { id: '7', timestamp: new Date(Date.now() + 2 * 60 * 60 * 1000), type: 'scheduled', title: 'Maintenance Window', description: 'Scheduled system update', nodeCount: 20 },
];

const eventTypeConfig = {
  failed: { color: 'bg-destructive', label: 'Failed Job Instances' },
  success: { color: 'bg-success', label: 'Successful Job Instances' },
  live: { color: 'bg-info', label: 'Live Job Instances' },
  scheduled: { color: 'bg-muted-foreground', label: 'Scheduled Job Instances' }
};

export function InfrastructureTimeline() {
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [timeRange, setTimeRange] = useState('24h');

  const now = new Date();
  const hoursAgo24 = new Date(now.getTime() - 24 * 60 * 60 * 1000);

  const getEventPosition = (timestamp: Date) => {
    const totalSpan = 24 * 60 * 60 * 1000; // 24 hours in ms
    const eventTime = timestamp.getTime();
    const currentTime = now.getTime();
    
    if (eventTime > currentTime) {
      // Future event
      const futureOffset = eventTime - currentTime;
      return Math.min(96, 92 + (futureOffset / (4 * 60 * 60 * 1000)) * 4); // Max 4 hours future
    } else {
      // Past event
      const pastOffset = currentTime - eventTime;
      return Math.max(4, 92 - (pastOffset / totalSpan) * 88);
    }
  };

  const getNowPosition = () => 92; // "Now" is at 92% from left

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
  };

  const formatRelativeTime = (date: Date) => {
    const diff = now.getTime() - date.getTime();
    const hours = Math.abs(Math.floor(diff / (60 * 60 * 1000)));
    const minutes = Math.abs(Math.floor((diff % (60 * 60 * 1000)) / (60 * 1000)));
    
    if (diff > 0) {
      return hours > 0 ? `${hours}h ${minutes}m ago` : `${minutes}m ago`;
    } else {
      return hours > 0 ? `in ${hours}h ${minutes}m` : `in ${minutes}m`;
    }
  };

  const filteredEvents = selectedFilters.length === 0 
    ? mockEvents 
    : mockEvents.filter(event => selectedFilters.includes(event.type));

  return (
    <TooltipProvider>
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">Infrastructure Timeline (Last 24 Hours)</h2>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-6 text-sm mb-6 flex-wrap">
          {Object.entries(eventTypeConfig).map(([type, config]) => (
            <button
              key={type}
              className={`flex items-center gap-2 px-3 py-1 rounded-md transition-colors ${
                selectedFilters.includes(type)
                  ? 'bg-primary/10 text-primary'
                  : 'hover:bg-muted/50'
              }`}
              onClick={() => {
                if (selectedFilters.includes(type)) {
                  setSelectedFilters(prev => prev.filter(f => f !== type));
                } else {
                  setSelectedFilters(prev => [...prev, type]);
                }
              }}
            >
              <div className={`w-3 h-3 rounded-full ${config.color} ${type === 'live' ? 'animate-pulse' : ''}`}></div>
              <span>{config.label}</span>
            </button>
          ))}
        </div>
        
        {/* Timeline Container */}
        <div className="h-32 bg-muted/20 rounded-md border border-border/50 relative overflow-hidden">
          {/* Hour markers */}
          <div className="absolute bottom-0 left-0 right-0 h-6 flex">
            {Array.from({length: 25}).map((_, i) => (
              <div key={i} className="flex-1 relative border-l border-border/30 first:border-l-0">
                <div className="absolute bottom-0 left-0 transform -translate-x-1/2 text-xs text-muted-foreground">
                  -{24-i}h
                </div>
              </div>
            ))}
          </div>

          {/* Grid lines */}
          <div className="absolute inset-0 flex">
            {Array.from({length: 25}).map((_, i) => (
              <div key={i} className="flex-1 border-l border-border/10 first:border-l-0"></div>
            ))}
          </div>
          
          {/* Events */}
          <div className="absolute inset-0 pb-6">
            {filteredEvents.map((event) => {
              const position = getEventPosition(event.timestamp);
              const config = eventTypeConfig[event.type];
              
              return (
                <Tooltip key={event.id}>
                  <TooltipTrigger asChild>
                    <button
                      className={`absolute w-3 h-3 ${config.color} rounded-full transform -translate-x-1/2 hover:scale-125 transition-transform cursor-pointer ${
                        event.type === 'live' ? 'animate-pulse' : ''
                      }`}
                      style={{
                        left: `${position}%`,
                        top: `${20 + (Math.random() * 50)}%`, // Random vertical position for better visibility
                      }}
                    />
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs">
                    <div className="space-y-1">
                      <div className="font-medium">{event.title}</div>
                      {event.description && (
                        <div className="text-sm text-muted-foreground">{event.description}</div>
                      )}
                      <div className="text-xs text-muted-foreground">
                        {formatTime(event.timestamp)} • {formatRelativeTime(event.timestamp)}
                      </div>
                      {event.nodeCount && (
                        <div className="text-xs text-muted-foreground">
                          Affects {event.nodeCount} nodes
                        </div>
                      )}
                    </div>
                  </TooltipContent>
                </Tooltip>
              );
            })}
            
            {/* Current time marker */}
            <div 
              className="absolute top-0 bottom-6 w-0.5 bg-primary transform -translate-x-1/2"
              style={{ left: `${getNowPosition()}%` }}
            >
              <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-primary rounded-full flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-primary-foreground rounded-full"></div>
              </div>
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs font-medium bg-primary text-primary-foreground px-2 py-1 rounded whitespace-nowrap">
                now
              </div>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="mt-4 text-sm text-muted-foreground text-center">
          Showing {filteredEvents.length} events • Last updated: {formatTime(now)}
        </div>
      </div>
    </TooltipProvider>
  );
}