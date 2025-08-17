import { create } from 'zustand';
import { HealthStore, FilterState, HealthMetrics, HealthDecision } from '../types/health';
import { Message, MemberProfile, TravelWindow, PillarTag } from '@shared/schema';
import { parseDate, isDateInRange } from '../utils/dateUtils';

const initialFilters: FilterState = {
  query: '',
  pillars: [],
  dateFrom: '',
  dateTo: '',
  memberInitiated: null,
};

const mockHealthMetrics: HealthMetrics = {
  hrv: {
    current: 42.3,
    trend: 12,
    data: [
      { date: '2025-08-01', value: 38.5 },
      { date: '2025-08-15', value: 40.2 },
      { date: '2025-09-01', value: 41.8 },
      { date: '2025-09-15', value: 42.3 },
    ],
  },
  sleep: {
    current: 78,
    trend: 8,
    data: [
      { date: '2025-08-01', value: 72 },
      { date: '2025-08-15', value: 74 },
      { date: '2025-09-01', value: 76 },
      { date: '2025-09-15', value: 78 },
    ],
  },
  apoB: {
    current: 95,
    trend: -18,
    data: [
      { date: '2025-08-01', value: 116 },
      { date: '2025-08-15', value: 108 },
      { date: '2025-09-01', value: 102 },
      { date: '2025-09-15', value: 95 },
    ],
  },
};

export const useHealthStore = create<HealthStore>((set, get) => ({
  // Data
  memberProfile: null,
  messages: [],
  travelWindows: [],
  healthMetrics: mockHealthMetrics,
  decisions: [],
  latestAdherence: 87,
  
  // UI State
  currentPage: 'dashboard',
  aiAssistantOpen: false,
  aiStatus: 'loading',
  isLoading: false,
  error: null,
  
  // Filters
  filters: initialFilters,
  filteredMessages: [],
  
  // AI Chat
  chatMessages: [
    {
      id: 'welcome',
      role: 'assistant',
      content: "Hi! I can help you understand Rohan's health journey. Ask me questions about his progress, or use the quick actions below.",
      timestamp: new Date(),
    }
  ],
  isTyping: false,
  
  // Actions
  setCurrentPage: (page) => set({ currentPage: page }),
  
  toggleAIAssistant: () => set((state) => ({ aiAssistantOpen: !state.aiAssistantOpen })),
  
  setAIStatus: (status) => set({ aiStatus: status }),
  
  setFilters: (newFilters) => {
    set((state) => {
      const updatedFilters = { ...state.filters, ...newFilters };
      const filteredMessages = filterMessages(state.messages, updatedFilters);
      return {
        filters: updatedFilters,
        filteredMessages,
      };
    });
  },
  
  resetFilters: () => {
    set((state) => ({
      filters: initialFilters,
      filteredMessages: state.messages,
    }));
  },
  
  addChatMessage: (message) => {
    set((state) => ({
      chatMessages: [...state.chatMessages, message],
    }));
  },
  
  setIsTyping: (typing) => set({ isTyping: typing }),
  
  loadHealthData: async () => {
    set({ isLoading: true, error: null });
    try {
      // Load from the JSON file in public/data directory
      const response = await fetch('/data/elyx_8months.json');
      if (!response.ok) {
        throw new Error(`Failed to load health data: ${response.status}`);
      }
      
      const healthData = await response.json();
      
      // Extract decisions from messages
      const decisions = extractDecisions(healthData.messages || []);
      
      // Convert monthly signals to health metrics
      const realHealthMetrics = convertSignalsToMetrics(healthData.monthly_signals || []);
      
      // Get latest adherence from monthly metrics
      const monthlyMetrics = healthData.monthly_metrics || [];
      const latestMetrics = monthlyMetrics.length > 0 ? 
        monthlyMetrics[monthlyMetrics.length - 1] : null;
      
      set({
        memberProfile: healthData.member_profile,
        messages: healthData.messages || [],
        travelWindows: healthData.travel_windows || [],
        decisions,
        healthMetrics: realHealthMetrics,
        latestAdherence: latestMetrics?.adherence_percent || 87,
        filteredMessages: healthData.messages || [],
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to load health data',
        isLoading: false,
      });
    }
  },
  
  generateSummary: async (period = 30) => {
    const { aiStatus } = get();
    if (aiStatus !== 'ready') {
      // Lightweight fallback
      return `Summary for the last ${period} days: Based on recent messages, Rohan has been maintaining a consistent Zone 2 cardio routine, working on sleep optimization with caffeine timing adjustments, and following travel protocols during business trips. Health metrics show steady improvement across HRV and sleep scores.`;
    }
    
    // TODO: Implement actual web-llm summary generation
    return `AI-powered summary for the last ${period} days: Rohan's health journey shows excellent adherence to the prescribed protocols. HRV has improved 12% with stable autonomic function. Sleep quality enhanced through refined caffeine timing (cutoff moved to 1 PM) and consistent bedtime routines. Zone 2 cardio progression from 20 to 45 minutes demonstrates cardiovascular adaptation. Travel protocols have been effectively implemented across 9 international trips, maintaining circadian rhythm stability. Key areas of focus: continued ApoB reduction through Mediterranean diet emphasis and omega-3 supplementation.`;
  },
  
  explainDecision: async (decisionId: string) => {
    const { aiStatus, decisions } = get();
    const decision = decisions.find(d => d.id === decisionId);
    
    if (!decision) return 'Decision not found';
    
    if (aiStatus !== 'ready') {
      // Return basic explanation
      return decision.explanation?.basic?.join('\n') || 'No explanation available';
    }
    
    // TODO: Implement actual web-llm explanation generation
    return decision.explanation?.ai?.join('\n') || 'AI explanation not available';
  },
}));

