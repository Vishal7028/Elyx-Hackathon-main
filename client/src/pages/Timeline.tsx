import { Sparkles, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FiltersBar } from '../components/FiltersBar';
import { TimelineMessage } from '../components/TimelineMessage';
import { useHealthData } from '../hooks/useHealthData';
import { useAI } from '../hooks/useAI';
import { getDateRange } from '../utils/dateUtils';

export function Timeline() {
  const { filteredMessages, setFilters, resetFilters, filters } = useHealthData();
  const { generateSummary } = useAI();
  
  const handleSummarizeFiltered = async () => {
    const summary = await generateSummary(30);
    // In a real app, this would show the summary in a modal or sidebar
    console.log('Filtered summary:', summary);
  };
  
  const handleDateRangeQuick = (range: 'all' | '30d' | '90d') => {
    if (range === 'all') {
      setFilters({ dateFrom: '', dateTo: '' });
    } else {
      const days = range === '30d' ? 30 : 90;
      const { from, to } = getDateRange(days);
      setFilters({ dateFrom: from, dateTo: to });
    }
  };
  
  return (
    <div className="space-y-6" data-testid="timeline-page">
      {/* Filters Bar */}
      <FiltersBar />
      
      {/* Date Range Bar */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6" data-testid="date-range-bar">
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="text-sm font-medium text-gray-700 block mb-2">From Date</label>
              <input 
                type="text" 
                placeholder="yyyy-mm-dd or dd-mm-yyyy" 
                value={filters.dateFrom}
                onChange={(e) => setFilters({ dateFrom: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-health-primary focus:border-transparent"
                data-testid="date-from-input"
              />
            </div>
            <div className="flex-1">
              <label className="text-sm font-medium text-gray-700 block mb-2">To Date</label>
              <input 
                type="text" 
                placeholder="yyyy-mm-dd or dd-mm-yyyy" 
                value={filters.dateTo}
                onChange={(e) => setFilters({ dateTo: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-health-primary focus:border-transparent"
                data-testid="date-to-input"
              />
            </div>
          </div>
          <div className="flex space-x-2">
            <Button
              variant={!filters.dateFrom && !filters.dateTo ? "default" : "outline"}
              size="sm"
              onClick={() => handleDateRangeQuick('all')}
              data-testid="date-range-all"
            >
              All
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleDateRangeQuick('30d')}
              data-testid="date-range-30d"
            >
              30d
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleDateRangeQuick('90d')}
              data-testid="date-range-90d"
            >
              90d
            </Button>
          </div>
          <div className="text-xs text-gray-500" data-testid="data-window">
            Data window: 2025-08-01 → 2026-03-31
          </div>
        </div>
      </div>
      
      {/* Results Summary */}
      <div className="flex items-center justify-between" data-testid="results-summary">
        <p className="text-sm text-gray-600">
          Showing <span className="font-semibold text-gray-900" data-testid="filtered-count">
            {filteredMessages.length}
          </span> message(s)
        </p>
        <Button
          variant="outline"
          onClick={handleSummarizeFiltered}
          className="px-4 py-2 text-sm font-medium text-health-primary bg-health-primary/10 hover:bg-health-primary/20"
          data-testid="summarize-filtered"
        >
          <Sparkles className="w-4 h-4 mr-2" />
          Summarize Current Filters
        </Button>
      </div>
      
      {/* Timeline Messages */}
      <div className="space-y-4" data-testid="timeline-messages">
        {filteredMessages.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-200" data-testid="empty-state">
            <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No messages found</h3>
            <p className="text-gray-500 mb-4">Try adjusting your filters or broadening the date range.</p>
            <Button
              variant="outline"
              onClick={resetFilters}
              className="px-4 py-2 text-sm font-medium text-health-primary bg-health-primary/10 hover:bg-health-primary/20"
              data-testid="reset-filters-empty"
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          filteredMessages.map((message) => (
            <TimelineMessage key={message.id} message={message} />
          ))
        )}
      </div>
    </div>
  );
}
