import { Bot } from 'lucide-react';

export function TypingIndicator() {
  return (
    <div className="flex gap-4 animate-slide-in-left" data-testid="typing-indicator">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center glow-primary">
        <Bot className="w-5 h-5 text-primary" />
      </div>

      <div className="bg-card/50 border-2 border-primary/50 backdrop-blur-sm px-6 py-4 rounded-md max-w-3xl">
        <div className="flex gap-2 items-center">
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce-dot" />
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce-dot" style={{ animationDelay: '0.2s' }} />
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce-dot" style={{ animationDelay: '0.4s' }} />
        </div>
      </div>
    </div>
  );
}
