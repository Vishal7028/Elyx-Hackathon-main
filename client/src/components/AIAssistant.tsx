import { useState, useEffect, useRef } from 'react';
import { Bot, X, Send, Calendar, TrendingUp, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useHealthStore } from '../store/healthStore';
import { useAI } from '../hooks/useAI';

export function AIAssistant() {
  const { aiAssistantOpen, toggleAIAssistant } = useHealthStore();
  const { aiStatus, chatMessages, isTyping, sendMessage, generateSummary } = useAI();
  const [inputValue, setInputValue] = useState('');
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    // Scroll to bottom when new messages arrive
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [chatMessages, isTyping]);
  
  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;
    
    await sendMessage(inputValue);
    setInputValue('');
  };
  
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };
  
  const handleQuickSummary = async (period: number) => {
    const summary = await generateSummary(period);
    await sendMessage(`Summarize last ${period} days`);
  };
  
  const getStatusColor = () => {
    switch (aiStatus) {
      case 'loading': return 'text-yellow-700';
      case 'ready': return 'text-green-700';
      case 'error': return 'text-red-700';
      default: return 'text-gray-700';
    }
  };
  
  const getStatusText = () => {
    switch (aiStatus) {
      case 'loading': return 'AI model loading... This may take a minute';
      case 'ready': return 'AI ready to assist';
      case 'error': return 'AI temporarily unavailable';
      default: return 'AI status unknown';
    }
  };
  
  if (!aiAssistantOpen) return null;
  
  return (
    <aside 
      className="fixed right-0 top-0 h-full w-96 bg-white border-l border-gray-200 shadow-lg z-50 flex flex-col"
      data-testid="ai-assistant-panel"
    >
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Bot className="w-5 h-5 text-health-primary" />
            <h2 className="text-lg font-semibold text-gray-900" data-testid="ai-assistant-title">
              AI Assistant
            </h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleAIAssistant}
            className="p-1 text-gray-400 hover:text-gray-600 rounded"
            data-testid="close-ai-assistant"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
        <div className="mt-2">
          <div className="flex items-center space-x-2 text-xs">
            <div className={`w-2 h-2 rounded-full ${
              aiStatus === 'loading' ? 'bg-yellow-400 animate-pulse' :
              aiStatus === 'ready' ? 'bg-green-400' :
              'bg-red-400'
            }`} />
            <span className={getStatusColor()} data-testid="ai-status-text">
              {getStatusText()}
            </span>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <ScrollArea className="flex-1 p-6" ref={scrollAreaRef} data-testid="chat-messages">
        <div className="space-y-4">
          {chatMessages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start space-x-3 ${
                message.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
              data-testid={`message-${message.role}-${message.id}`}
            >
              {message.role === 'assistant' && (
                <div className="w-8 h-8 bg-health-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-white" />
                </div>
              )}
              
              <div
                className={`max-w-xs rounded-lg p-3 ${
                  message.role === 'user'
                    ? 'bg-health-primary text-white'
                    : 'bg-gray-50 text-gray-700'
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              </div>
              
              {message.role === 'user' && (
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-4 h-4 text-gray-600" />
                </div>
              )}
            </div>
          ))}
          
          {/* Typing indicator */}
          {isTyping && (
            <div className="flex items-start space-x-3" data-testid="typing-indicator">
              <div className="w-8 h-8 bg-health-primary rounded-full flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                </div>
              </div>
            </div>
          )}
          
          {/* Quick Actions */}
          {chatMessages.length === 1 && (
            <div className="space-y-2" data-testid="quick-actions">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuickSummary(30)}
                className="w-full justify-start text-left text-sm bg-health-primary/5 hover:bg-health-primary/10 border-health-primary/20"
                data-testid="quick-summary-30d"
              >
                <Calendar className="w-4 h-4 mr-2 text-health-primary" />
                Summarize last 30 days
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuickSummary(90)}
                className="w-full justify-start text-left text-sm bg-gray-50 hover:bg-gray-100 border-gray-200"
                data-testid="quick-summary-90d"
              >
                <TrendingUp className="w-4 h-4 mr-2 text-gray-600" />
                Analyze health trends
              </Button>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="p-6 border-t border-gray-200" data-testid="chat-input-area">
        <div className="flex space-x-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about Rohan's health journey..."
            className="flex-1 text-sm"
            disabled={isTyping}
            data-testid="chat-input"
          />
          <Button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isTyping}
            className="bg-health-primary hover:bg-health-primary-dark"
            data-testid="send-message"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
        
        {/* Lightweight Mode Notice */}
        {aiStatus === 'loading' && (
          <div className="mt-3 flex items-center justify-between text-xs">
            <span className="text-gray-600">Running in lightweight mode while AI loads</span>
          </div>
        )}
      </div>
    </aside>
  );
}
