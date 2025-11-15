# Amazing IA - Interface de Chat Futurista

## Visão Geral
Interface de chat com IA futurista com visual cyberpunk neon. Design imersivo com cores vibrantes (roxo, cyan, magenta, verde limão), efeitos de cursor trail com partículas neon, e animações suaves.

## Arquitetura do Projeto

### Frontend (React + TypeScript)
- **Página Principal**: `/` - Interface de chat com IA
- **Componentes**:
  - `CursorTrail` - Efeito de partículas neon seguindo o cursor
  - `AnimatedBackground` - Fundo com gradientes animados e grid neon
  - `MessageBubble` - Bolhas de mensagem estilizadas (AI e usuário)
  - `TypingIndicator` - Indicador de digitação com dots animados
  - `WelcomeState` - Tela inicial com sugestões de prompts
  - `ChatInput` - Área de input com bordas neon brilhantes

### Backend (Express + TypeScript)
- **API Endpoints**:
  - `GET /api/messages` - Retorna todas as mensagens
  - `POST /api/chat` - Envia mensagem e recebe resposta da IA
- **Storage**: In-memory (MemStorage)

### Esquema de Dados
```typescript
Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}
```

## Design System

### Paleta de Cores Neon
- **Primary (Roxo/Violeta)**: `hsl(280, 100%, 60-65%)` - Cor principal, bordas, glows
- **Accent (Cyan)**: `hsl(180, 100%, 50-55%)` - Mensagens do usuário, destaques
- **Secondary (Magenta)**: `hsl(320, 100%, 60-65%)` - Acentos secundários
- **Green (Verde Limão)**: `hsl(120, 100%, 50-55%)` - Status online, efeitos especiais
- **Background**: `hsl(240, 8%, 8-12%)` - Fundo escuro para contraste

### Tipografia
- **Principal**: Space Grotesk (geométrica, tech-forward)
- **Secundária**: JetBrains Mono (código e mensagens)
- **Terciária**: Inter (texto auxiliar)

### Efeitos Visuais
1. **Cursor Trail**: Partículas neon que seguem o mouse com fade suave
2. **Glow Effects**: Box-shadows neon em elementos interativos
3. **Animações**: Slide-in para mensagens, float para elementos decorativos
4. **Background**: Gradiente animado com grid e orbes flutuantes
5. **Hover States**: Scale transform e intensificação do glow

## Funcionalidades Implementadas
- ✅ Interface de chat funcional
- ✅ Efeito de cursor trail com partículas neon
- ✅ Background animado com gradientes
- ✅ Mensagens estilizadas com glows
- ✅ Indicador de digitação
- ✅ Estado de boas-vindas com sugestões
- ✅ Input com auto-expansão e bordas neon
- ✅ Animações suaves e transições
- ✅ Design responsivo

## Próximos Passos
- Integrar API de IA real (OpenAI, Anthropic, etc.)
- Adicionar persistência de dados (PostgreSQL)
- Implementar histórico de conversas
- Adicionar efeitos de cursor adicionais (ripple, magnetic)
- Implementar modo claro/escuro

## Tecnologias Utilizadas
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion (animações)
- TanStack Query (gerenciamento de estado)
- Express.js (backend)
- Wouter (roteamento)
- Shadcn UI (componentes base)
