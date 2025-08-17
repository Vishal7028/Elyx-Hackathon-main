import { useEffect } from 'react';
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { Header } from './components/Header';
import { AIAssistant } from './components/AIAssistant';
import { Dashboard } from './pages/Dashboard';
import { Timeline } from './pages/Timeline';
import { Decisions } from './pages/Decisions';

import { useHealthStore } from './store/healthStore';

function App() {
  const { currentPage, loadHealthData } = useHealthStore();
  
  useEffect(() => {
    loadHealthData();
  }, [loadHealthData]);
  
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'timeline':
        return <Timeline />;
      case 'decisions':
        return <Decisions />;
      default:
        return <Dashboard />;
    }
  };
  
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-gray-50" data-testid="app-container">
          <Header />
          
          <div className="flex">
            {/* Main Content */}
            <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              {renderCurrentPage()}
            </main>
            
            {/* AI Assistant Panel */}
            <AIAssistant />
          </div>
        </div>
        
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
