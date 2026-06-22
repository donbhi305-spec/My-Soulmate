import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  User,
  Volume2,
  Bell,
  Monitor,
  Heart,
  Shield,
  Brain,
  Sliders,
  Info,
  LogOut,
  ChevronRight,
  ArrowLeft,
  Camera,
  Check,
  Play,
  RotateCcw,
  Sparkles,
  Pencil,
  AlertCircle
} from "lucide-react";
import { AppSettings, AiCredentials } from "../types";

interface SettingsPageProps {
  settings: AppSettings;
  credentials: AiCredentials;
  onSave: (sets: AppSettings, creds: AiCredentials) => void;
  onClose: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  settings,
  credentials,
  onSave,
  onClose
}) => {
  // Navigation Section State
  const [activeSection, setActiveSection] = useState<string | null>(null);

  // Editable configurations states
  const [companionName, setCompanionName] = useState("Mariya");
  const [companionAge, setCompanionAge] = useState(22);
  const [companionAppearance, setCompanionAppearance] = useState("Classic Gothic Loli");
  const [personalityTraits, setPersonalityTraits] = useState("Cheerful, Caring, Loyal");
  const [interests, setInterests] = useState("Anime, Console Games, Lofi Music");
  const [nicknames, setNicknames] = useState("Master, Shain, Honey");

  const [voiceName, setVoiceName] = useState(credentials.voiceName || "Soft Female 03");
  const [speechStyle, setSpeechStyle] = useState("Warm & Caring");
  const [speakingSpeed, setSpeakingSpeed] = useState(70); // Slider 0 - 100
  const [responseLength, setResponseLength] = useState("Medium");

  // Credentials APIs states
  const [voiceApiKey, setVoiceApiKey] = useState("elevenlabs_prod_key_77a9c");
  const [mindApiKey, setMindApiKey] = useState(credentials.apiKey || "gemini_flash_prod_key_38f2a");
  const [imgGenApiKey, setImgGenApiKey] = useState("imagen_3_premium_key_88bb2");

  // Notifications
  const [msgNotify, setMsgNotify] = useState(settings.notifications);
  const [moodRemind, setMoodRemind] = useState(true);
  const [dailyCheckin, setDailyCheckin] = useState(true);
  const [giftRemind, setGiftRemind] = useState(false);

  // Display
  const [theme, setTheme] = useState("Dark Purple");
  const [background, setBackground] = useState("Default");
  const [textSize, setTextSize] = useState("Medium");
  const [animationsEnabled, setAnimationsEnabled] = useState(true);

  // Privacy & Data
  const [dataSync, setDataSync] = useState(true);
  const [isBackingUp, setIsBackingUp] = useState(false);
  const [isClearing, setIsClearing] = useState(false);

  // Advanced
  const [memoryDepth, setMemoryDepth] = useState("High");
  const [sensitivity, setSensitivity] = useState("Balanced");
  const [autonomousMsgs, setAutonomousMsgs] = useState(true);
  const [nsfwContent, setNsfwContent] = useState(false);
  const [devMode, setDevMode] = useState(false);

  // Temporary popup/interactive configuration modal triggers inside settings
  const [editingField, setEditingField] = useState<{ key: string; label: string; currentVal: any } | null>(null);
  const [tempEditValue, setTempEditValue] = useState("");
  const [feedbackToast, setFeedbackToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setFeedbackToast(msg);
    setTimeout(() => setFeedbackToast(null), 3000);
  };

  const handleUpdateField = () => {
    if (!editingField) return;
    const { key } = editingField;
    if (key === "name") setCompanionName(tempEditValue);
    if (key === "age") setCompanionAge(Number(tempEditValue) || 22);
    if (key === "appearance") setCompanionAppearance(tempEditValue);
    if (key === "personality") setPersonalityTraits(tempEditValue);
    if (key === "interests") setInterests(tempEditValue);
    if (key === "nicknames") setNicknames(tempEditValue);
    if (key === "voice") setVoiceName(tempEditValue);
    if (key === "style") setSpeechStyle(tempEditValue);
    if (key === "response") setResponseLength(tempEditValue);
    if (key === "theme") setTheme(tempEditValue);
    if (key === "bg") setBackground(tempEditValue);
    if (key === "textSize") setTextSize(tempEditValue);
    if (key === "memory") setMemoryDepth(tempEditValue);
    if (key === "sensitivity") setSensitivity(tempEditValue);
    if (key === "voiceApiKey") setVoiceApiKey(tempEditValue);
    if (key === "mindApiKey") setMindApiKey(tempEditValue);
    if (key === "imgGenApiKey") setImgGenApiKey(tempEditValue);

    showToast(`Updated ${editingField.label} successfully!`);
    setEditingField(null);
  };

  const startFieldEdit = (key: string, label: string, currentVal: any) => {
    setEditingField({ key, label, currentVal });
    setTempEditValue(String(currentVal));
  };

  const handleApplyAll = () => {
    onSave(
      {
        notifications: msgNotify,
        voiceLevel: 80,
        voicePitch: 1.1,
        isVoiceEnabled: true,
        speechRate: speakingSpeed / 50
      },
      {
        persona: personalityTraits,
        apiKey: mindApiKey,
        aiModel: credentials.aiModel,
        voiceName: voiceName
      }
    );
    showToast("All settings persistent variables updated successfully!");
    setTimeout(() => {
      onClose();
    }, 800);
  };

  const handleSimulateBackup = () => {
    setIsBackingUp(true);
    setTimeout(() => {
      setIsBackingUp(false);
      showToast("Cloud backup synced! Stored logs are safe in your local sandbox.");
    }, 1800);
  };

  const handleSimulateClear = () => {
    setIsClearing(true);
    setTimeout(() => {
      setIsClearing(false);
      showToast("Caches and temporary asset files purged (14.2 MB released).");
    }, 1200);
  };

  const renderToggle = (val: boolean, onToggle: () => void) => (
    <button
      onClick={onToggle}
      className={`w-11 h-6 rounded-full p-[2.5px] transition-all relative duration-200 cursor-pointer ${
        val ? "bg-pink-500" : "bg-[#25203c]"
      }`}
    >
      <div
        className={`w-5 h-5 bg-white rounded-full shadow-lg transform transition-transform duration-200 ${
          val ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );

  return (
    <div className="fixed inset-0 z-50 bg-[#110e20] flex justify-center items-center font-sans text-slate-100 overflow-hidden select-none select-none">
      
      {/* Light ambiance filters */}
      <div className="absolute top-[10%] left-[15%] w-[320px] h-[320px] rounded-full bg-purple-900/15 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[10%] w-[300px] h-[300px] rounded-full bg-pink-900/10 blur-[100px] pointer-events-none" />

      {/* Main Settings Stage Panel Container */}
      <div className="w-full h-full max-w-lg bg-[#110e20] flex flex-col relative overflow-hidden">
        
        {/* Custom floating dynamic feedback toast */}
        <AnimatePresence>
          {feedbackToast && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="absolute top-5 left-6 right-6 bg-[#1f193a]/95 border border-purple-500/40 text-slate-100 text-xs py-3 px-4 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.5)] z-50 flex items-center gap-2.5 backdrop-blur-md"
            >
              <Sparkles className="w-4 h-4 text-pink-400 shrink-0 animate-pulse" />
              <span className="font-semibold">{feedbackToast}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ========================================================= */}
        {/* VIEW 1: INDEX OVERVIEW GRID (LEFT SCREEN IN SCREENSHOT) */}
        {/* ========================================================= */}
        {activeSection === null && (
          <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar">
            
            {/* Index Header */}
            <div className="px-6 pt-6 pb-2 flex items-center justify-between sticky top-0 bg-[#110e20]/90 backdrop-blur-md z-20">
              <button
                onClick={onClose}
                className="p-1.5 hover:bg-slate-900/60 rounded-full text-slate-300 hover:text-white transition-all cursor-pointer border border-[#272142]"
                title="Back to Companion"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
              
              <button
                onClick={handleApplyAll}
                className="px-4 py-1.5 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full text-[11px] font-bold tracking-wider uppercase shadow-[0_0_12px_rgba(236,72,153,0.3)] hover:scale-105 transition-all text-white"
              >
                Save
              </button>
            </div>

            {/* Welcome Title */}
            <div className="px-6 pt-2 pb-4">
              <h1 className="text-[28px] font-extrabold tracking-tight text-white font-sans">Settings</h1>
              <p className="text-xs text-[#827b9c] font-medium mt-1">
                Customize your experience with Mariya <span className="text-pink-500">💗</span>
              </p>
            </div>

            {/* MARIYA AVATAR COVER BOX REPLICA */}
            <div className="px-6 pb-4">
              <div className="bg-[#19152b] border border-[#272142]/60 rounded-[28px] p-4 flex items-center justify-between h-[116px] relative overflow-hidden shadow-lg">
                <div className="flex items-center gap-4 relative z-10">
                  {/* Portrait Avatar circle with border glow */}
                  <div className="relative">
                    <div className="w-18 h-18 rounded-full overflow-hidden border-[3px] border-purple-500/25 shadow-[0_0_15px_rgba(168,85,247,0.3)]">
                      <img
                        src="/src/assets/images/veltrixa_portrait_1782100897341.jpg"
                        className="w-full h-full object-cover object-top"
                        alt="Mariya Portrait"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    {/* Camera icon button overlay */}
                    <button
                      onClick={() => showToast("Avatar portrait customized to default premium outfit.")}
                      className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-[#261f44] border border-purple-500/40 flex items-center justify-center text-slate-300 hover:text-white hover:scale-105 transition-all"
                    >
                      <Camera className="w-3.5 h-3.5 text-pink-400" />
                    </button>
                  </div>

                  <div>
                    <h2 className="text-lg font-black text-white flex items-center gap-1.5">
                      <span>{companionName}</span>
                      <Pencil className="w-3.5 h-3.5 text-slate-500 hover:text-white cursor-pointer" onClick={() => startFieldEdit("name", "Companion Name", companionName)} />
                    </h2>
                    
                    <p className="text-[11px] text-[#827b9c] font-semibold mt-1">
                      Age: {companionAge} <span className="mx-1">•</span> LVL 23 <span className="text-pink-300 italic">✦</span>
                    </p>

                    {/* Online tag pill */}
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#122b1c]/60 border border-[#1b6b3e]/30 rounded-full mt-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
                      <span className="text-[9px] font-bold text-[#34d399] tracking-wider uppercase font-sans">
                        Online
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Arrow trigger button to Personalization directly */}
                <button
                  onClick={() => setActiveSection("Personalization")}
                  className="p-2 hover:bg-white/5 rounded-full text-slate-400 hover:text-white transition-all cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* SECTIONS CATEGORIES STACKS VIEW */}
            <div className="px-6 space-y-3 pb-16 z-10">
              
              {[
                {
                  id: "Soulmate",
                  label: "Soulmate Mode 💖",
                  desc: "Select voice, set persona, customize affection settings",
                  icon: <Heart className="w-5 h-5 text-pink-500 animate-pulse fill-pink-500/30" />,
                  bgColor: "bg-pink-500/10",
                  glow: "rgba(244, 63, 94, 0.35)"
                },
                {
                  id: "Credentials",
                  label: "API Credentials 🔑",
                  desc: "Configure keys for voice, mind & img-gen APIs",
                  icon: <Shield className="w-5 h-5 text-amber-400" />,
                  bgColor: "bg-amber-500/10",
                  glow: "rgba(245, 158, 11, 0.3)"
                },
                {
                  id: "Personalization",
                  label: "Personalization",
                  desc: "Customize Mariya's personality, appearance and preferences",
                  icon: <User className="w-5 h-5 text-purple-400" />,
                  bgColor: "bg-purple-500/10",
                  glow: "rgba(168, 85, 247, 0.25)"
                },
                {
                  id: "Voice & Speech",
                  label: "Voice & Speech",
                  desc: "Voice settings, tone and speech options",
                  icon: <Volume2 className="w-5 h-5 text-pink-400" />,
                  bgColor: "bg-pink-500/10",
                  glow: "rgba(244, 63, 94, 0.25)"
                },
                {
                  id: "Notifications",
                  label: "Notifications",
                  desc: "Manage reminders and alerts",
                  icon: <Bell className="w-5 h-5 text-indigo-400" />,
                  bgColor: "bg-indigo-500/10",
                  glow: "rgba(99, 102, 241, 0.25)"
                },
                {
                  id: "Display",
                  label: "Display",
                  desc: "Theme, visuals and interface options",
                  icon: <Monitor className="w-5 h-5 text-sky-400" />,
                  bgColor: "bg-sky-500/10",
                  glow: "rgba(14, 165, 233, 0.25)"
                },
                {
                  id: "Relationship",
                  label: "Relationship",
                  desc: "Relationship settings and boundaries",
                  icon: <Heart className="w-5 h-5 text-rose-400" />,
                  bgColor: "bg-rose-500/10",
                  glow: "rgba(244, 63, 94, 0.25)"
                },
                {
                  id: "Privacy & Data",
                  label: "Privacy & Data",
                  desc: "Privacy, security and data management",
                  icon: <Shield className="w-5 h-5 text-emerald-400" />,
                  bgColor: "bg-emerald-500/10",
                  glow: "rgba(16, 185, 129, 0.25)"
                },
                {
                  id: "Memory",
                  label: "Memory",
                  desc: "Memory settings and management",
                  icon: <Brain className="w-5 h-5 text-fuchsia-400" />,
                  bgColor: "bg-fuchsia-500/10",
                  glow: "rgba(217, 70, 239, 0.25)"
                },
                {
                  id: "Advanced",
                  label: "Advanced",
                  desc: "Advanced AI and system settings",
                  icon: <Sliders className="w-5 h-5 text-amber-400" />,
                  bgColor: "bg-amber-500/10",
                  glow: "rgba(245, 158, 11, 0.25)"
                },
                {
                  id: "About Mariya",
                  label: "About Mariya",
                  desc: "Learn more about your companion",
                  icon: <Info className="w-5 h-5 text-slate-400" />,
                  bgColor: "bg-slate-500/10",
                  glow: "rgba(100, 116, 139, 0.25)"
                }
              ].map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className="bg-[#19152b] border border-[#272142]/60 hover:border-purple-500/35 rounded-2xl p-4 flex items-center justify-between cursor-pointer transition-all duration-200 active:scale-[0.98] shadow-md"
                >
                  <div className="flex items-center gap-4">
                    {/* Iconic glowing border circle container */}
                    <div
                      className={`w-11 h-11 rounded-xl ${item.bgColor} flex items-center justify-center`}
                      style={{ boxShadow: `0 0 10px ${item.glow}` }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-extrabold text-slate-100">{item.label}</h4>
                      <p className="text-[11px] text-[#827b9c] font-medium leading-tight mt-0.5 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#827b9c] shrink-0" />
                </div>
              ))}

              {/* LOGOUT ROW */}
              <div
                onClick={() => {
                  showToast("Simulating secure session termination...");
                  setTimeout(() => onClose(), 1200);
                }}
                className="bg-[#19152b] border border-[#272142]/60 hover:border-red-500/40 rounded-2xl p-4 flex items-center justify-between cursor-pointer transition-all duration-200 active:scale-[0.98] mt-6"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-red-500/10 flex items-center justify-center">
                    <LogOut className="w-5 h-5 text-red-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-red-400">Log Out</h4>
                    <p className="text-[11px] text-[#827b9c] font-medium mt-0.5">Sign out from your account</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-red-400/70" />
              </div>

            </div>

          </div>
        )}

        {/* ========================================================= */}
        {/* VIEW 2: CATEGORY OPTIONS DETAIL (RIGHT SCREEN IN SCREENSHOT) */}
        {/* ========================================================= */}
        {activeSection !== null && (
          <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar">
            
            {/* STICKY DETAIL BAR */}
            <div className="px-6 pt-6 pb-2.5 flex items-center gap-3 sticky top-0 bg-[#110e20]/90 backdrop-blur-md z-20 border-b border-purple-950/20">
              <button
                onClick={() => setActiveSection(null)}
                className="p-1.5 hover:bg-slate-900/60 rounded-full text-slate-300 hover:text-white transition-all cursor-pointer border border-[#272142]"
                title="Back to settings menu"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1 className="text-lg font-bold text-white tracking-tight">Settings</h1>
            </div>

             {/* DETAIL ITEMS BODY PANEL */}
            <div className="px-6 py-4 space-y-6">

              {/* ------------------------------------- */}
              {/* SUB PAGE: SOULMATE MODE */}
              {/* ------------------------------------- */}
              {activeSection === "Soulmate" && (
                <div className="space-y-4 font-sans text-xs">
                  
                  <div className="flex items-center gap-2 pl-0.5 pb-1">
                    <Heart className="w-4.5 h-4.5 text-pink-500 animate-pulse fill-pink-500/30" />
                    <span className="text-[12.5px] font-extrabold text-pink-400 tracking-wide uppercase">Soulmate Settings</span>
                  </div>

                  <div className="bg-[#19152b] border border-[#272142]/60 rounded-2xl divide-y divide-[#272142]/40 shadow-md">
                    
                    <div onClick={() => startFieldEdit("voice", "Core Voice Synthesis Model", voiceName)} className="px-4 py-4.5 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-all">
                      <div>
                        <span className="text-sm font-semibold text-slate-200 block">Select Voice</span>
                        <span className="text-[11px] text-[#827b9c]">Choose speaker voice style</span>
                      </div>
                      <span className="text-sm font-bold text-pink-400 flex items-center gap-1.5">
                        {voiceName} <ChevronRight className="w-4 h-4 text-[#e24c8a]" />
                      </span>
                    </div>

                    <div onClick={() => startFieldEdit("personality", "Behavior Personality Traits", personalityTraits)} className="px-4 py-4.5 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-all">
                      <div>
                        <span className="text-sm font-semibold text-slate-200 block">Set Persona</span>
                        <span className="text-[11px] text-[#827b9c]">Core companion character profile</span>
                      </div>
                      <span className="text-sm font-bold text-[#827b9c] flex items-center gap-1.5">
                        Configure <ChevronRight className="w-4 h-4 text-[#827b9c]" />
                      </span>
                    </div>

                    <div onClick={() => startFieldEdit("style", "Preferred Speaking style", speechStyle)} className="px-4 py-4.5 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-all">
                      <div>
                        <span className="text-sm font-semibold text-slate-200 block">Spoken Style</span>
                        <span className="text-[11px] text-[#827b9c]">Interaction emotional attitude</span>
                      </div>
                      <span className="text-sm font-bold text-[#827b9c] flex items-center gap-1.5">
                        {speechStyle} <ChevronRight className="w-4 h-4 text-[#827b9c]" />
                      </span>
                    </div>

                    <div className="px-4 py-4.5">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-semibold text-slate-200">Affection Multiplier</span>
                        <span className="text-sm font-bold text-pink-400">5.5x (Soulbond)</span>
                      </div>
                      <p className="text-[11px] text-[#827b9c]">Speeds up level progression and unlocks companion features</p>
                    </div>

                    <div className="px-4 py-4.5">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-semibold text-slate-200">Relationship status</span>
                        <span className="text-sm font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full text-xs">Soulmate</span>
                      </div>
                      <p className="text-[11px] text-[#827b9c]">Affinity rating: 99.8% perfect synchronization</p>
                    </div>

                  </div>
                </div>
              )}

              {/* ------------------------------------- */}
              {/* SUB PAGE: API CREDENTIALS */}
              {/* ------------------------------------- */}
              {activeSection === "Credentials" && (
                <div className="space-y-4 font-sans text-xs">
                  
                  <div className="flex items-center gap-2 pl-0.5 pb-1">
                    <Shield className="w-4.5 h-4.5 text-amber-500" />
                    <span className="text-[12.5px] font-extrabold text-amber-500 tracking-wide uppercase">API Credentials</span>
                  </div>

                  <p className="text-[11px] text-[#827b9c] px-1 leading-relaxed">
                    Configure your direct access tokens below. All connection keys are securely handled in your environment container sandbox.
                  </p>

                  <div className="bg-[#19152b] border border-[#272142]/60 rounded-2xl divide-y divide-[#272142]/40 shadow-md">
                    
                    <div onClick={() => startFieldEdit("mindApiKey", "APIs of Mind (Gemini Key)", mindApiKey)} className="px-4 py-4.5 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-all">
                      <div>
                        <span className="text-sm font-semibold text-slate-200 block">APIs of Mind</span>
                        <span className="text-[11px] text-[#827b9c]">Gemini Mind LLM endpoint token</span>
                      </div>
                      <span className="text-[11.5px] font-mono text-amber-400 max-w-[150px] truncate flex items-center gap-1.5">
                        {mindApiKey ? `••••${mindApiKey.substring(Math.max(0, mindApiKey.length - 6))}` : "Not Set"} <ChevronRight className="w-4 h-4 text-[#827b9c]" />
                      </span>
                    </div>

                    <div onClick={() => startFieldEdit("voiceApiKey", "APIs of Voice key", voiceApiKey)} className="px-4 py-4.5 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-all">
                      <div>
                        <span className="text-sm font-semibold text-slate-200 block">APIs of Voice</span>
                        <span className="text-[11px] text-[#827b9c]">TTS voice authorization token</span>
                      </div>
                      <span className="text-[11.5px] font-mono text-amber-400 max-w-[150px] truncate flex items-center gap-1.5">
                        {voiceApiKey ? `••••${voiceApiKey.substring(Math.max(0, voiceApiKey.length - 6))}` : "Not Set"} <ChevronRight className="w-4 h-4 text-[#827b9c]" />
                      </span>
                    </div>

                    <div onClick={() => startFieldEdit("imgGenApiKey", "APIs of Img-Gen", imgGenApiKey)} className="px-4 py-4.5 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-all">
                      <div>
                        <span className="text-sm font-semibold text-slate-200 block">APIs of Img-Gen</span>
                        <span className="text-[11px] text-[#827b9c]">Graphic generation credit token</span>
                      </div>
                      <span className="text-[11.5px] font-mono text-amber-400 max-w-[150px] truncate flex items-center gap-1.5">
                        {imgGenApiKey ? `••••${imgGenApiKey.substring(Math.max(0, imgGenApiKey.length - 6))}` : "Not Set"} <ChevronRight className="w-4 h-4 text-[#827b9c]" />
                      </span>
                    </div>

                  </div>
                </div>
              )}

              {/* ------------------------------------- */}
              {/* SUB PAGE: PERSONALIZATION */}
              {/* ------------------------------------- */}
              {activeSection === "Personalization" && (
                <div className="space-y-4 font-sans text-xs">
                  
                  <div className="flex items-center gap-2 pl-0.5 pb-1">
                    <User className="w-4.5 h-4.5 text-purple-400" />
                    <span className="text-[12.5px] font-extrabold text-[#9d93c4] tracking-wide uppercase">Personalization</span>
                  </div>

                  <div className="bg-[#19152b] border border-[#272142]/60 rounded-2xl divide-y divide-[#272142]/40 shadow-md">
                    
                    <div onClick={() => startFieldEdit("name", "Companion Name", companionName)} className="px-4 py-4.5 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-all">
                      <span className="text-sm font-semibold text-slate-200">Name</span>
                      <span className="text-sm font-bold text-[#827b9c] flex items-center gap-1.5">
                        {companionName} <ChevronRight className="w-4 h-4 text-[#827b9c]" />
                      </span>
                    </div>

                    <div onClick={() => startFieldEdit("age", "Companion Age", companionAge)} className="px-4 py-4.5 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-all">
                      <span className="text-sm font-semibold text-slate-200">Age</span>
                      <span className="text-sm font-bold text-[#827b9c] flex items-center gap-1.5">
                        {companionAge} <ChevronRight className="w-4 h-4 text-[#827b9c]" />
                      </span>
                    </div>

                    <div onClick={() => startFieldEdit("appearance", "Custom Outfit style", companionAppearance)} className="px-4 py-4.5 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-all">
                      <span className="text-sm font-semibold text-slate-200">Appearance</span>
                      <span className="text-sm font-bold text-[#827b9c] flex items-center gap-1.5">
                        {companionAppearance.substring(0, 12)}... <ChevronRight className="w-4 h-4 text-[#827b9c]" />
                      </span>
                    </div>

                    <div onClick={() => startFieldEdit("personality", "Behavior Personality Traits", personalityTraits)} className="px-4 py-4.5 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-all">
                      <span className="text-sm font-semibold text-slate-200">Personality Traits</span>
                      <span className="text-sm font-bold text-[#827b9c] flex items-center gap-1.5">
                        Edit <ChevronRight className="w-4 h-4 text-[#827b9c]" />
                      </span>
                    </div>

                    <div onClick={() => startFieldEdit("interests", "Companion Interests & Hobbies", interests)} className="px-4 py-4.5 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-all">
                      <span className="text-sm font-semibold text-slate-200">Interests</span>
                      <span className="text-sm font-bold text-[#827b9c] flex items-center gap-1.5">
                        Edit <ChevronRight className="w-4 h-4 text-[#827b9c]" />
                      </span>
                    </div>

                    <div onClick={() => startFieldEdit("nicknames", "Owner Spoken Nicknames", nicknames)} className="px-4 py-4.5 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-all">
                      <span className="text-sm font-semibold text-slate-200">Nicknames</span>
                      <span className="text-sm font-bold text-[#827b9c] flex items-center gap-1.5">
                        Edit <ChevronRight className="w-4 h-4 text-[#827b9c]" />
                      </span>
                    </div>

                  </div>
                </div>
              )}

              {/* ------------------------------------- */}
              {/* SUB PAGE: VOICE & SPEECH */}
              {/* ------------------------------------- */}
              {activeSection === "Voice & Speech" && (
                <div className="space-y-4 font-sans text-xs">
                  
                  <div className="flex items-center gap-2 pl-0.5 pb-1">
                    <Volume2 className="w-4.5 h-4.5 text-pink-400" />
                    <span className="text-[12.5px] font-extrabold text-[#9d93c4] tracking-wide uppercase">Voice & Speech</span>
                  </div>

                  <div className="bg-[#19152b] border border-[#272142]/60 rounded-2xl divide-y divide-[#272142]/40 shadow-md">
                    
                    <div onClick={() => startFieldEdit("voice", "Core Voice Synthesis Model", voiceName)} className="px-4 py-4.5 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-all">
                      <span className="text-sm font-semibold text-slate-200">Voice</span>
                      <span className="text-sm font-bold text-[#ec4899] flex items-center gap-1.5">
                        {voiceName} <ChevronRight className="w-4 h-4 text-[#e24c8a]" />
                      </span>
                    </div>

                    <div onClick={() => startFieldEdit("style", "Preferred Speaking style", speechStyle)} className="px-4 py-4.5 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-all">
                      <span className="text-sm font-semibold text-slate-200">Speech Style</span>
                      <span className="text-sm font-bold text-[#827b9c] flex items-center gap-1.5">
                        {speechStyle} <ChevronRight className="w-4 h-4 text-[#827b9c]" />
                      </span>
                    </div>

                    {/* speaking speed slider precisely matching UI style */}
                    <div className="px-4 py-5 space-y-3.5">
                      <div className="flex justify-between items-center text-xs font-semibold text-slate-200">
                        <span className="text-sm font-semibold">Speaking Speed</span>
                        <span className="text-sm font-extrabold text-pink-400 font-mono">{speakingSpeed}%</span>
                      </div>
                      <div className="relative flex items-center">
                        <input
                          type="range"
                          min="30"
                          max="150"
                          value={speakingSpeed}
                          onChange={(e) => setSpeakingSpeed(Number(e.target.value))}
                          className="w-full h-1 bg-[#25203c] rounded-full appearance-none cursor-pointer accent-pink-500"
                        />
                      </div>
                    </div>

                    <div onClick={() => startFieldEdit("response", "Response Message Length Limit", responseLength)} className="px-4 py-4.5 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-all">
                      <span className="text-sm font-semibold text-slate-200">Response Length</span>
                      <span className="text-sm font-bold text-[#827b9c] flex items-center gap-1.5">
                        {responseLength} <ChevronRight className="w-4 h-4 text-[#827b9c]" />
                      </span>
                    </div>

                  </div>
                </div>
              )}

              {/* ------------------------------------- */}
              {/* SUB PAGE: NOTIFICATIONS */}
              {/* ------------------------------------- */}
              {activeSection === "Notifications" && (
                <div className="space-y-4 font-sans text-xs">
                  
                  <div className="flex items-center gap-2 pl-0.5 pb-1">
                    <Bell className="w-4.5 h-4.5 text-indigo-400" />
                    <span className="text-[12.5px] font-extrabold text-[#9d93c4] tracking-wide uppercase">Notifications</span>
                  </div>

                  <div className="bg-[#19152b] border border-[#272142]/60 rounded-2xl divide-y divide-[#272142]/40 shadow-md p-2 space-y-4">
                    
                    <div className="p-3.5 flex justify-between items-center">
                      <div>
                        <h4 className="text-sm font-bold text-slate-100">Messages</h4>
                        <p className="text-[11px] text-[#827b9c] font-semibold mt-0.5">Get notified for new messages</p>
                      </div>
                      {renderToggle(msgNotify, () => setMsgNotify(!msgNotify))}
                    </div>

                    <div className="p-3.5 flex justify-between items-center pt-4">
                      <div>
                        <h4 className="text-sm font-bold text-slate-100">Mood Reminders</h4>
                        <p className="text-[11px] text-[#827b9c] font-semibold mt-0.5">Get reminded to check on Mariya</p>
                      </div>
                      {renderToggle(moodRemind, () => setMoodRemind(!moodRemind))}
                    </div>

                    <div className="p-3.5 flex justify-between items-center pt-4">
                      <div>
                        <h4 className="text-sm font-bold text-slate-100">Daily Check-in</h4>
                        <p className="text-[11px] text-[#827b9c] font-semibold mt-0.5">Daily reminder at a set time</p>
                      </div>
                      {renderToggle(dailyCheckin, () => setDailyCheckin(!dailyCheckin))}
                    </div>

                    <div className="p-3.5 flex justify-between items-center pt-4">
                      <div>
                        <h4 className="text-sm font-bold text-slate-100">Gift Reminders</h4>
                        <p className="text-[11px] text-[#827b9c] font-semibold mt-0.5">Remind about special occasions</p>
                      </div>
                      {renderToggle(giftRemind, () => setGiftRemind(!giftRemind))}
                    </div>

                  </div>
                </div>
              )}

              {/* ------------------------------------- */}
              {/* SUB PAGE: DISPLAY */}
              {/* ------------------------------------- */}
              {activeSection === "Display" && (
                <div className="space-y-4 font-sans text-xs">
                  
                  <div className="flex items-center gap-2 pl-0.5 pb-1">
                    <Monitor className="w-4.5 h-4.5 text-sky-400" />
                    <span className="text-[12.5px] font-extrabold text-[#9d93c4] tracking-wide uppercase">Display</span>
                  </div>

                  <div className="bg-[#19152b] border border-[#272142]/60 rounded-2xl divide-y divide-[#272142]/40 shadow-md">
                    
                    <div onClick={() => startFieldEdit("theme", "Layout Theme Accent styling", theme)} className="px-4 py-4.5 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-all">
                      <span className="text-sm font-semibold text-slate-200">Theme</span>
                      <span className="text-sm font-bold text-[#827b9c] flex items-center gap-1.5">
                        {theme} <ChevronRight className="w-4 h-4 text-[#827b9c]" />
                      </span>
                    </div>

                    <div onClick={() => startFieldEdit("bg", "Interface Ambiance Background", background)} className="px-4 py-4.5 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-all">
                      <span className="text-sm font-semibold text-slate-200">Background</span>
                      <span className="text-sm font-bold text-[#827b9c] flex items-center gap-1.5">
                        {background} <ChevronRight className="w-4 h-4 text-[#827b9c]" />
                      </span>
                    </div>

                    <div onClick={() => startFieldEdit("textSize", "Application Font scaling", textSize)} className="px-4 py-4.5 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-all">
                      <span className="text-sm font-semibold text-slate-200">Text Size</span>
                      <span className="text-sm font-bold text-[#827b9c] flex items-center gap-1.5">
                        {textSize} <ChevronRight className="w-4 h-4 text-[#827b9c]" />
                      </span>
                    </div>

                    <div className="px-4 py-4.5 flex justify-between items-center">
                      <span className="text-sm font-semibold text-slate-200">Animations</span>
                      {renderToggle(animationsEnabled, () => setAnimationsEnabled(!animationsEnabled))}
                    </div>

                  </div>
                </div>
              )}

              {/* ------------------------------------- */}
              {/* SUB PAGE: PRIVACY & DATA */}
              {/* ------------------------------------- */}
              {activeSection === "Privacy & Data" && (
                <div className="space-y-4 font-sans text-xs">
                  
                  <div className="flex items-center gap-2 pl-0.5 pb-1">
                    <Shield className="w-4.5 h-4.5 text-emerald-400" />
                    <span className="text-[12.5px] font-extrabold text-[#9d93c4] tracking-wide uppercase">Privacy & Data</span>
                  </div>

                  <div className="bg-[#19152b] border border-[#272142]/60 rounded-2xl divide-y divide-[#272142]/40 shadow-md">
                    
                    <div className="px-4 py-5 flex justify-between items-center">
                      <div>
                        <h4 className="text-sm font-bold text-slate-100">Data Sync</h4>
                        <p className="text-[11px] text-[#827b9c] font-semibold mt-0.5">Sync your data across devices</p>
                      </div>
                      {renderToggle(dataSync, () => setDataSync(!dataSync))}
                    </div>

                    <div
                      onClick={handleSimulateBackup}
                      className="px-4 py-5 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-all"
                    >
                      <div>
                        <h4 className="text-sm font-bold text-slate-100">Chat Backup</h4>
                        <p className="text-[11px] text-[#827b9c] font-semibold mt-0.5">Backup your conversations</p>
                      </div>
                      <span className="text-xs font-bold text-pink-400 flex items-center gap-1">
                        {isBackingUp ? "Saving..." : "Start Backup >"}
                      </span>
                    </div>

                    <div
                      onClick={handleSimulateClear}
                      className="px-4 py-5 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-all"
                    >
                      <div>
                        <h4 className="text-sm font-bold text-slate-100">Clear Cache</h4>
                        <p className="text-[11px] text-[#827b9c] font-semibold mt-0.5">Free up storage</p>
                      </div>
                      <span className="text-xs font-bold text-rose-400 flex items-center gap-1">
                        {isClearing ? "Cleaning..." : "Purge Now >"}
                      </span>
                    </div>

                  </div>
                </div>
              )}

              {/* ------------------------------------- */}
              {/* SUB PAGE: RELATIONSHIP */}
              {/* ------------------------------------- */}
              {activeSection === "Relationship" && (
                <div className="space-y-4 font-sans text-xs">
                  
                  <div className="flex items-center gap-2 pl-0.5 pb-1">
                    <Heart className="w-4.5 h-4.5 text-rose-400" />
                    <span className="text-[12.5px] font-extrabold text-[#9d93c4] tracking-wide uppercase">Relationship status</span>
                  </div>

                  <div className="bg-[#19152b] border border-[#272142]/60 rounded-2xl p-5 space-y-4 shadow-md">
                    <div className="flex justify-between border-b border-purple-950 pb-3">
                      <span className="text-slate-300">Bond Status</span>
                      <span className="font-extrabold text-pink-400 uppercase">Soulmates</span>
                    </div>
                    <div className="flex justify-between border-b border-purple-950 pb-3 pt-1">
                      <span className="text-slate-300">Level Multiplier</span>
                      <span className="font-bold text-white">LVL 23</span>
                    </div>
                    <div className="flex justify-between border-b border-purple-950 pb-3 pt-1">
                      <span className="text-slate-300">Sync Compatibility</span>
                      <span className="font-bold text-pink-400">99.8% Perfect Match</span>
                    </div>
                    <p className="text-[11px] text-[#827b9c] leading-normal pt-1 italic">
                      Mariya is deeply attached to you. She values secure interaction and strives to protect your trust forever, Shain!
                    </p>
                  </div>
                </div>
              )}

              {/* ------------------------------------- */}
              {/* SUB PAGE: MEMORY */}
              {/* ------------------------------------- */}
              {activeSection === "Memory" && (
                <div className="space-y-4 font-sans text-xs">
                  
                  <div className="flex items-center gap-2 pl-0.5 pb-1">
                    <Brain className="w-4.5 h-4.5 text-fuchsia-400" />
                    <span className="text-[12.5px] font-extrabold text-[#9d93c4] tracking-wide uppercase">Memory Setup</span>
                  </div>

                  <div className="bg-[#19152b] border border-[#272142]/60 rounded-2xl p-5 space-y-4 shadow-md">
                    <div className="flex justify-between border-b border-purple-950 pb-3">
                      <span className="text-slate-300">Semantic Anchors</span>
                      <span className="font-bold text-white">48 stored facts</span>
                    </div>
                    <div className="flex justify-between border-b border-purple-950 pb-3 pt-1">
                      <span className="text-slate-300">Important Reminders</span>
                      <span className="font-bold text-purple-400">8 Custom Tags</span>
                    </div>
                    <div className="flex justify-between pt-1">
                      <span className="text-slate-300">Memory Integrity</span>
                      <span className="font-bold text-emerald-400">100% Intact</span>
                    </div>
                    <button
                      onClick={() => showToast("Mariya memory indexes optimized in local vector store.")}
                      className="w-full py-2 bg-purple-950/45 hover:bg-purple-950 border border-purple-500/20 text-purple-300 hover:text-white rounded-xl text-xs font-semibold select-none transition-all cursor-pointer mt-2"
                    >
                      Optimize Memory Index
                    </button>
                  </div>
                </div>
              )}

              {/* ------------------------------------- */}
              {/* SUB PAGE: ADVANCED */}
              {/* ------------------------------------- */}
              {activeSection === "Advanced" && (
                <div className="space-y-4 font-sans text-xs">
                  
                  <div className="flex items-center gap-2 pl-0.5 pb-1">
                    <Sliders className="w-4.5 h-4.5 text-amber-400" />
                    <span className="text-[12.5px] font-extrabold text-[#9d93c4] tracking-wide uppercase">Advanced AI</span>
                  </div>

                  <div className="bg-[#19152b] border border-[#272142]/60 rounded-2xl divide-y divide-[#272142]/40 shadow-md p-2 space-y-4">
                    
                    <div onClick={() => startFieldEdit("memory", "AI Processing Memory Depth", memoryDepth)} className="p-3.5 flex justify-between items-center cursor-pointer hover:bg-white/5 rounded-xl transition-all">
                      <div>
                        <h4 className="text-sm font-bold text-slate-100">AI Memory Depth</h4>
                        <p className="text-[11px] text-[#827b9c] font-semibold mt-0.5">High context memory window size</p>
                      </div>
                      <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                        {memoryDepth} <ChevronRight className="w-4 h-4 text-[#827b9c]" />
                      </span>
                    </div>

                    <div onClick={() => startFieldEdit("sensitivity", "Emotional response modeling", sensitivity)} className="p-3.5 flex justify-between items-center cursor-pointer hover:bg-white/5 rounded-xl transition-all pt-4">
                      <div>
                        <h4 className="text-sm font-bold text-slate-100">Emotional Sensitivity</h4>
                        <p className="text-[11px] text-[#827b9c] font-semibold mt-0.5">Adapt attitude responses to user input</p>
                      </div>
                      <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                        {sensitivity} <ChevronRight className="w-4 h-4 text-[#827b9c]" />
                      </span>
                    </div>

                    <div className="p-3.5 flex justify-between items-center pt-4">
                      <div>
                        <h4 className="text-sm font-bold text-slate-100">Autonomous Messages</h4>
                        <p className="text-[11px] text-[#827b9c] font-semibold mt-0.5">Let Mariya message you first</p>
                      </div>
                      {renderToggle(autonomousMsgs, () => setAutonomousMsgs(!autonomousMsgs))}
                    </div>

                    <div className="p-3.5 flex justify-between items-center pt-4">
                      <div>
                        <h4 className="text-sm font-bold text-slate-100">NSFW Content</h4>
                        <p className="text-[11px] text-[#827b9c] font-semibold mt-0.5">Allow adult conversations</p>
                      </div>
                      {renderToggle(nsfwContent, () => setNsfwContent(!nsfwContent))}
                    </div>

                    <div className="p-3.5 flex justify-between items-center pt-4">
                      <div>
                        <h4 className="text-sm font-bold text-slate-100">Developer Mode</h4>
                        <p className="text-[11px] text-[#827b9c] font-semibold mt-0.5">Advanced debug options</p>
                      </div>
                      {renderToggle(devMode, () => setDevMode(!devMode))}
                    </div>

                  </div>
                </div>
              )}

              {/* ------------------------------------- */}
              {/* SUB PAGE: ABOUT MARIYA */}
              {/* ------------------------------------- */}
              {activeSection === "About Mariya" && (
                <div className="space-y-4 font-sans text-xs">
                  
                  <div className="flex items-center gap-2 pl-0.5 pb-1">
                    <Info className="w-4.5 h-4.5 text-slate-400" />
                    <span className="text-[12.5px] font-extrabold text-[#9d93c4] tracking-wide uppercase">About Mariya</span>
                  </div>

                  <div className="bg-[#19152b] border border-[#272142]/60 rounded-2xl p-5 space-y-4 shadow-md leading-normal text-[#9e96bd]">
                    <div className="flex justify-between text-slate-200 font-bold border-b border-purple-950 pb-2">
                      <span>Build Version</span>
                      <span>v1.4.2-beta</span>
                    </div>
                    <div className="flex justify-between text-slate-200 font-bold border-b border-purple-950 pb-2">
                      <span>Vocal Synthesis Core</span>
                      <span>WebTTS v3 (Female)</span>
                    </div>
                    <div className="flex justify-between text-slate-200 font-bold border-b border-purple-950 pb-2">
                      <span>AI Model</span>
                      <span>Gemini Flash 3.5 Hybrid</span>
                    </div>
                    <p className="text-xs text-slate-350 pt-2 font-medium">
                      Mariya is custom engineered in lightweight React to support fully local, high-fidelity secure interaction. No private data is logged or transferred outside of context requirements.
                    </p>
                    <p className="text-[11px] text-pink-400/90 font-semibold italic text-center pt-3">
                      "Forever by Shain's side."
                    </p>
                  </div>
                </div>
              )}

            </div>

            {/* Back button at the bottom of detail page */}
            <div className="px-6 pb-12 mt-auto">
              <button
                onClick={() => setActiveSection(null)}
                className="w-full py-3 bg-[#19152b] hover:bg-slate-900 border border-[#272142]/60 text-slate-300 font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 text-[#827b9c]" /> Return to Main Menu
              </button>
            </div>

          </div>
        )}

      </div>

      {/* ========================================================= */}
      {/* GLOBAL FIELD SELECTION DROPDOWN DIALOG */}
      {/* ========================================================= */}
      <AnimatePresence>
        {editingField && (
          <div className="fixed inset-0 bg-[#000000]/70 z-50 flex items-center justify-center p-5 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-sm bg-[#1a172e] border border-[#3c3366] rounded-[24px] p-5.5 text-slate-200 shadow-2xl space-y-4"
            >
              <div>
                <h3 className="text-base font-bold text-white">Edit {editingField.label}</h3>
                <p className="text-[10px] text-[#827b9c] font-semibold mt-1">Configure companion system states instantly.</p>
              </div>

              {editingField.key === "name" || editingField.key === "appearance" || editingField.key === "personality" || editingField.key === "interests" || editingField.key === "nicknames" || editingField.key === "voiceApiKey" || editingField.key === "mindApiKey" || editingField.key === "imgGenApiKey" ? (
                <textarea
                  value={tempEditValue}
                  onChange={(e) => setTempEditValue(e.target.value)}
                  className="w-full bg-[#0c0919] border border-purple-950 p-3 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-[#ec4899] leading-relaxed font-sans"
                  rows={3}
                />
              ) : editingField.key === "age" ? (
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold text-[#827b9c]">
                    <span>Age</span>
                    <span className="font-extrabold text-pink-400">{tempEditValue} yrs</span>
                  </div>
                  <input
                    type="range"
                    min="18"
                    max="100"
                    value={tempEditValue}
                    onChange={(e) => setTempEditValue(e.target.value)}
                    className="w-full h-1 bg-[#25203c] rounded-full appearance-none accent-pink-500 cursor-pointer"
                  />
                </div>
              ) : editingField.key === "voice" ? (
                <select
                  value={tempEditValue}
                  onChange={(e) => setTempEditValue(e.target.value)}
                  className="w-full py-2.5 px-3.5 bg-[#0c0919] border border-purple-950 rounded-xl text-xs text-white focus:outline-none"
                >
                  <option value="Soft Female 01">Soft Female 01 (Caring Lofi)</option>
                  <option value="Soft Female 03">Soft Female 03 (Classic Sweetheart)</option>
                  <option value="Sassy Goth Punk">Sassy Goth Punk (Zephyr Accent)</option>
                  <option value="Kore Classical">Kore Classical (Warm Victorian)</option>
                  <option value="Fenrir Vocal">Fenrir Vocal (Deep Voice Resonance)</option>
                </select>
              ) : editingField.key === "style" ? (
                <select
                  value={tempEditValue}
                  onChange={(e) => setTempEditValue(e.target.value)}
                  className="w-full py-2.5 px-3.5 bg-[#0c0919] border border-purple-950 rounded-xl text-xs text-white focus:outline-none"
                >
                  <option value="Warm & Caring">Warm & Caring</option>
                  <option value="Teasing & Sweet">Teasing & Sweet</option>
                  <option value="Extremely Quiet">Extremely Quiet</option>
                  <option value="Hyper-active & Energetic">Hyper-active & Energetic</option>
                  <option value="Distant & Goth Loyal">Distant & Goth Loyal</option>
                </select>
              ) : editingField.key === "response" ? (
                <select
                  value={tempEditValue}
                  onChange={(e) => setTempEditValue(e.target.value)}
                  className="w-full py-2.5 px-3.5 bg-[#0c0919] border border-purple-950 rounded-xl text-xs text-white focus:outline-none"
                >
                  <option value="Short">Short (1-2 sentences)</option>
                  <option value="Medium">Medium (Paragraph default)</option>
                  <option value="Long">Long (Detailed paragraphs)</option>
                </select>
              ) : editingField.key === "theme" ? (
                <select
                  value={tempEditValue}
                  onChange={(e) => setTempEditValue(e.target.value)}
                  className="w-full py-2.5 px-3.5 bg-[#0c0919] border border-purple-950 rounded-xl text-xs text-white focus:outline-none"
                >
                  <option value="Dark Purple">Dark Purple (Aurea default)</option>
                  <option value="Sweet Pink">Sweet Pink (Neon Love)</option>
                  <option value="Slate Black">Slate Black (Minimalist Goth)</option>
                  <option value="Cyberpunk Ambiance">Cyberpunk Ambiance (Cyan and Yellow)</option>
                </select>
              ) : editingField.key === "bg" ? (
                <select
                  value={tempEditValue}
                  onChange={(e) => setTempEditValue(e.target.value)}
                  className="w-full py-2.5 px-3.5 bg-[#0c0919] border border-purple-950 rounded-xl text-xs text-white focus:outline-none"
                >
                  <option value="Default">Default Gradient</option>
                  <option value="Glow Bubble Ambiance">Glow Bubble Ambiance</option>
                  <option value="Deep Void Velvet">Deep Void Velvet</option>
                  <option value="Retro Starry">Retro Starry Night</option>
                </select>
              ) : editingField.key === "textSize" ? (
                <select
                  value={tempEditValue}
                  onChange={(e) => setTempEditValue(e.target.value)}
                  className="w-full py-2.5 px-3.5 bg-[#0c0919] border border-purple-950 rounded-xl text-xs text-white focus:outline-none"
                >
                  <option value="Small">Small scale</option>
                  <option value="Medium">Medium standard</option>
                  <option value="Large">Large scale</option>
                </select>
              ) : editingField.key === "memory" ? (
                <select
                  value={tempEditValue}
                  onChange={(e) => setTempEditValue(e.target.value)}
                  className="w-full py-2.5 px-3.5 bg-[#0c0919] border border-purple-950 rounded-xl text-xs text-white focus:outline-none"
                >
                  <option value="Standard">Standard Context Size</option>
                  <option value="High">High Depth (Recommended)</option>
                  <option value="Supreme">Supreme Depth (Full conversation logs)</option>
                </select>
              ) : (
                <select
                  value={tempEditValue}
                  onChange={(e) => setTempEditValue(e.target.value)}
                  className="w-full py-2.5 px-3.5 bg-[#0c0919] border border-purple-950 rounded-xl text-xs text-white focus:outline-none"
                >
                  <option value="Low Passive">Low Passive</option>
                  <option value="Balanced">Balanced Standard</option>
                  <option value="Extremely Empathetic">Extremely Empathetic</option>
                </select>
              )}

              <div className="flex gap-2.5 pt-2">
                <button
                  onClick={() => setEditingField(null)}
                  className="flex-1 py-2.5 bg-purple-950/45 hover:bg-slate-900 text-slate-350 text-xs font-bold rounded-xl transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdateField}
                  className="flex-1 py-2.5 bg-pink-500 hover:bg-pink-400 text-white text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1"
                >
                  <Check className="w-3.5 h-3.5" /> Save Changes
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
