import { Sparkles, Zap, Rocket, Brain } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface WelcomeStateProps {
  onSuggestionClick: (prompt: string) => void;
}

const suggestions = [
  {
    icon: Brain,
    title: 'Explicar um conceito',
    prompt: 'Como funciona inteligência artificial?',
  },
  {
    icon: Zap,
    title: 'Resolver um problema',
    prompt: 'Como melhorar produtividade?',
  },
  {
    icon: Rocket,
    title: 'Criar algo novo',
    prompt: 'Ideias para projeto pessoal',
  },
  {
    icon: Sparkles,
    title: 'Aprender algo',
    prompt: 'Tendências em tecnologia',
  },
];

export function WelcomeState({ onSuggestionClick }: WelcomeStateProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full p-8">
      <div className="text-center mb-12 animate-float">
        <div className="inline-block mb-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center glow-primary animate-glow-pulse">
            <Sparkles className="w-12 h-12 text-white" />
          </div>
        </div>
        
        <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent tracking-tight">
          Amazing IA
        </h1>
        
        <p className="text-xl text-foreground/80 font-light tracking-wide">
          Converse com o futuro. Explore possibilidades infinitas.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-3xl">
        {suggestions.map((suggestion, index) => {
          const Icon = suggestion.icon;
          return (
            <Button
              key={index}
              variant="outline"
              className="h-auto p-6 flex flex-col items-start gap-3 bg-card/30 border-2 border-primary/30 hover:border-primary hover:glow-primary backdrop-blur-sm transition-all duration-300 group"
              onClick={() => onSuggestionClick(suggestion.prompt)}
              data-testid={`suggestion-${index}`}
              data-magnetic="true"
            >
              <div className="w-10 h-10 rounded-md bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-base mb-1">{suggestion.title}</h3>
                <p className="text-sm text-muted-foreground font-light break-words">{suggestion.prompt}</p>
              </div>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
