import { useState, useEffect, useRef } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { type Message } from '@shared/schema';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import { RippleEffect } from '@/components/RippleEffect';
import { MagneticElements } from '@/components/MagneticElements';
import { MessageBubble } from '@/components/MessageBubble';
import { TypingIndicator } from '@/components/TypingIndicator';
import { WelcomeState } from '@/components/WelcomeState';
import { ChatInput } from '@/components/ChatInput';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Sparkles } from 'lucide-react';
import { apiRequest, queryClient } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

export default function ChatPage() {
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const { data: messages = [], isLoading } = useQuery<Message[]>({
    queryKey: ['/api/messages'],
  });

  const sendMessageMutation = useMutation({
    mutationFn: async (content: string) => {
      const response = await apiRequest('POST', '/api/chat', { content });
      return response;
    },
    onMutate: () => {
      setIsTyping(true);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/messages'] });
      setIsTyping(false);
    },
    onError: (error: Error) => {
      setIsTyping(false);
      toast({
        title: 'Erro ao enviar mensagem',
        description: error.message || 'Tente novamente',
        variant: 'destructive',
      });
    },
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = (content: string) => {
    sendMessageMutation.mutate(content);
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <AnimatedBackground />
      <RippleEffect />
      <MagneticElements />

      <header className="fixed top-0 inset-x-0 z-10 h-20 border-b border-primary/30 bg-background/80 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-primary">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Amazing IA
              </h1>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Assistente Virtual</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 glow-green animate-glow-pulse" />
              <span className="text-sm text-muted-foreground">Online</span>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto pt-20 pb-32">
        <div className="max-w-5xl mx-auto px-6 py-8">
          {isLoading ? (
            <div className="flex items-center justify-center h-full">
              <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin glow-primary" />
            </div>
          ) : messages.length === 0 ? (
            <WelcomeState onSuggestionClick={handleSendMessage} />
          ) : (
            <div className="flex flex-col gap-8">
              {messages.map((message) => (
                <MessageBubble key={message.id} message={message} />
              ))}
              {isTyping && <TypingIndicator />}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </main>

      <ChatInput
        onSendMessage={handleSendMessage}
        disabled={sendMessageMutation.isPending}
      />
    </div>
  );
}
