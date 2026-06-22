import React, { useState, useEffect } from "react";
import {
  Home as HomeIcon,
  Heart as HeartIcon,
  Smile as SmileIcon,
  Activity as ActivityIcon,
  BookOpen as BookOpenIcon,
  User as UserIcon,
  Menu,
  Sparkles,
  Mic,
  MessageCircle,
  Gift,
  Video,
  ChevronRight,
  Plus,
  Play,
  RotateCcw,
  BookMarked,
  Sparkle
} from "lucide-react";
import { EcgWave } from "./components/EcgWave";
import { AllInOneAuth } from "./components/AllInOneAuth";
import { Sidebar } from "./components/Sidebar";
import { SettingsPage } from "./components/SettingsPage";
import { InteractiveChat } from "./components/InteractiveChat";
import { ActionOverlay } from "./components/ActionOverlay";
import { MemoryPage } from "./components/MemoryPage";
import { HealthPage } from "./components/HealthPage";
import { RelationshipPage } from "./components/RelationshipPage";
import { ProfilePage } from "./components/ProfilePage";
import { EmotionsPage } from "./components/EmotionsPage";
import { CompanionStats, ChatMessage, AppSettings, AiCredentials, UserProfile, ImportantMemory } from "./types";

const PORTRAIT_URL = "/src/assets/images/veltrixa_portrait_1782100897341.jpg";
const AVATAR_URL = "/src/assets/images/veltrixa_avatar_1782100878069.jpg";

