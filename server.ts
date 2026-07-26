import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoint for quiz generation
  app.post("/api/generate-quiz", async (req, res) => {
    try {
      const { topic, difficulty, numQuestions } = req.body;

      if (!topic || !topic.trim()) {
        return res.status(400).json({ error: "Topic is required" });
      }

      const num = parseInt(numQuestions) || 5;
      const diff = difficulty || "Medium";

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({
          error: "GEMINI_API_KEY environment variable is missing on server."
        });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build"
          }
        }
      });

      const prompt = `Generate ${num} MCQs on topic ${topic} at ${diff} level for Pakistani university students (HEC, NUST, FAST, LUMS, PU, UET curriculum context). Return in JSON format: [{"question": "...", "options": ["...", "...", "...", "..."], "answer": "...", "explanation": "..."}]`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          temperature: 0.7,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                answer: { type: Type.STRING },
                explanation: { type: Type.STRING }
              },
              required: ["question", "options", "answer", "explanation"]
            }
          }
        }
      });

      const rawText = response.text || "[]";
      const quizData = JSON.parse(rawText);

      return res.json({ quiz: quizData, topic, difficulty: diff, count: quizData.length });
    } catch (err: any) {
      console.error("Error generating quiz in Gemini API:", err);
      return res.status(500).json({
        error: err.message || "Failed to generate quiz with Gemini AI"
      });
    }
  });

  // Vite middleware for development vs static serve for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
