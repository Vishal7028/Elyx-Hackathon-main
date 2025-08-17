import { FileText } from 'lucide-react';
import { DecisionCard } from '../components/DecisionCard';
import { useHealthData } from '../hooks/useHealthData';

export function Decisions() {
  const { decisions, isLoading } = useHealthData();
  
  if (isLoading) {
    return (
      <div className="space-y-6" data-testid="decisions-loading">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Health Decisions</h1>
        </div>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="animate-pulse">
                <div className="h-6 bg-gray-200 rounded mb-4 w-1/2"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  
  return (
    <div className="space-y-6" data-testid="decisions-page">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900" data-testid="decisions-title">
          Health Decisions
        </h1>
        <p className="text-sm text-gray-600">
          <span className="font-semibold text-gray-900" data-testid="decisions-count">
            {decisions.length}
          </span> decisions tracked
        </p>
      </div>
      
      {decisions.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200" data-testid="no-decisions">
          <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Decisions Found</h3>
          <p className="text-gray-500">Health decisions will appear here as they are made.</p>
        </div>
      ) : (
        <div className="space-y-4" data-testid="decisions-list">
          {decisions.map((decision) => (
            <DecisionCard key={decision.id} decision={decision} />
          ))}
        </div>
      )}
    </div>
  );
}
