import { useEffect } from 'react';
import { useHealthStore } from '../store/healthStore';

export function useHealthData() {
  const store = useHealthStore();
  
  useEffect(() => {
    store.loadHealthData();
  }, []);
  
  return {
    memberProfile: store.memberProfile,
    messages: store.messages,
    travelWindows: store.travelWindows,
    healthMetrics: store.healthMetrics,
    decisions: store.decisions,
    filteredMessages: store.filteredMessages,
    isLoading: store.isLoading,
    error: store.error,
    filters: store.filters,
    setFilters: store.setFilters,
    resetFilters: store.resetFilters,
  };
}
