import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Search, Filter, Save, X, Server, FileText, AlertCircle, Workflow } from "lucide-react";

interface SearchFilter {
  id: string;
  field: string;
  operator: string;
  value: string;
}

interface SearchResult {
  id: string;
  type: 'node' | 'policy' | 'compliance' | 'workflow';
  title: string;
  description: string;
  environment?: string;
  status?: string;
}

const mockResults: SearchResult[] = [
  {
    id: '1',
    type: 'node',
    title: 'web-server-01',
    description: 'Production web server running Apache 2.4',
    environment: 'production',
    status: 'online'
  },
  {
    id: '2',
    type: 'policy',
    title: 'Apache Security Policy',
    description: 'Security configuration for Apache web servers',
    status: 'active'
  },
  {
    id: '3',
    type: 'compliance',
    title: 'CIS Benchmark Scan',
    description: 'Failed compliance check for outdated packages',
    status: 'failed'
  },
  {
    id: '4',
    type: 'workflow',
    title: 'Deploy Apache Update',
    description: 'Automated deployment workflow for Apache security patches',
    status: 'pending'
  },
];

export function AdvancedSearch() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<SearchFilter[]>([]);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showQueryBuilder, setShowQueryBuilder] = useState(false);

  const addFilter = () => {
    setFilters([...filters, {
      id: Date.now().toString(),
      field: 'environment',
      operator: 'equals',
      value: ''
    }]);
  };

  const updateFilter = (id: string, field: keyof SearchFilter, value: string) => {
    setFilters(filters.map(f => f.id === id ? { ...f, [field]: value } : f));
  };

  const removeFilter = (id: string) => {
    setFilters(filters.filter(f => f.id !== id));
  };

  const handleSearch = async () => {
    setIsSearching(true);
    // Simulate search
    setTimeout(() => {
      if (searchQuery.toLowerCase().includes('apache') || filters.some(f => f.value.toLowerCase().includes('apache'))) {
        setResults(mockResults);
      } else {
        setResults(mockResults.slice(0, 2));
      }
      setIsSearching(false);
    }, 1000);
  };

  const getResultIcon = (type: string) => {
    switch (type) {
      case 'node': return <Server className="h-4 w-4" />;
      case 'policy': return <FileText className="h-4 w-4" />;
      case 'compliance': return <AlertCircle className="h-4 w-4" />;
      case 'workflow': return <Workflow className="h-4 w-4" />;
      default: return <Search className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'online': case 'active': case 'passed': return 'bg-chart-1';
      case 'pending': case 'warning': return 'bg-chart-4';
      case 'failed': case 'offline': return 'bg-destructive';
      default: return 'bg-muted';
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search across nodes, policies, compliance, workflows..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 pr-20"
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex gap-2">
          <Dialog open={showQueryBuilder} onOpenChange={setShowQueryBuilder}>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[80vh]">
              <DialogHeader>
                <DialogTitle>Query Builder</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                {/* Filters */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-sm font-medium">Filters</h4>
                    <Button variant="outline" size="sm" onClick={addFilter}>
                      Add Filter
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {filters.map((filter) => (
                      <div key={filter.id} className="flex items-center gap-2">
                        <Select value={filter.field} onValueChange={(value) => updateFilter(filter.id, 'field', value)}>
                          <SelectTrigger className="w-40">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="environment">Environment</SelectItem>
                            <SelectItem value="status">Status</SelectItem>
                            <SelectItem value="type">Type</SelectItem>
                            <SelectItem value="name">Name</SelectItem>
                            <SelectItem value="tag">Tag</SelectItem>
                          </SelectContent>
                        </Select>
                        <Select value={filter.operator} onValueChange={(value) => updateFilter(filter.id, 'operator', value)}>
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="equals">Equals</SelectItem>
                            <SelectItem value="contains">Contains</SelectItem>
                            <SelectItem value="not_equals">Not Equals</SelectItem>
                            <SelectItem value="starts_with">Starts With</SelectItem>
                          </SelectContent>
                        </Select>
                        <Input
                          placeholder="Value"
                          value={filter.value}
                          onChange={(e) => updateFilter(filter.id, 'value', e.target.value)}
                          className="flex-1"
                        />
                        <Button variant="ghost" size="icon" onClick={() => removeFilter(filter.id)}>
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Saved Searches */}
                <Separator />
                <div>
                  <h4 className="text-sm font-medium mb-3">Saved Searches</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="cursor-pointer">
                      Production Nodes
                    </Badge>
                    <Badge variant="secondary" className="cursor-pointer">
                      Failed Compliance
                    </Badge>
                    <Badge variant="secondary" className="cursor-pointer">
                      Pending Workflows
                    </Badge>
                  </div>
                </div>

                <div className="flex justify-end gap-2">
                  <Button variant="outline" size="sm">
                    <Save className="h-4 w-4 mr-2" />
                    Save Search
                  </Button>
                  <Button size="sm" onClick={handleSearch}>
                    Search
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          <Button onClick={handleSearch} disabled={isSearching}>
            {isSearching ? 'Searching...' : 'Search'}
          </Button>
        </div>
      </div>

      {/* Active Filters */}
      {filters.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          {filters.map((filter) => (
            <Badge key={filter.id} variant="secondary" className="flex items-center gap-1">
              {filter.field} {filter.operator} {filter.value}
              <X className="h-3 w-3 cursor-pointer" onClick={() => removeFilter(filter.id)} />
            </Badge>
          ))}
        </div>
      )}

      {/* Search Results */}
      {results.length > 0 && (
        <Card className="mt-4">
          <CardHeader>
            <CardTitle className="text-lg">Search Results ({results.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="max-h-96">
              <div className="space-y-3">
                {results.map((result) => (
                  <div key={result.id} className="flex items-start gap-3 p-3 rounded-lg border border-border hover:bg-muted/50 cursor-pointer transition-colors">
                    <div className="mt-0.5 text-muted-foreground">
                      {getResultIcon(result.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-foreground">{result.title}</h4>
                        <Badge variant="outline" className="text-xs capitalize">
                          {result.type}
                        </Badge>
                        {result.environment && (
                          <Badge variant="secondary" className="text-xs">
                            {result.environment}
                          </Badge>
                        )}
                        {result.status && (
                          <div className={`w-2 h-2 rounded-full ${getStatusColor(result.status)}`} />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{result.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      )}
    </div>
  );
}