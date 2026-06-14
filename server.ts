import express from "express";
import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = parseInt(process.env.PORT || "3000", 10);

  app.use(express.json());

  // AI Chat endpoint using @google/genai
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages, context } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        return res.json({
          text: "Hello! I am your ShopSmart AI assistant. It looks like the GEMINI_API_KEY is not configured yet in the environment secrets. However, I can still guide you: We offer high-end headphones starting from $79.95, and you can add them to your cart, proceed to checkout, and complete a trial order! Is there a particular product you are interested in?",
        });
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const conversationHistory = (messages || []).map((msg: any) => ({
        role: msg.role === "user" ? "user" as const : "model" as const,
        parts: [{ text: msg.content }],
      }));

      const systemInstruction = `You are "ShopSmart AI Assistant", a friendly, professional, and knowledgeable AI shopping expert for ShopSmart (a premium B2C e-commerce platform).
Your goals:
1. Help customers find headphones, audio gear, and smart wears.
2. Answer questions about current status: ${JSON.stringify(context || {})}.
3. Provide answers on shipping (Free standard shipping takes 3-5 days, Overnight is available), 30-day returns, and warranties (1 year default).
4. Be concise, polite, helpful, and never make up false codes or unreleased promotions. If requested, write coupon code "SAVE25" for 25% off.
Format text clearly with simple markdown list points if needed. Do not use verbose system logs. Keep responses conversational and objective.`;

      // Use the correct chat send message pattern
      const chat = ai.chats.create({
        model: "gemini-3.5-flash",
        config: {
          systemInstruction,
          temperature: 0.7,
        },
        history: conversationHistory.slice(0, -1),
      });

      const lastMessage = messages[messages.length - 1];
      const result = await chat.sendMessage({
        message: lastMessage.content,
      });

      return res.json({
        text: result.text || "Sorry, I couldn't formulate a response.",
      });
    } catch (e: any) {
      console.error("Gemini Chat error:", e);
      return res.status(500).json({
        error: true,
        text: "I represent ShopSmart AI. I'm experiencing a quick connection hiccup, but I am ready to answer any offline store questions! We have premium headphones like Bose QuietComfort Ultra ($249) and Sony WH-1000XM4 ($278) in stock.",
      });
    }
  });

  // Serve static files / Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production static serving
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express custom server listening at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((e) => {
  console.error("Failed to start full-stack server:", e);
});
