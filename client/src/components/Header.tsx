import { Heart, Users, MessageSquare, FileText, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useHealthStore } from '../store/healthStore';
import { useHealthData } from '../hooks/useHealthData';

export function Header() {
  const { currentPage, setCurrentPage, aiAssistantOpen, toggleAIAssistant, aiStatus } = useHealthStore();
  const { memberProfile } = useHealthData();
  
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Users },
    { id: 'timeline', label: 'Timeline', icon: MessageSquare },
    { id: 'decisions', label: 'Decisions', icon: FileText },
  ] as const;
  
  const getStatusColor = () => {
    switch (aiStatus) {
      case 'loading': return 'bg-yellow-400 text-yellow-700';
      case 'ready': return 'bg-green-400 text-green-700';
      case 'error': return 'bg-red-400 text-red-700';
      default: return 'bg-gray-400 text-gray-700';
    }
  };
  
  const getStatusText = () => {
    switch (aiStatus) {
      case 'loading': return 'AI Loading';
      case 'ready': return 'AI Ready';
      case 'error': return 'AI Error';
      default: return 'AI Status';
    }
  };
  
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-health-primary rounded-lg flex items-center justify-center">
                <Heart className="w-4 h-4 text-white" data-testid="logo-heart" />
              </div>
              <h1 className="text-xl font-semibold text-gray-900" data-testid="header-title">
                Elyx • <span data-testid="member-name">{memberProfile?.name || 'Loading...'}</span>
              </h1>
            </div>
            
            <nav className="hidden md:flex space-x-8" data-testid="main-navigation">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentPage(item.id)}
                    className={`flex items-center space-x-2 px-1 pb-4 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-health-primary border-b-2 border-health-primary'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                    data-testid={`nav-${item.id}`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* AI Status Indicator */}
            <div 
              className={`flex items-center space-x-2 px-3 py-1 border rounded-full ${
                aiStatus === 'loading' ? 'bg-yellow-50 border-yellow-200' :
                aiStatus === 'ready' ? 'bg-green-50 border-green-200' :
                'bg-red-50 border-red-200'
              }`}
              data-testid="ai-status-indicator"
            >
              <div className={`w-2 h-2 rounded-full ${
                aiStatus === 'loading' ? 'bg-yellow-400 animate-pulse' :
                aiStatus === 'ready' ? 'bg-green-400' :
                'bg-red-400'
              }`} />
              <span className={`text-xs font-medium ${getStatusColor()}`}>
                {getStatusText()}
              </span>
            </div>
            
            {/* AI Assistant Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleAIAssistant}
              className={`p-2 rounded-lg transition-colors ${
                aiAssistantOpen 
                  ? 'text-health-primary bg-health-primary/10' 
                  : 'text-gray-400 hover:text-health-primary hover:bg-gray-100'
              }`}
              data-testid="toggle-ai-assistant"
            >
              <Bot className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
