import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useHealthData } from '../hooks/useHealthData';
import { PillarTag } from '../types/health';

const PILLAR_COLORS: Record<PillarTag, string> = {
  'Autonomic': 'bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-200',
  'Sleep': 'bg-purple-100 text-purple-700 border-purple-200 hover:bg-purple-200',
  'Nutrition': 'bg-green-100 text-green-700 border-green-200 hover:bg-green-200',
  'Cardio': 'bg-red-100 text-red-700 border-red-200 hover:bg-red-200',
  'Metabolic': 'bg-yellow-100 text-yellow-700 border-yellow-200 hover:bg-yellow-200',
  'Movement': 'bg-indigo-100 text-indigo-700 border-indigo-200 hover:bg-indigo-200',
  'Program': 'bg-pink-100 text-pink-700 border-pink-200 hover:bg-pink-200',
  'Logistics': 'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200',
};

export function FiltersBar() {
  const { filters, setFilters, resetFilters, messages } = useHealthData();
  
  // Get available pillars with counts
  const pillarCounts = messages.reduce((acc, message) => {
    message.pillar_tags.forEach(tag => {
      if (tag in PILLAR_COLORS) {
        acc[tag as PillarTag] = (acc[tag as PillarTag] || 0) + 1;
      }
    });
    return acc;
  }, {} as Record<PillarTag, number>);
  
  const availablePillars = Object.keys(pillarCounts) as PillarTag[];
  
  const togglePillar = (pillar: PillarTag) => {
    const newPillars = filters.pillars.includes(pillar)
      ? filters.pillars.filter(p => p !== pillar)
      : [...filters.pillars, pillar];
    
    setFilters({ pillars: newPillars });
  };
  
  const isPillarSelected = (pillar: PillarTag) => filters.pillars.includes(pillar);
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6" data-testid="filters-bar">
      <div className="space-y-4">
        {/* Search and Reset */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                type="text"
                placeholder="Search messages..."
                value={filters.query}
                onChange={(e) => setFilters({ query: e.target.value })}
                className="pl-10"
                data-testid="search-input"
              />
            </div>
          </div>
          <Button
            variant="outline"
            onClick={resetFilters}
            className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200"
            data-testid="reset-filters"
          >
            <X className="w-4 h-4 mr-2" />
            Reset Filters
          </Button>
        </div>

        {/* Pillar Tags */}
        {availablePillars.length > 0 && (
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700" data-testid="pillar-filter-label">
              Filter by Pillar
            </label>
            <div className="flex flex-wrap gap-2" data-testid="pillar-filters">
              {availablePillars.map((pillar) => {
                const isSelected = isPillarSelected(pillar);
                const count = pillarCounts[pillar] || 0;
                
                return (
                  <Button
                    key={pillar}
                    variant="outline"
                    size="sm"
                    onClick={() => togglePillar(pillar)}
                    className={`px-3 py-1 text-xs font-medium border rounded-full transition-colors ${
                      isSelected 
                        ? PILLAR_COLORS[pillar].replace('hover:', '').replace('100', '200')
                        : PILLAR_COLORS[pillar]
                    }`}
                    data-testid={`pillar-filter-${pillar.toLowerCase()}`}
                  >
                    {pillar} <span className="ml-1">{count}</span>
                  </Button>
                );
              })}
            </div>
          </div>
        )}
        
        {/* Active Filters Summary */}
        {(filters.query || filters.pillars.length > 0) && (
          <div className="flex items-center space-x-2" data-testid="active-filters">
            <span className="text-sm text-gray-600">Active filters:</span>
            {filters.query && (
              <Badge variant="secondary" data-testid="active-query-filter">
                Query: "{filters.query}"
              </Badge>
            )}
            {filters.pillars.map((pillar) => (
              <Badge key={pillar} variant="secondary" data-testid={`active-pillar-${pillar.toLowerCase()}`}>
                {pillar}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
