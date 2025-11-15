import { type Message } from '@shared/schema';
import { Bot, User } from 'lucide-react';
import { format } from 'date-fns';

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isAI = message.role === 'assistant';

  return (
    <div
      className={`flex gap-4 ${isAI ? 'animate-slide-in-left' : 'animate-slide-in-right justify-end'}`}
      data-testid={`message-${message.role}-${message.id}`}
    >
      {isAI && (
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center glow-primary">
          <Bot className="w-5 h-5 text-primary" />
        </div>
      )}

      <div
        className={`flex flex-col ${isAI ? 'max-w-3xl' : 'max-w-2xl'}`}
      >
        <div
          className={`
            relative px-6 py-4 rounded-md transition-all duration-300
            ${isAI 
              ? 'bg-card/50 border-2 border-primary/50 hover:border-primary hover:glow-primary backdrop-blur-sm' 
              : 'bg-accent/20 border-2 border-accent/50 hover:border-accent hover:glow-accent backdrop-blur-sm'
            }
          `}
        >
          <p className={`text-base leading-relaxed ${isAI ? 'font-medium' : 'font-normal'}`}>
            {message.content}
          </p>
        </div>
        
        <span className="text-xs text-muted-foreground mt-2 px-2 uppercase tracking-wide">
          {format(new Date(message.timestamp), 'HH:mm:ss')}
        </span>
      </div>

      {!isAI && (
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center glow-accent">
          <User className="w-5 h-5 text-accent" />
        </div>
      )}
    </div>
  );
}
