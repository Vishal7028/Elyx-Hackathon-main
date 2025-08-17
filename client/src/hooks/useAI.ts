import { useEffect } from 'react';
import { useHealthStore } from '../store/healthStore';

export function useAI() {
  const {
    aiStatus,
    setAIStatus,
    chatMessages,
    addChatMessage,
    isTyping,
    setIsTyping,
    generateSummary,
    explainDecision,
  } = useHealthStore();
  
  useEffect(() => {
    // Simulate AI loading - in real implementation, this would initialize web-llm
    const loadAI = async () => {
      try {
        setAIStatus('loading');
        
        // Simulate loading time
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        // TODO: Initialize web-llm here
        // const engine = await CreateMLCEngine("Llama-3.2-3B-Instruct-q4f32_1-MLC");
        
        setAIStatus('ready');
      } catch (error) {
        console.error('Failed to load AI:', error);
        setAIStatus('error');
      }
    };
    
    loadAI();
  }, [setAIStatus]);
  
  const sendMessage = async (content: string) => {
    if (!content.trim()) return;
    
    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      role: 'user' as const,
      content,
      timestamp: new Date(),
    };
    addChatMessage(userMessage);
    
    setIsTyping(true);
    
    try {
      // Generate response
      let response: string;
      
      if (aiStatus === 'ready') {
        // TODO: Use web-llm for actual AI response
        response = await generateAIResponse(content);
      } else {
        // Fallback response
        response = generateFallbackResponse(content);
      }
      
      // Add AI response
      const aiMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant' as const,
        content: response,
        timestamp: new Date(),
      };
      
      setTimeout(() => {
        addChatMessage(aiMessage);
        setIsTyping(false);
      }, 1000);
      
    } catch (error) {
      console.error('Failed to generate response:', error);
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant' as const,
        content: 'I apologize, but I encountered an error processing your request. Please try again.',
        timestamp: new Date(),
      };
      addChatMessage(errorMessage);
      setIsTyping(false);
    }
  };
  
  return {
    aiStatus,
    chatMessages,
    isTyping,
    sendMessage,
    generateSummary,
    explainDecision,
  };
}

async function generateAIResponse(content: string): Promise<string> {
  // TODO: Implement actual web-llm integration
  // This would use the loaded model to generate responses
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  const lowerContent = content.toLowerCase();
  
  if (lowerContent.includes('sleep')) {
    return "Rohan's sleep has shown steady improvement. His sleep score increased from 72 to 78 over the past month. Key factors: earlier caffeine cutoff (moved to 1 PM), consistent bedtime routine, and effective jet-lag protocols during travel. The 3+ hour dinner-to-bedtime window has also contributed to better sleep quality.";
  }
  
  if (lowerContent.includes('hrv') || lowerContent.includes('heart rate')) {
    return "Rohan's HRV has demonstrated excellent improvement, trending up 12% from 38.5ms to 42.3ms. This indicates better autonomic nervous system balance and recovery capacity. The Zone 2 cardio progression from 20 to 45 minutes has been a key contributor to this improvement.";
  }
  
  if (lowerContent.includes('travel')) {
    return "Rohan has successfully managed 9 international trips with consistent application of jet-lag protocols: AM light exposure, post-landing walks, meal timing shifts, and avoiding late dinners. These strategies have maintained circadian rhythm stability throughout his extensive travel schedule.";
  }
  
  if (lowerContent.includes('progress') || lowerContent.includes('summary')) {
    return "Rohan's overall health journey shows excellent adherence and measurable improvements. Key wins: 12% HRV improvement, sleep score increase to 78, ApoB trending down 18%, consistent Zone 2 cardio progression, and successful travel protocol implementation. His proactive engagement and consistent execution of recommendations have been exemplary.";
  }
  
  return "I'd be happy to help you understand more about Rohan's health journey. Feel free to ask about specific metrics, protocols, or trends you'd like to explore further.";
}

function generateFallbackResponse(content: string): string {
  const lowerContent = content.toLowerCase();
  
  if (lowerContent.includes('sleep')) {
    return "Based on the timeline data, Rohan's sleep improvements are linked to caffeine timing adjustments and travel protocols.";
  }
  
  if (lowerContent.includes('hrv') || lowerContent.includes('heart rate')) {
    return "HRV trends show positive improvement correlating with the Zone 2 cardio progression and autonomic optimization protocols.";
  }
  
  if (lowerContent.includes('travel')) {
    return "Travel protocols including AM light exposure and meal timing have been consistently applied across multiple international trips.";
  }
  
  return "I'm currently running in lightweight mode. For more detailed AI analysis, please wait for the full model to load.";
}
