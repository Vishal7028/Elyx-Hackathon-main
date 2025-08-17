import { useState } from 'react';
import { Calendar, Lightbulb, Bot, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { HealthDecision, PillarTag } from '../types/health';
import { useAI } from '../hooks/useAI';

const PILLAR_COLORS: Record<PillarTag, string> = {
  'Autonomic': 'bg-blue-100 text-blue-700',
  'Sleep': 'bg-purple-100 text-purple-700',
  'Nutrition': 'bg-green-100 text-green-700',
  'Cardio': 'bg-red-100 text-red-700',
  'Metabolic': 'bg-yellow-100 text-yellow-700',
  'Movement': 'bg-indigo-100 text-indigo-700',
  'Program': 'bg-pink-100 text-pink-700',
  'Logistics': 'bg-gray-100 text-gray-700',
};

interface DecisionCardProps {
  decision: HealthDecision;
}

export function DecisionCard({ decision }: DecisionCardProps) {
  const [showAIExplanation, setShowAIExplanation] = useState(false);
  const [isExplaining, setIsExplaining] = useState(false);
  const [aiExplanation, setAiExplanation] = useState<string | null>(null);
  
  const { aiStatus, explainDecision } = useAI();
  
  const handleExplainDecision = async () => {
    if (showAIExplanation && aiExplanation) {
      // Toggle off
      setShowAIExplanation(false);
      return;
    }
    
    setIsExplaining(true);
    
    try {
      if (aiStatus === 'ready') {
        // Use AI explanation
        const explanation = await explainDecision(decision.id);
        setAiExplanation(explanation);
        setShowAIExplanation(true);
      } else {
        // Show basic explanation immediately
        setShowAIExplanation(true);
      }
    } catch (error) {
      console.error('Failed to explain decision:', error);
    } finally {
      setIsExplaining(false);
    }
  };
  
  const handleRegenerateWithAI = async () => {
    if (aiStatus !== 'ready') return;
    
    setIsExplaining(true);
    
    try {
      const explanation = await explainDecision(decision.id);
      setAiExplanation(explanation);
    } catch (error) {
      console.error('Failed to regenerate explanation:', error);
    } finally {
      setIsExplaining(false);
    }
  };
  
  return (
    <div 
      className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
      data-testid={`decision-card-${decision.id}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <h3 className="text-lg font-semibold text-gray-900" data-testid="decision-title">
              {decision.title}
            </h3>
            <div className="flex items-center space-x-1 text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
              <Calendar className="w-3 h-3" />
              <span data-testid="decision-date">{decision.date}</span>
            </div>
          </div>
          
          {/* Pillar Tags */}
          {decision.pillars.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4" data-testid="decision-pillars">
              {decision.pillars.map((pillar) => (
                <Badge
                  key={pillar}
                  variant="secondary"
                  className={`text-xs ${PILLAR_COLORS[pillar] || 'bg-gray-100 text-gray-700'}`}
                  data-testid={`decision-pillar-${pillar.toLowerCase()}`}
                >
                  {pillar}
                </Badge>
              ))}
            </div>
          )}
          
          {/* Basic Explanation */}
          {!showAIExplanation && decision.explanation?.basic && (
            <div className="bg-gray-50 rounded-lg p-4 mb-4" data-testid="basic-explanation">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Quick Explanation:</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                {decision.explanation.basic.map((item, index) => (
                  <li key={index} data-testid={`basic-explanation-${index}`}>
                    • {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          {/* AI Enhanced Explanation */}
          {showAIExplanation && (
            <div className="bg-blue-50 rounded-lg p-4 mb-4" data-testid="ai-explanation">
              <div className="flex items-center space-x-2 mb-2">
                <Bot className="w-4 h-4 text-health-primary" />
                <h4 className="text-sm font-medium text-health-primary">
                  {aiStatus === 'ready' ? 'AI Analysis:' : 'Enhanced Analysis:'}
                </h4>
              </div>
              <div className="text-sm text-gray-700" data-testid="ai-explanation-content">
                {aiExplanation ? (
                  <div className="whitespace-pre-wrap">{aiExplanation}</div>
                ) : decision.explanation?.ai ? (
                  <ul className="space-y-1">
                    {decision.explanation.ai.map((item, index) => (
                      <li key={index} data-testid={`ai-explanation-${index}`}>
                        • {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div>Enhanced explanation will be available when AI is ready.</div>
                )}
              </div>
            </div>
          )}
        </div>
        
        <div className="flex flex-col space-y-2 ml-4">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExplainDecision}
            disabled={isExplaining}
            className="px-3 py-1 text-xs font-medium text-health-primary bg-health-primary/10 hover:bg-health-primary/20 border-health-primary/20"
            data-testid={`explain-decision-${decision.id}`}
          >
            {isExplaining ? (
              <RefreshCw className="w-3 h-3 mr-1 animate-spin" />
            ) : (
              <Lightbulb className="w-3 h-3 mr-1" />
            )}
            {showAIExplanation ? 'Hide' : 'Explain'}
          </Button>
          
          {showAIExplanation && aiStatus === 'ready' && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleRegenerateWithAI}
              disabled={isExplaining}
              className="px-3 py-1 text-xs font-medium text-gray-600 bg-gray-100 hover:bg-gray-200"
              data-testid={`regenerate-decision-${decision.id}`}
            >
              {isExplaining ? (
                <RefreshCw className="w-3 h-3 mr-1 animate-spin" />
              ) : (
                <Bot className="w-3 h-3 mr-1" />
              )}
              Regenerate with AI
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