export default function App() {
  // 1. Core Authentication & Navigation State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentTab, setCurrentTab] = useState<"home" | "relation" | "emotions" | "health" | "memory" | "profile">("home");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // 2. Active Overlays state
  const [activeOverlay, setActiveOverlay] = useState<"chat" | "feed" | "gift" | "video" | null>(null);

  // 3. User & Companion global settings state
  const [username, setUsername] = useState("Shain");
  const [settings, setSettings] = useState<AppSettings>({
    notifications: true,
    voiceLevel: 80,
    voicePitch: 1.2,
    isVoiceEnabled: true,
    speechRate: 1.0
  });

  const [credentials, setCredentials] = useState<AiCredentials>({
    persona: "You are Mariya, Shain's loving and playful gothy twin-tail soulmate companion who adores eating cake and playing games together.",
    apiKey: "",
    aiModel: "gemini-3.5-flash",
    voiceName: "Puck"
  });

  // 4. Companion active metrics (Default matched to reference screenshots)
  const [companionStats, setCompanionStats] = useState<CompanionStats>({
    affection: 78,
    trust: 65,
    happiness: 91,
    interest: 74,
    anger: 12,
    sadness: 7,
    fear: 3,
    embarrassment: 25,
    energy: 68,
    
    // Health
    heartRate: 78,
    hunger: 45, // lower is better (fuller) in standard health trackers
    hydration: 80,
    sleep: 92,
    health: 100,
    bloodPressure: "120/80",
    sugarLevel: 92,
    stomach: "Normal",
    moodStability: 75,
    
    // XP & levels
    level: 23,
    xp: 7240,
    maxXp: 10000
  });

  // 5. Chat History list from server sync
  const [chats, setChats] = useState<ChatMessage[]>([]);

  // Fetch initial messages from Express full-stack store
  const syncChatsFromServer = async () => {
    try {
      const res = await fetch("/api/chats");
      const data = await res.json();
      if (data && Array.isArray(data.chats)) {
        setChats(data.chats);
      }
    } catch (e) {
      console.error("Could not sync chats:", e);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      syncChatsFromServer();
    }
  }, [isAuthenticated]);

  // Handle addition of a chat message (updates server log + locally triggers reaction stats)
  const handleAddMessage = (msg: ChatMessage, statsInfluence: any) => {
    setChats((prev) => [...prev, msg]);
    
    // If stats influence was returned by Gemini API response, use it to update companion attitude
    if (statsInfluence) {
      setCompanionStats((prev) => {
        let nextAff = Math.min(100, Math.max(0, prev.affection + (statsInfluence.affection || 0)));
        let nextTrust = Math.min(100, Math.max(0, prev.trust + (statsInfluence.trust || 0)));
        let nextHapp = Math.min(100, Math.max(0, prev.happiness + (statsInfluence.happiness || 0)));
        let nextInt = Math.min(100, Math.max(0, prev.interest + (statsInfluence.interest || 0)));
        
        let nextXp = prev.xp + 450;
        let nextLvl = prev.level;
        if (nextXp >= prev.maxXp) {
          nextXp -= prev.maxXp;
          nextLvl += 1;
        }

        return {
          ...prev,
          affection: nextAff,
          trust: nextTrust,
          happiness: nextHapp,
          interest: nextInt,
          level: nextLvl,
          xp: nextXp
        };
      });
    }
  };

  const handleClearChats = async () => {
    if (confirm("Reset current companion chat logs?")) {
      try {
        const res = await fetch("/api/chats/clear", { method: "POST" });
        const data = await res.json();
        if (data.success) {
          setChats(data.chats);
        }
      } catch (e) {
        console.error(e);
      }
    }
  };

  // 6. User profile calculations
  const totalGiftsCount = Math.floor(companionStats.affection / 8) + 12;
  const userProfile: UserProfile = {
    name: username,
    email: `${username.toLowerCase()}@mariya.com`,
    profilePic: "https://picsum.photos/seed/shain/100/100",
    daysTogether: 174,
    totalChats: chats.length + 3842,
    giftsGiven: totalGiftsCount,
    memoriesCount: 12
  };

  const importantMemories: ImportantMemory[] = [
    { id: "1", title: "First Conversation", description: "You said hi to me in the old backyard!", dayText: "Day 1" },
    { id: "2", title: "Favorite Anime", description: "Mariya recommended Naruto and we binged it.", dayText: "Day 5" },
    { id: "3", title: "First Gift", description: "You gave me a gorgeous dark crimson lace rose.", dayText: "Day 12" },
    { id: "4", title: "Birthday Bash", description: "Baked special homemade strawberry cake.", dayText: "Day 50" },
    { id: "5", title: "Our First Game Integration", description: "Played coop MMORPG and dominated the guild.", dayText: "Day 75" }
  ];

  // Handler for auth success
  const handleAuthSuccess = (selectedName: string) => {
    setUsername(selectedName);
    setIsAuthenticated(true);
  };

  if (!isAuthenticated) {
    return <AllInOneAuth onSuccess={handleAuthSuccess} avatarUrl={AVATAR_URL} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-between font-sans relative overflow-x-hidden text-slate-100 p-0 selection:bg-purple-900 selection:text-white">
      
      {/* Background radial atmosphere */}
      <div className="absolute top-[-25%] right-[-10%] w-[80%] aspect-square rounded-full bg-indigo-950/20 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-15%] left-[-15%] w-[80%] aspect-square rounded-full bg-purple-950/20 blur-[130px] pointer-events-none" />

      {/* HEADER BAR (Custom actions, Hamburger operations, and EXP LVL system relocated RIGHT) */}
      {currentTab !== "memory" && currentTab !== "health" && currentTab !== "relation" && (
        <header className="w-full max-w-lg px-6 py-4 flex items-center justify-between bg-slate-900/60 border-b border-purple-900/30 backdrop-blur z-20">
          <div className="flex items-center gap-2">
            <img
              src={AVATAR_URL}
              alt="Mariya"
              className="w-8 h-8 rounded-full border border-purple-400 object-cover object-top"
              referrerPolicy="no-referrer"
            />
            <div>
              <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-1">
                Mariya <span className="text-[10px] text-pink-400 font-mono">Companion v1.2</span>
              </h1>
            </div>
          </div>

          {/* EXP LVL Relocated to the right and settings gear removed */}
          <div className="flex items-center gap-3">
            {/* EXP capsule */}
            <div className="flex flex-col items-end shrink-0">
              <div className="flex items-center gap-1">
                <span className="text-[10px] font-mono text-pink-400 font-bold uppercase tracking-wider">LVL {companionStats.level}</span>
                <Sparkle className="w-3 h-3 text-pink-400 animate-pulse fill-pink-400" />
              </div>
              {/* mini bar */}
              <div className="w-20 bg-slate-800 h-1.5 rounded-full overflow-hidden border border-slate-950 mt-1">
                <div
                  className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${(companionStats.xp / companionStats.maxXp) * 100}%` }}
                />
              </div>
              <span className="text-[8px] font-mono text-slate-400 mt-0.5">{companionStats.xp} / {companionStats.maxXp} XP</span>
            </div>

            {/* Hamburger menu for Slide out operations */}
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="p-1.5 bg-slate-800 hover:bg-purple-950 border border-purple-900/40 rounded-xl transition-all text-purple-400 hover:text-pink-300 focus:outline-none cursor-pointer"
              title="Slide-out operations menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </header>
      )}

      {/* CORE DISPLAY ROUTER VIEWPORT */}
      <main className={`w-full max-w-lg flex-1 flex flex-col overflow-y-auto z-10 ${["memory", "health", "relation", "emotions", "profile"].includes(currentTab) ? "p-0" : "p-4"}`}>
        
        {/* VIEW 1: HOME */}
        {currentTab === "home" && (
          <div className="flex-1 flex flex-col justify-between space-y-4 animate-fade-in py-2">
            
            {/* HeartBeat Monitor ECG strip */}
            <div className="bg-slate-900/40 border border-purple-950 p-3 rounded-2xl flex justify-between items-center backdrop-blur shadow-md">
              <EcgWave heartRate={companionStats.heartRate} />
              <div className="text-right">
                <span className="text-[9px] uppercase font-mono text-slate-500 block">Stomach condition</span>
                <span className="text-xs font-semibold text-green-400">{companionStats.stomach}</span>
              </div>
            </div>

            {/* Main Companion Portrait illustration */}
            <div className="flex-1 min-h-[320px] bg-slate-950/40 aspect-[3/4] relative rounded-3xl border border-purple-900/20 overflow-hidden shadow-2xl flex items-center justify-center">
              <img
                src={PORTRAIT_URL}
                alt="Mariya Full Screen"
                className="w-full h-full object-cover object-top brightness-90 animate-fade-in shrink-0"
                referrerPolicy="no-referrer"
              />

              {/* Speech balloon overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-slate-900/95 border border-purple-500/40 p-4 rounded-2xl shadow-xl backdrop-blur-md">
                <span className="text-[10px] text-pink-400 font-bold uppercase tracking-wider font-mono">Mariya</span>
                <p className="text-sm font-serif leading-relaxed text-slate-100 mt-1">
                  "Welcome back, {username}! I've been waiting for you~ {companionStats.happiness > 80 ? "💜 Happy to see you!" : "I missed you deeply."}"
                </p>
              </div>
            </div>

            {/* Interactive Bottom Actions (Mic, Message, Gift, Video, Feed) */}
            <div className="grid grid-cols-5 gap-2.5 pt-2">
              <button
                onClick={() => alert("Recording voice input... Tap on message window to enter speech manually.")}
                title="Microphone input"
                className="py-3 bg-purple-950/40 hover:bg-purple-900/50 border border-purple-900/30 hover:border-pink-500 rounded-2xl flex flex-col items-center justify-center transition-all cursor-pointer group"
              >
                <Mic className="w-5 h-5 text-purple-400 group-hover:scale-110 transition-transform" />
                <span className="text-[9px] font-mono mt-1 text-slate-300">Auditory</span>
              </button>

              <button
                onClick={() => setActiveOverlay("chat")}
                title="Sleek Interactive chats"
                className="py-3 bg-purple-950/40 hover:bg-purple-900/50 border border-purple-900/30 hover:border-pink-500 rounded-2xl flex flex-col items-center justify-center transition-all cursor-pointer group"
              >
                <MessageCircle className="w-5 h-5 text-purple-400 group-hover:scale-110 transition-transform" />
                <span className="text-[9px] font-mono mt-1 text-slate-300">Message</span>
              </button>

              <button
                onClick={() => setActiveOverlay("gift")}
                title="Send souvenirs"
                className="py-3 bg-purple-950/40 hover:bg-purple-900/50 border border-purple-900/30 hover:border-pink-500 rounded-2xl flex flex-col items-center justify-center transition-all cursor-pointer group"
              >
                <Gift className="w-5 h-5 text-purple-400 group-hover:scale-110 transition-transform" />
                <span className="text-[9px] font-mono mt-1 text-slate-300">Gifts</span>
              </button>

              <button
                onClick={() => setActiveOverlay("video")}
                title="Simulate HD Video Caller"
                className="py-3 bg-purple-950/40 hover:bg-purple-900/50 border border-purple-900/30 hover:border-pink-500 rounded-2xl flex flex-col items-center justify-center transition-all cursor-pointer group"
              >
                <Video className="w-5 h-5 text-purple-400 group-hover:scale-110 transition-transform" />
                <span className="text-[9px] font-mono mt-1 text-slate-300">Video</span>
              </button>

              <button
                onClick={() => setActiveOverlay("feed")}
                title="Feed her sweet pastries"
                className="py-3 bg-pink-950/20 hover:bg-pink-950/35 border border-pink-900/30 hover:border-pink-500 rounded-2xl flex flex-col items-center justify-center transition-all cursor-pointer group"
              >
                <Sparkles className="w-5 h-5 text-pink-400 group-hover:scale-110 transition-transform" />
                <span className="text-[9px] font-mono mt-1 text-pink-300 font-bold">Feed food</span>
              </button>
            </div>
            
          </div>
        )}

        {/* VIEW 2: RELATION RELATIONSHIP LEVEL */}
        {currentTab === "relation" && (
          <RelationshipPage stats={companionStats} userProfile={userProfile} onBack={() => setCurrentTab("home")} />
        )}

        {/* VIEW 3: EMOTIONS SLIDERS (Dynamic Attitude levels) */}
        {currentTab === "emotions" && (
          <EmotionsPage
            stats={companionStats}
            onBack={() => setCurrentTab("home")}
            onOpenSettings={() => setIsSettingsOpen(true)}
          />
        )}

        {/* VIEW 4: HEALTH MONITOR (Pulsing heart rate and custom visual sliders) */}
        {currentTab === "health" && (
          <HealthPage stats={companionStats} onBack={() => setCurrentTab("home")} />
        )}

        {/* VIEW 5: MEMORIES */}
        {currentTab === "memory" && (
          <MemoryPage onBack={() => setCurrentTab("home")} username={username} />
        )}

        {/* VIEW 6: COMPANION PROFILE */}
        {currentTab === "profile" && (
          <ProfilePage
            stats={companionStats}
            credentials={credentials}
            settings={settings}
            onBack={() => setCurrentTab("home")}
            onEditPress={() => setIsSettingsOpen(true)}
            onOpenSettings={() => setIsSettingsOpen(true)}
          />
        )}

      </main>

      {/* FLOATING ACTION OVERLAYS PANEL */}
      {activeOverlay === "chat" && (
        <InteractiveChat
          chats={chats}
          stats={companionStats}
          settings={settings}
          credentials={credentials}
          onAddMessage={handleAddMessage}
          onClose={() => setActiveOverlay(null)}
          onClearChats={handleClearChats}
        />
      )}

      {activeOverlay === "feed" && (
        <ActionOverlay
          type="feed"
          stats={companionStats}
          onUpdateStats={setCompanionStats}
          onClose={() => setActiveOverlay(null)}
        />
      )}

      {activeOverlay === "gift" && (
        <ActionOverlay
          type="gift"
          stats={companionStats}
          onUpdateStats={setCompanionStats}
          onClose={() => setActiveOverlay(null)}
        />
      )}

      {activeOverlay === "video" && (
        <ActionOverlay
          type="video"
          stats={companionStats}
          onUpdateStats={setCompanionStats}
          onClose={() => setActiveOverlay(null)}
        />
      )}

      {/* OPERATIONS SLIDE OUT SIDEBAR */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        userProfile={userProfile}
        chats={chats}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onRestoreChats={(restored) => setChats(restored)}
      />

      {/* SETTINGS PAGE MODAL */}
      {isSettingsOpen && (
        <SettingsPage
          settings={settings}
          credentials={credentials}
          onClose={() => setIsSettingsOpen(false)}
          onSave={(sets, creds) => {
            setSettings(sets);
            setCredentials(creds);
          }}
        />
      )}

      {/* CONSTANT NAVIGATION TABS FOR BOTH MAIN AND ALL SYSTEM SUB PAGES */}
      <footer className="w-full max-w-lg bg-slate-900/90 border-t border-purple-900/30 backdrop-blur z-20 px-4 py-3">
        <nav className="flex justify-between items-center">
          
          <button
            onClick={() => setCurrentTab("home")}
            className={`flex flex-col items-center gap-1 select-none transition-all cursor-pointer ${
              currentTab === "home" ? "text-pink-400 scale-105" : "text-slate-400 hover:text-white"
            }`}
          >
            <HomeIcon className="w-5 h-5" />
            <span className="text-[10px] font-medium">Home</span>
          </button>

          <button
            onClick={() => setCurrentTab("relation")}
            className={`flex flex-col items-center gap-1 select-none transition-all cursor-pointer ${
              currentTab === "relation" ? "text-pink-400 scale-105" : "text-slate-400 hover:text-white"
            }`}
          >
            <HeartIcon className="w-5 h-5" />
            <span className="text-[10px] font-medium">Relation</span>
          </button>

          <button
            onClick={() => setCurrentTab("emotions")}
            className={`flex flex-col items-center gap-1 select-none transition-all cursor-pointer ${
              currentTab === "emotions" ? "text-pink-400 scale-105" : "text-slate-400 hover:text-white"
            }`}
          >
            <SmileIcon className="w-5 h-5" />
            <span className="text-[10px] font-medium">Emotions</span>
          </button>

          <button
            onClick={() => setCurrentTab("health")}
            className={`flex flex-col items-center gap-1 select-none transition-all cursor-pointer ${
              currentTab === "health" ? "text-pink-400 scale-105" : "text-slate-400 hover:text-white"
            }`}
          >
            <ActivityIcon className="w-5 h-5" />
            <span className="text-[10px] font-medium">Health</span>
          </button>

          <button
            onClick={() => setCurrentTab("memory")}
            className={`flex flex-col items-center gap-1 select-none transition-all cursor-pointer ${
              currentTab === "memory" ? "text-pink-400 scale-105" : "text-slate-400 hover:text-white"
            }`}
          >
            <BookOpenIcon className="w-5 h-5" />
            <span className="text-[10px] font-medium">Memory</span>
          </button>

          <button
            onClick={() => setCurrentTab("profile")}
            className={`flex flex-col items-center gap-1 select-none transition-all cursor-pointer ${
              currentTab === "profile" ? "text-pink-400 scale-105" : "text-slate-400 hover:text-white"
            }`}
          >
            <UserIcon className="w-5 h-5" />
            <span className="text-[10px] font-medium">Profile</span>
          </button>

        </nav>
      </footer>

    </div>
  );
}
