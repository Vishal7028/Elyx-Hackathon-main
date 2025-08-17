import { MemberProfile, Message, TravelWindow, PillarTag, AIStatus, ChatMessage } from "@shared/schema";

export interface HealthMetrics {
  hrv: {
    current: number;
    trend: number;
    data: Array<{ date: string; value: number }>;
  };
  sleep: {
    current: number;
    trend: number;
    data: Array<{ date: string; value: number }>;
  };
  apoB: {
    current: number;
    trend: number;
    data: Array<{ date: string; value: number }>;
  };
}

export interface HealthDecision {
  id: string;
  title: string;
  date: string;
  pillars: PillarTag[];
  description?: string;
  relatedMessages: string[];
  explanation?: {
    basic: string[];
    ai?: string[];
  };
}

export interface FilterState {
  query: string;
  pillars: PillarTag[];
  dateFrom: string;
  dateTo: string;
  memberInitiated: boolean | null;
}

export interface HealthStore {
  // Data
  memberProfile: MemberProfile | null;
  messages: Message[];
  travelWindows: TravelWindow[];
  healthMetrics: HealthMetrics;
  decisions: HealthDecision[];
  latestAdherence: number;
  
  // UI State
  currentPage: 'dashboard' | 'timeline' | 'decisions';
  aiAssistantOpen: boolean;
  aiStatus: AIStatus;
  isLoading: boolean;
  error: string | null;
  
  // Filters
  filters: FilterState;
  filteredMessages: Message[];
  
  // AI Chat
  chatMessages: ChatMessage[];
  isTyping: boolean;
  
  // Actions
  setCurrentPage: (page: 'dashboard' | 'timeline' | 'decisions') => void;
  toggleAIAssistant: () => void;
  setAIStatus: (status: AIStatus) => void;
  setFilters: (filters: Partial<FilterState>) => void;
  resetFilters: () => void;
  addChatMessage: (message: ChatMessage) => void;
  setIsTyping: (typing: boolean) => void;
  loadHealthData: () => Promise<void>;
  generateSummary: (period?: number) => Promise<string>;
  explainDecision: (decisionId: string) => Promise<string>;
}

export { MemberProfile, Message, TravelWindow, PillarTag, AIStatus, ChatMessage };
