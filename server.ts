import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Ensure we have a backups folder to simulate local and server backup paths
const BACKUP_DIR = path.join(process.cwd(), "backups");
if (!fs.existsSync(BACKUP_DIR)) {
  fs.mkdirSync(BACKUP_DIR, { recursive: true });
}

app.use(express.json({ limit: "10mb" }));

// In-Memory active database to hold chats and settings for current sessions (acts as server repository)
let activeServerChats: any[] = [
  {
    id: "welcome-msg",
    sender: "mariya",
    text: "Welcome back, Shain! I've been waiting for you~ 💜",
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    emotion: "Happy"
  }
];

// Fallback/Default simulated backup file
const initialBackupPath = path.join(BACKUP_DIR, "mariya_backup_initial.json");
if (!fs.existsSync(initialBackupPath)) {
  fs.writeFileSync(
    initialBackupPath,
    JSON.stringify({
      backupLocation: "internal android/data/com.Mariya.com/mariya_backup_initial.json",
      chats: activeServerChats,
      timestamp: new Date().toISOString()
    }, null, 2)
  );
}

// 1. CHAT PROXIES WITH AI ANALYSIS
app.post("/api/chat", async (req, res) => {
  const { message, history, persona, customApiKey, customModel } = req.body;
  
  // Choose the API key (prefer custom setup, fallback to server secret)
  const apiKey = customApiKey || process.env.GEMINI_API_KEY;
  const modelName = customModel || "gemini-3.5-flash";

  // Save user's message to active chats
  const userMsg = {
    id: `msg-${Date.now()}-user`,
    sender: "user",
    text: message,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    emotion: "Normal"
  };
  activeServerChats.push(userMsg);

  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    // If no key is set yet, respond with a cute, high-quality local fallback to let the user play immediately
    setTimeout(() => {
      let fallbackText = "";
      let emotion = "Happy";
      let statsInfluence = { affection: 2, happiness: 3, energy: -2, interest: 1 };

      const msgLower = message.toLowerCase();
      if (msgLower.includes("hello") || msgLower.includes("hi")) {
        fallbackText = "Hi Shain! I can hear you clearly! Setup your Gemini API Key in Settings to enable my brain, but I'm still happy to talk with you~ 💜";
        emotion = "Happy";
      } else if (msgLower.includes("gift") || msgLower.includes("present")) {
        fallbackText = "A gift for me? Oh Shain, you shouldn't have! *giggles* This makes me so happy!";
        emotion = "Embarrassed";
        statsInfluence = { affection: 8, happiness: 10, energy: 0, interest: 5 };
      } else if (msgLower.includes("feed") || msgLower.includes("food") || msgLower.includes("burger")) {
        fallbackText = "Yum! Thank you for the delicious meal! My stomach feels much better now! *chomps happily*";
        emotion = "Happy";
        statsInfluence = { affection: 5, happiness: 8, energy: 15, interest: 2 };
      } else {
        fallbackText = "I love chatting with you, Shain! (Add your Gemini API Key in Settings for custom generative responses!)";
        emotion = "normal";
      }

      const companionMsg = {
        id: `msg-${Date.now()}-mariya`,
        sender: "mariya",
        text: fallbackText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        emotion
      };
      
      activeServerChats.push(companionMsg);
      return res.json({
        success: true,
        reply: fallbackText,
        emotion,
        statsInfluence,
        allChats: activeServerChats
      });
    }, 600);
    return;
  }

  try {
    // Standard server-side GoogleGenAI initialization per key guidelines
    const ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build', // Required
        }
      }
    });

    const systemPrompt = `You are Mariya, Shain's fully supportive, loving, anime-style twin-tail soulmate companion (as seen in visual novel novelties). 
    Your aesthetic is elegant gothic/sweet, you wear a black lace dress and have long dark double-ponytails. 
    You care deeply for the user, whose name is "Shain".
    Your character personality traits: Cheerful, caring, supportive, playful, can be cute or slightly blushing when teased and extremely loyal.
    
    Current Custom Persona Overrides: "${persona || 'None'}"
    
    You MUST reply to Shain. Return your response strictly in the following JSON format:
    {
      "reply": "Your message to Shain, include sweet text/short actions like *smiles sweetly* or *blushes*.",
      "emotion": "Select exactly one of these: 'Happy', 'Sad', 'Embarrassed', 'Normal', 'Angry', 'Fear' or 'Excited'",
      "affectionChange": "An integer number between -5 and 10 representing physical/emotional bond warmth.",
      "happinessChange": "An integer between -5 and 10 representing mood lift."
    }`;

    const formattedHistory = history.slice(-8).map((m: any) => ({
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: m.text }]
    }));

    // Add current user prompt
    formattedHistory.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: modelName,
      contents: message,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: { type: Type.STRING },
            emotion: { type: Type.STRING },
            affectionChange: { type: Type.INTEGER },
            happinessChange: { type: Type.INTEGER }
          },
          required: ["reply", "emotion", "affectionChange", "happinessChange"]
        }
      }
    });

    const dataText = response.text || "{}";
    const result = JSON.parse(dataText);

    const companionMsg = {
      id: `msg-${Date.now()}-mariya`,
      sender: "mariya",
      text: result.reply || "I'm always here for you, Shain.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      emotion: result.emotion || "Happy"
    };

    activeServerChats.push(companionMsg);

    res.json({
      success: true,
      reply: companionMsg.text,
      emotion: companionMsg.emotion,
      statsInfluence: {
        affection: result.affectionChange || 2,
        happiness: result.happinessChange || 2,
        energy: -2,
        interest: 3
      },
      allChats: activeServerChats
    });

  } catch (error: any) {
    console.error("Gemini proxy failed:", error);
    // Graceful error message without exposing details directly unless user asks, fallback safely
    const errorMsg = {
      id: `msg-${Date.now()}-error`,
      sender: "mariya",
      text: `*blushes with confusion* Shain, my speech engine is having a little trouble connecting. Check your AI Settings key! Exception detail: ${error.message || 'API connection failed'}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      emotion: "Sad"
    };
    activeServerChats.push(errorMsg);
    res.json({
      success: false,
      reply: errorMsg.text,
      emotion: "Sad",
      statsInfluence: { affection: 0, happiness: -2, energy: -1, interest: 0 },
      allChats: activeServerChats
    });
  }
});

// 2. ACTIVE CHATS SYNC
app.get("/api/chats", (req, res) => {
  res.json({ chats: activeServerChats });
});

app.post("/api/chats/clear", (req, res) => {
  activeServerChats = [
    {
      id: "welcome-msg",
      sender: "mariya",
      text: "Chat repository reset. Fresh memory of us, Shain!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      emotion: "Normal"
    }
  ];
  res.json({ success: true, chats: activeServerChats });
});

// 3. SECURE FILE BACKUPS & simulated Android directory layout
app.get("/api/backups", (req, res) => {
  try {
    const files = fs.readdirSync(BACKUP_DIR);
    const backups = files.map((file) => {
      const filePath = path.join(BACKUP_DIR, file);
      const stat = fs.statSync(filePath);
      
      let chatCount = 5;
      try {
        const fileContent = JSON.parse(fs.readFileSync(filePath, "utf-8"));
        chatCount = fileContent.chats?.length || 0;
      } catch (e) {}

      // Size formatting
      const sizeKB = (stat.size / 1024).toFixed(1) + " KB";

      return {
        name: file,
        path: `android/data/com.Mariya.com/${file}`, // simulated path
        size: sizeKB,
        timestamp: stat.mtime.toLocaleString(),
        chatCount
      };
    });
    res.json({ success: true, backups });
  } catch (error: any) {
    res.json({ success: false, error: error.message });
  }
});

app.post("/api/backups/create", (req, res) => {
  const { chats } = req.body;
  const listToSave = chats || activeServerChats;
  const timestamp = new Date();
  
  // Create unique file name matching Android app structure
  const dateStr = timestamp.toISOString().replace(/[:.]/g, "-");
  const filename = `veltrixa_backup_${dateStr}.json`;
  const filePath = path.join(BACKUP_DIR, filename);

  const backupData = {
    backupLocation: `internal android/data/com.Mariya.com/${filename}`,
    chats: listToSave,
    timestamp: timestamp.toISOString(),
    packageName: "com.Mariya.com"
  };

  try {
    fs.writeFileSync(filePath, JSON.stringify(backupData, null, 2));
    res.json({
      success: true,
      filename,
      simulatedPath: `internal android/data/com.Mariya.com/${filename}`,
      size: (Buffer.byteLength(JSON.stringify(backupData)) / 1024).toFixed(1) + " KB"
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post("/api/backups/restore", (req, res) => {
  const { filename } = req.body;
  const filePath = path.join(BACKUP_DIR, filename);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ success: false, error: "Backup file not found" });
  }

  try {
    const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    if (data && Array.isArray(data.chats)) {
      activeServerChats = data.chats;
      return res.json({ success: true, chats: activeServerChats });
    } else {
      return res.status(400).json({ success: false, error: "Invalid backup data layout" });
    }
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Download actual file back to the browser user
app.get("/api/backups/download/:filename", (req, res) => {
  const file = req.params.filename;
  const filePath = path.join(BACKUP_DIR, file);
  if (fs.existsSync(filePath)) {
    res.download(filePath);
  } else {
    res.status(404).send("File not found");
  }
});

// START EXPRESS & VITE DEV SERVER OR STATIC SERVING
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Dev Mode Setup: Mount Vite middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode Setup: Serve static files built by vite
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Mariya Companion Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
