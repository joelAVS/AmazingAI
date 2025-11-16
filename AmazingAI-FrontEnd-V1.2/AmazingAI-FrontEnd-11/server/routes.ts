import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertMessageSchema } from "@shared/schema";
import { z } from "zod";

const OLLAMA_URL =  "http://localhost:11434";
const OLLAMA_MODEL = "gemma3:12b";

interface OllamaMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

async function generateOllamaResponse(messages: OllamaMessage[]): Promise<string> {
  try {
    console.log(`Conectando ao Ollama: ${OLLAMA_URL}/api/generate`);
    console.log(`Modelo: ${OLLAMA_MODEL}`);

    // Monta o prompt com o histórico de mensagens
    const prompt = messages.map(msg => {
      const prefix = msg.role === "user" ? "User" : "Assistant";
      return `${prefix}: ${msg.content}`;
    }).join("\n\n");

    const requestBody = {
      model: OLLAMA_MODEL,
      prompt: prompt + "\n\nAssistant:",
      stream: false,
    };

    console.log("Request body:", JSON.stringify(requestBody, null, 2));

    const response = await fetch(`${OLLAMA_URL}/api/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });

    console.log("Response status:", response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Ollama error response:", errorText);
      throw new Error(`Ollama API error: ${response.status} ${response.statusText} - ${errorText}`);
    }

    const data = await response.json();
    console.log("Ollama response:", data);
    return data.response || "Desculpe, não consegui gerar uma resposta.";
  } catch (error) {
    console.error("Erro completo ao conectar com Ollama:", error);
    throw new Error("Não foi possível conectar com o Ollama. Verifique se está rodando.");
  }
}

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

      // Salva mensagem do usuário
      const userMessage = await storage.addMessage({
        role: "user",
        content,
      });

      // Busca histórico de mensagens para contexto
      const allMessages = await storage.getMessages();

      // Converte para formato Ollama (pega últimas 10 mensagens para não sobrecarregar)
      const ollamaMessages: OllamaMessage[] = allMessages
        .slice(-10)
        .map(msg => ({
          role: msg.role as "user" | "assistant",
          content: msg.content,
        }));

      // Gera resposta usando Ollama
      const aiResponseContent = await generateOllamaResponse(ollamaMessages);

      // Salva resposta da IA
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
        console.error("Erro no chat:", error);
        res.status(500).json({
          error: error instanceof Error ? error.message : "Erro ao processar mensagem"
        });
      }
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
