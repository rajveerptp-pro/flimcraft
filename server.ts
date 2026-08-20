import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type, Schema } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Use AI Studio injected key if available
  const defaultAi = process.env.GEMINI_API_KEY
    ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
    : null;

  app.post("/api/generate-storyboard", async (req, res) => {
    try {
      const { plot, customKey } = req.body;
      const ai = customKey ? new GoogleGenAI({ apiKey: customKey }) : defaultAi;

      if (!ai) {
        return res.status(401).json({
          error: "No Gemini API Key provided. Please add one in settings.",
        });
      }

      const schema: Schema = {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            panelNumber: { type: Type.INTEGER },
            shotType: { type: Type.STRING },
            visualPrompt: { type: Type.STRING },
            caption: { type: Type.STRING },
            dialogue: { type: Type.STRING },
            sfx: { type: Type.STRING },
          },
          required: [
            "panelNumber",
            "shotType",
            "visualPrompt",
            "caption",
            "dialogue",
            "sfx",
          ],
        },
      };

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Turn this plot into a 4-panel storyboard.\n\nPlot: ${plot}`,
        config: {
          responseMimeType: "application/json",
          responseSchema: schema,
          systemInstruction:
            "You are an expert storyboard artist and writer. Generate exactly 4 panels based on the plot. Ensure the visual prompt is highly descriptive, including lighting, angle, and atmosphere. Keep dialogue and captions brief. Use sound effects (sfx) when appropriate, or leave empty if none.",
        },
      });

      const text = response.text;
      const panels = JSON.parse(text || "[]");
      res.json({ panels });
    } catch (err: any) {
      console.error(err);
      res.status(500).json({ error: err.message || "Failed to generate storyboard" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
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
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
