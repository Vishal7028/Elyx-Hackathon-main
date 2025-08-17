import { formatDistanceToNow } from 'date-fns';
import { User, UserCheck, Stethoscope, Users, Calendar, Dumbbell, Apple } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Message, PillarTag } from '../types/health';
import { parseDate } from '../utils/dateUtils';

const ROLE_ICONS = {
  'Member': User,
  'Concierge': UserCheck,
  'Concierge Lead': UserCheck,
  'Medical Strategist': Stethoscope,
  'Performance Scientist': Dumbbell,
  'Nutritionist': Apple,
  'Physiotherapist': Users,
};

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

interface TimelineMessageProps {
  message: Message;
}

export function TimelineMessage({ message }: TimelineMessageProps) {
  const messageDate = parseDate(message.timestamp);
  const timeAgo = messageDate ? formatDistanceToNow(messageDate, { addSuffix: true }) : 'Unknown time';
  
  const RoleIcon = ROLE_ICONS[message.sender_role as keyof typeof ROLE_ICONS] || User;
  
  const getRoleColor = () => {
    if (message.member_initiated) return 'bg-health-primary';
    
    switch (message.sender_role) {
      case 'Medical Strategist': return 'bg-red-500';
      case 'Performance Scientist': return 'bg-blue-500';
      case 'Nutritionist': return 'bg-green-500';
      case 'Physiotherapist': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };
  
  return (
    <div 
      className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
      data-testid={`timeline-message-${message.id}`}
    >
      <div className="flex items-start space-x-4">
        <div className={`w-10 h-10 ${getRoleColor()} rounded-full flex items-center justify-center flex-shrink-0`}>
          <RoleIcon className="w-5 h-5 text-white" />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-sm font-semibold text-gray-900" data-testid="message-sender">
              {message.sender}
            </span>
            <Badge 
              variant="secondary" 
              className="text-xs bg-gray-100 text-gray-600"
              data-testid="message-role"
            >
              {message.sender_role}
            </Badge>
            <span className="text-xs text-gray-500" data-testid="message-time">
              {timeAgo}
            </span>
            {message.member_initiated && (
              <Badge 
                variant="outline" 
                className="text-xs border-health-primary text-health-primary"
                data-testid="member-initiated"
              >
                Member Initiated
              </Badge>
            )}
          </div>
          
          <p className="text-sm text-gray-700 mb-3" data-testid="message-content">
            {message.message}
          </p>
          
          {/* Pillar Tags */}
          {message.pillar_tags.length > 0 && (
            <div className="flex flex-wrap gap-2" data-testid="message-pillars">
              {message.pillar_tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className={`text-xs ${PILLAR_COLORS[tag as PillarTag] || 'bg-gray-100 text-gray-700'}`}
                  data-testid={`pillar-tag-${tag.toLowerCase()}`}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          )}
          
          {/* Related Decisions */}
          {message.related_decisions.length > 0 && (
            <div className="mt-2 text-xs text-gray-500" data-testid="related-decisions">
              <span>Related decisions: {message.related_decisions.join(', ')}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
