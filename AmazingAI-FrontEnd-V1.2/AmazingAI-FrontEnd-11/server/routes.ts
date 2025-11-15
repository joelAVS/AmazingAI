import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertMessageSchema } from "@shared/schema";
import { z } from "zod";

const aiResponses = [
  "Essa é uma excelente pergunta! Deixe-me pensar sobre isso...",
  "Interessante! Vou analisar isso de uma perspectiva diferente.",
  "Baseado no que você me disse, eu sugeriria considerar os seguintes pontos...",
  "Ótima observação! Isso me faz lembrar de alguns conceitos importantes.",
  "Vou te dar uma resposta detalhada sobre isso. Primeiro, é importante entender que...",
  "Posso ajudar com isso! Aqui está o que eu penso:",
  "Essa é uma questão fascinante! Vamos explorar juntos.",
  "Entendo sua dúvida. Deixe-me explicar de forma clara e objetiva.",
  "Perfeito! Tenho algumas ideias interessantes sobre isso.",
  "Claro! Vou te mostrar uma abordagem prática para resolver isso.",
];

const generateAIResponse = (userMessage: string): string => {
  const baseResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)];
  
  const keywords = {
    'como': 'Para fazer isso, você pode seguir estes passos...',
    'por que': 'A razão principal é que...',
    'quando': 'O momento ideal seria...',
    'onde': 'O melhor lugar para isso é...',
    'o que': 'Basicamente, trata-se de...',
    'quem': 'Geralmente, as pessoas envolvidas são...',
  };

  const lowerMessage = userMessage.toLowerCase();
  for (const [key, value] of Object.entries(keywords)) {
    if (lowerMessage.includes(key)) {
      return `${baseResponse}\n\n${value} Além disso, é importante considerar o contexto específico da sua situação.`;
    }
  }

  return `${baseResponse}\n\nÉ um prazer conversar com você! Estou aqui para ajudar no que precisar. Se tiver mais perguntas, fique à vontade para perguntar!`;
};

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/messages", async (_req, res) => {
    try {
      const messages = await storage.getMessages();
      res.json(messages);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar mensagens" });
    }
  });

  app.post("/api/chat", async (req, res) => {
    try {
      const chatSchema = z.object({
        content: z.string().min(1),
      });

      const { content } = chatSchema.parse(req.body);

      const userMessage = await storage.addMessage({
        role: "user",
        content,
      });

      await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 1200));

      const aiResponseContent = generateAIResponse(content);
      const aiMessage = await storage.addMessage({
        role: "assistant",
        content: aiResponseContent,
      });

      res.json({
        userMessage,
        aiMessage,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Conteúdo inválido" });
      } else {
        res.status(500).json({ error: "Erro ao processar mensagem" });
      }
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
