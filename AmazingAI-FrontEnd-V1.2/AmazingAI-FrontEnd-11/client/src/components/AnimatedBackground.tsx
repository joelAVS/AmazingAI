export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-0 animate-gradient bg-background"
      />

      <div className="absolute inset-0 opacity-40 dark:opacity-30">
        <div
          className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/15 to-accent/20 dark:from-primary/10 dark:via-secondary/8 dark:to-accent/10"
        />
      </div>

      <div className="absolute inset-0 opacity-20 dark:opacity-30">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(168, 85, 247, 0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 255, 255, 0.15) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
            maskImage: 'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)',
          }}
        />
      </div>

      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 dark:bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/30 dark:bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-secondary/30 dark:bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-gradient-to-br from-pink-400/25 to-purple-500/25 dark:from-pink-400/8 dark:to-purple-500/8 rounded-full blur-3xl animate-float" style={{ animationDelay: '0.5s' }} />
      <div className="absolute bottom-1/3 left-1/3 w-72 h-72 bg-gradient-to-tr from-cyan-400/25 to-blue-500/25 dark:from-cyan-400/8 dark:to-blue-500/8 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
      <div className="absolute top-2/3 left-1/4 w-64 h-64 bg-gradient-to-bl from-yellow-300/20 to-orange-400/20 dark:from-yellow-300/6 dark:to-orange-400/6 rounded-full blur-3xl animate-float" style={{ animationDelay: '2.5s' }} />
    </div>
  );
}