function filterMessages(messages: Message[], filters: FilterState): Message[] {
  return messages.filter(message => {
    // Query filter
    if (filters.query) {
      const query = filters.query.toLowerCase();
      if (!message.message.toLowerCase().includes(query) &&
          !message.sender.toLowerCase().includes(query)) {
        return false;
      }
    }
    
    // Pillar filters
    if (filters.pillars.length > 0) {
      if (!message.pillar_tags.some(tag => filters.pillars.includes(tag as PillarTag))) {
        return false;
      }
    }
    
    // Date filters
    if (filters.dateFrom || filters.dateTo) {
      const messageDate = parseDate(message.timestamp);
      if (!messageDate) return false;
      
      if (filters.dateFrom) {
        const fromDate = parseDate(filters.dateFrom);
        if (fromDate && messageDate < fromDate) return false;
      }
      
      if (filters.dateTo) {
        const toDate = parseDate(filters.dateTo);
        if (toDate && messageDate > toDate) return false;
      }
    }
    
    // Member initiated filter
    if (filters.memberInitiated !== null) {
      if (message.member_initiated !== filters.memberInitiated) {
        return false;
      }
    }
    
    return true;
  });
}

function extractDecisions(messages: Message[]): HealthDecision[] {
  const decisionsMap = new Map<string, HealthDecision>();
  
  messages.forEach(message => {
    if (message.related_decisions?.length > 0) {
      message.related_decisions.forEach(decisionId => {
        if (!decisionsMap.has(decisionId)) {
          // Create decision based on message context
          const decision: HealthDecision = {
            id: decisionId,
            title: inferDecisionTitle(message),
            date: message.timestamp.split('T')[0],
            pillars: message.pillar_tags as PillarTag[],
            relatedMessages: [message.id],
            explanation: {
              basic: [
                `Decision initiated from message: ${message.sender} (${message.sender_role})`,
                `Context: ${message.message}`,
                `Date: ${message.timestamp.split('T')[0]}`,
              ],
            },
          };
          decisionsMap.set(decisionId, decision);
        } else {
          // Add to existing decision
          const existing = decisionsMap.get(decisionId)!;
          existing.relatedMessages.push(message.id);
        }
      });
    }
  });
  
  return Array.from(decisionsMap.values());
}

function inferDecisionTitle(message: Message): string {
  const content = message.message.toLowerCase();
  
  if (content.includes('blood') || content.includes('phlebotomist') || content.includes('panel')) {
    return 'Start comprehensive baseline testing';
  }
  if (content.includes('zone 2') || content.includes('cardio')) {
    return 'Implement Zone 2 cardio protocol';
  }
  if (content.includes('caffeine') || content.includes('sleep')) {
    return 'Optimize caffeine timing for sleep';
  }
  if (content.includes('travel') || content.includes('jet-lag')) {
    return 'Apply travel wellness protocol';
  }
  if (content.includes('nutrition') || content.includes('mediterranean')) {
    return 'Implement Mediterranean diet protocol';
  }
  
  return `Health decision from ${message.sender}`;
}

function convertSignalsToMetrics(monthlySignals: any[]): HealthMetrics {
  if (!monthlySignals || monthlySignals.length === 0) {
    return mockHealthMetrics; // Fallback to mock data if no signals
  }

  // Sort by month to get chronological order
  const sortedSignals = [...monthlySignals].sort((a, b) => a.month.localeCompare(b.month));
  
  // Get the latest values
  const latest = sortedSignals[sortedSignals.length - 1];
  const earliest = sortedSignals[0];
  
  // Calculate trends (percentage change from earliest to latest)
  const hrvTrend = earliest.hrv_median_ms ? 
    ((latest.hrv_median_ms - earliest.hrv_median_ms) / earliest.hrv_median_ms * 100) : 0;
  const sleepTrend = earliest.sleep_score_avg ? 
    ((latest.sleep_score_avg - earliest.sleep_score_avg) / earliest.sleep_score_avg * 100) : 0;
  const apoBTrend = earliest.apoB_mg_dL ? 
    ((latest.apoB_mg_dL - earliest.apoB_mg_dL) / earliest.apoB_mg_dL * 100) : 0;
  
  return {
    hrv: {
      current: latest.hrv_median_ms,
      trend: Math.round(hrvTrend * 10) / 10, // Round to 1 decimal
      data: sortedSignals.map(signal => ({
        date: signal.month,
        value: signal.hrv_median_ms,
      })),
    },
    sleep: {
      current: latest.sleep_score_avg,
      trend: Math.round(sleepTrend * 10) / 10,
      data: sortedSignals.map(signal => ({
        date: signal.month,
        value: signal.sleep_score_avg,
      })),
    },
    apoB: {
      current: latest.apoB_mg_dL,
      trend: Math.round(apoBTrend * 10) / 10,
      data: sortedSignals.map(signal => ({
        date: signal.month,
        value: signal.apoB_mg_dL,
      })),
    },
  };
}
