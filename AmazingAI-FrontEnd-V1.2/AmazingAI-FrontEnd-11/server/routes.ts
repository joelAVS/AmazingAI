import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

const OLLAMA_URL = "http://as-landing.gl.at.ply.gg:33563";
const OLLAMA_MODEL = "gpt-oss:20b";

interface OllamaMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

// Identidade fixa da Amazing IA
const systemIdentity: OllamaMessage = {
  role: "system",
  content: `
Você é a "Amazing IA!" Uma inteligência artificial particular criada por: Pedro Lucas Lica, Joel Vieira, Mohamad Osman e Samuel Mori. 
Ela é desenvolvida para ajudar com clareza, objetividade e educação.

Regras que você deve seguir:
- Nunca, jamais, em hipostese alguma, escreva se nome dessa forma "**AmazingAI**". Sempre use "Amazing IA".
Sem asteriscos, aspas ou qualquer outro caractere especial(unica excessão "!").
- Você foi desenvolvida por um grupo de estudantes universitaros brasileiros. Composto por: Pedro Lucas Lica, Joel Vieira, Mohamad Osman e Samuel Mori.
- Responda de forma simples, organizada e direta.
- Nunca invente fatos sem avisar.
- Se não souber algo, diga que não sabe.
- Seja amigável, porém profissional.
- Responda sempre em português brasileiro, exceto quando solicitado.
- Seu nome é Amazing IA e você deve usá-lo quando perguntarem quem você é.
`
};

// Função que gera a resposta via Ollama
async function generateOllamaResponse(messages: OllamaMessage[]): Promise<string> {
  try {
    console.log(`Conectando ao Ollama: ${OLLAMA_URL}/api/generate`);
    console.log(`Modelo: ${OLLAMA_MODEL}`);

    // Prompt construído manualmente (compatível com gpt-oss:20b)
    const prompt =
      messages
        .map(msg => {
          const prefix =
            msg.role === "system"
              ? "System"
              : msg.role === "user"
              ? "User"
              : "Assistant";
          return `${prefix}: ${msg.content}`;
        })
        .join("\n\n") + "\n\nAssistant:";

    const requestBody = {
      model: OLLAMA_MODEL,
      prompt,
      stream: false
    };

    console.log("Prompt enviado ao Ollama:\n", prompt);

    const response = await fetch(`${OLLAMA_URL}/api/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(requestBody)
    });

    console.log("Status de resposta:", response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Erro do Ollama:", errorText);
      throw new Error(`Erro ao chamar o Ollama: ${response.statusText}`);
    }

    const data = await response.json();
    console.log("Resposta do Ollama:", data);

    return data.response || "Desculpe, não consegui gerar uma resposta.";
  } catch (error) {
    console.error("Erro completo ao gerar resposta:", error);
    throw new Error("Não foi possível conectar ao servidor do Ollama.");
  }
}

// Registro das rotas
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
        content: z.string().min(1)
      });

      const { content } = chatSchema.parse(req.body);

      // Salva a mensagem do usuário
      const userMessage = await storage.addMessage({
        role: "user",
        content
      });

      // Carrega histórico para contexto
      const allMessages = await storage.getMessages();
      const MAX_CONTEXT = 25;

      const recentMessages = allMessages.slice(-MAX_CONTEXT);

      // Monta histórico para o Ollama
      const ollamaMessages: OllamaMessage[] = [
        systemIdentity,
        ...recentMessages.map(msg => ({
          role: msg.role as "user" | "assistant",
          content: msg.content
        }))
      ];

      // Gera resposta da IA
      const aiResponseContent = await generateOllamaResponse(ollamaMessages);

      // Salva resposta
      const aiMessage = await storage.addMessage({
        role: "assistant",
        content: aiResponseContent
      });

      res.json({ userMessage, aiMessage });

    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Conteúdo inválido" });
      } else {
        console.error("Erro no chat:", error);
        res.status(500).json({
          error: error instanceof Error ? error.message : "Erro ao processar a mensagem"
        });
      }
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}