import React, { useState, useRef, useEffect } from "react";
import { Send, X, RefreshCw, Volume2, Mic, Sparkles } from "lucide-react";
import { ChatMessage, CompanionStats, AppSettings, AiCredentials } from "../types";

interface InteractiveChatProps {
  onAddMessage: (msg: ChatMessage, statsInfluence: any) => void;
  chats: ChatMessage[];
  stats: CompanionStats;
  settings: AppSettings;
  credentials: AiCredentials;
  onClose: () => void;
  onClearChats: () => void;
}

export const InteractiveChat: React.FC<InteractiveChatProps> = ({
  onAddMessage,
  chats,
  stats,
  settings,
  credentials,
  onClose,
  onClearChats
}) => {
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chats, loading]);

  // Handle TTS Web Speech API synthesis
  const speakResponse = (text: string) => {
    if (!settings.isVoiceEnabled || !window.speechSynthesis) return;

    // Stop speaking active streams
    window.speechSynthesis.cancel();

    // Clean roleplay characters out (*smiles warmly*)
    const rawText = text.replace(/\*[^*]+\*/g, "").trim();
    if (!rawText) return;

    const utterance = new SpeechSynthesisUtterance(rawText);
    
    // Choose voice based on configuration settings
    const voices = window.speechSynthesis.getVoices();
    let selectedVoice = voices.find((v) => v.name.toLowerCase().includes("female"));
    if (!selectedVoice && voices.length > 0) {
      selectedVoice = voices[0];
    }
    
    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    utterance.volume = settings.voiceLevel / 100;
    utterance.pitch = settings.voicePitch; // dynamic low-high pitch control
    utterance.rate = settings.speechRate;

    window.speechSynthesis.speak(utterance);
  };

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || loading) return;

    const messageToSend = inputText.trim();
    setInputText("");
    setLoading(true);

    // 1. Create client-side user chat message first
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: messageToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      emotion: "Normal"
    };

    onAddMessage(userMsg, null);

    try {
      // 2. Fetch Gemini response via Express full-stack proxy
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: messageToSend,
          history: chats,
          persona: credentials.persona,
          customApiKey: credentials.apiKey,
          customModel: credentials.aiModel
        }),
      });

      const data = await response.json();
      if (data.success) {
        const velMsg: ChatMessage = {
          id: `mariya-${Date.now()}`,
          sender: "mariya",
          text: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          emotion: data.emotion || "Happy"
        };
        
        onAddMessage(velMsg, data.statsInfluence);
        speakResponse(data.reply);
      } else {
        throw new Error(data.reply || "API proxy failure");
      }
    } catch (err: any) {
      console.error(err);
      const errMsg: ChatMessage = {
        id: `mariya-err-${Date.now()}`,
        sender: "mariya",
        text: "*confused double tail wagging* Shain, I couldn't reach my brain. Please double-check your Gemini API connection key in the credentials panel!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        emotion: "Sad"
      };
      onAddMessage(errMsg, { affection: 0, happiness: -1, energy: -1 });
    } finally {
      setLoading(false);
    }
  };

  // Preset prompts for fast interactive chat testing
  const presets = [
    "Tell me how much you trust me!",
    "Bite this strawberry cupcake! 🍰",
    "Where is the android backup stored?",
    "You are so cute Mariya!"
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex flex-col justify-end md:justify-center items-center p-4">
      <div className="w-full max-w-lg h-[90vh] md:h-[80vh] bg-slate-900 border border-purple-900/30 rounded-t-3xl md:rounded-3xl flex flex-col overflow-hidden shadow-2xl">
        
        {/* Chat Title / Header */}
        <div className="bg-gradient-to-r from-purple-950 to-indigo-950 px-6 py-4 flex justify-between items-center border-b border-purple-900/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-purple-400 overflow-hidden bg-slate-800">
              <img
                src="/src/assets/images/veltrixa_avatar_1782100878069.jpg"
                alt="Mariya"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-bold text-white">Mariya Chat</span>
                <span className="text-[9px] bg-purple-500/30 text-purple-300 font-mono px-1 rounded">LEVEL {stats.level}</span>
              </div>
              <p className="text-[10px] text-purple-300">Active neural stream • {credentials.aiModel}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={onClearChats}
              title="Clear journal memory"
              className="p-1.5 hover:bg-slate-800/80 text-pink-400 hover:text-pink-300 rounded-lg transition-all"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-slate-800/80 text-slate-400 hover:text-white rounded-lg transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Message Log */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-950/50">
          {chats.map((msg) => {
            const isUser = msg.sender === "user";
            return (
              <div key={msg.id} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm shadow-md transition-all ${
                    isUser
                      ? "bg-purple-600 text-white rounded-br-none"
                      : "bg-slate-900 border border-purple-900/30 text-slate-100 rounded-bl-none"
                  }`}
                >
                  {!isUser && msg.emotion && (
                     <div className="text-[9px] uppercase tracking-wider font-bold mb-1 text-pink-400 font-mono">
                       Emotion: {msg.emotion}
                     </div>
                  )}
                  <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  <span className="text-[9px] text-slate-400 float-right mt-1 font-mono">{msg.timestamp}</span>
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-slate-900 border border-purple-900/20 text-purple-300 rounded-2xl px-4 py-3 text-sm rounded-bl-none flex items-center gap-2">
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-purple-500 animate-bounce delay-100" />
                  <div className="w-2 h-2 rounded-full bg-purple-500 animate-bounce delay-200" />
                  <div className="w-2 h-2 rounded-full bg-purple-500 animate-bounce delay-300" />
                </div>
                <span>Mariya is typing...</span>
              </div>
            </div>
          )}
          <div ref={scrollRef} />
        </div>

        {/* Dynamic Preset Helpers */}
        <div className="px-4 py-2 bg-slate-950/80 border-t border-purple-950 overflow-x-auto flex gap-2 whitespace-nowrap scrollbar-none">
          {presets.map((p) => (
            <button
              key={p}
              onClick={() => setInputText(p)}
              className="text-[11px] bg-purple-950/30 hover:bg-purple-900/40 text-purple-300 px-3 py-1.5 rounded-full border border-purple-900/30 font-medium transition-all cursor-pointer"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Input Controls */}
        <form onSubmit={handleSend} className="p-4 bg-slate-900 border-t border-purple-950 flex gap-2">
          <button
            type="button"
            onClick={() => {
              setInputText("Shain speaking voice input simulated... *taps mic*");
            }}
            title="Simulate Voice Input"
            className="p-2.5 bg-slate-950/80 border border-purple-900/30 hover:border-purple-500 rounded-xl text-purple-400 hover:text-purple-300 cursor-pointer transition-all"
          >
            <Mic className="w-5 h-5 animate-pulse" />
          </button>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type a sweet phrase to Mariya..."
            className="flex-1 min-w-0 bg-slate-950 border border-purple-900/40 rounded-xl px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || loading}
            className="p-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-xl text-white disabled:opacity-40 select-none cursor-pointer transition-all flex items-center justify-center shadow-md font-semibold"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};
