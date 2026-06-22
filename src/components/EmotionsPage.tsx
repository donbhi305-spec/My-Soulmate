import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, Info, Heart, Shield, Activity, Star, Eye, Settings, Home, Sparkles } from "lucide-react";
import { CompanionStats } from "../types";

interface EmotionsPageProps {
  stats: CompanionStats;
  onBack: () => void;
  onOpenSettings: () => void;
}

export function EmotionsPage({ stats, onBack, onOpenSettings }: EmotionsPageProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  // Detailed status definitions styled exactly matching the pixel-perfect design screenshot
  const statusItems = [
    {
      id: "affection",
      label: "Affection",
      emoji: "❤️",
      glowBg: "rgba(244, 63, 94, 0.25)",
      barColor: "bg-[#ec4899]",
      textColor: "text-[#ec4899]",
      val: stats.affection || 78,
    },
    {
      id: "trust",
      label: "Trust",
      emoji: "🛡️",
      glowBg: "rgba(14, 165, 233, 0.25)",
      barColor: "bg-[#38bdf8]",
      textColor: "text-[#38bdf8]",
      val: stats.trust || 65,
    },
    {
      id: "happiness",
      label: "Happiness",
      emoji: "😊",
      glowBg: "rgba(234, 179, 8, 0.25)",
      barColor: "bg-[#facc15]",
      textColor: "text-[#facc15]",
      val: stats.happiness || 91,
    },
    {
      id: "interest",
      label: "Interest",
      emoji: "⭐",
      glowBg: "rgba(168, 85, 247, 0.25)",
      barColor: "bg-[#c084fc]",
      textColor: "text-[#c084fc]",
      val: stats.interest || 74,
    },
    {
      id: "anger",
      label: "Anger",
      emoji: "😡",
      glowBg: "rgba(239, 68, 68, 0.25)",
      barColor: "bg-[#ef4444]",
      textColor: "text-[#ef4444]",
      val: stats.anger || 12,
    },
    {
      id: "sadness",
      label: "Sadness",
      emoji: "😰",
      glowBg: "rgba(59, 130, 246, 0.25)",
      barColor: "bg-[#60a5fa]",
      textColor: "text-[#60a5fa]",
      val: stats.sadness || 7,
    },
    {
      id: "fear",
      label: "Fear",
      emoji: "😨",
      glowBg: "rgba(16, 185, 129, 0.25)",
      barColor: "bg-[#34d399]",
      textColor: "text-[#34d399]",
      val: stats.fear || 3,
    },
    {
      id: "embarrassment",
      label: "Embarrassment",
      emoji: "😳",
      glowBg: "rgba(168, 85, 247, 0.25)",
      barColor: "bg-[#a855f7]",
      textColor: "text-[#c084fc]",
      val: stats.embarrassment || 25,
    },
    {
      id: "energy",
      label: "Energy",
      emoji: "⚡",
      glowBg: "rgba(249, 115, 22, 0.25)",
      barColor: "bg-[#fb923c]",
      textColor: "text-[#fb923c]",
      val: stats.energy || 68,
    },
  ];

  return (
    <div className="flex-1 flex flex-col w-full h-full bg-[#110e20] text-slate-100 select-none overflow-y-auto no-scrollbar relative min-h-screen">
      
      {/* Soft rich violet atmosphere highlights */}
      <div className="absolute top-[5%] left-[20%] w-[250px] h-[250px] rounded-full bg-purple-900/10 blur-[110px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[200px] h-[200px] rounded-full bg-pink-900/10 blur-[90px] pointer-events-none" />

      {/* STICKY HEADER */}
      <div className="w-full px-6 pt-6 pb-4 flex items-center justify-between sticky top-0 bg-[#110e20]/90 backdrop-blur-xl z-20 border-b border-purple-950/20 relative">
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-1.5 hover:bg-slate-900/60 rounded-full text-slate-300 hover:text-white transition-all cursor-pointer"
            title="Menu options"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Absolute floating settings & navigation dropdown */}
          <AnimatePresence>
            {menuOpen && (
              <>
                {/* Backdrop overlay */}
                <div className="fixed inset-0 z-30" onClick={() => setMenuOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 mt-2 w-56 bg-[#161424] border border-[#2e274b] rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.6)] z-45 p-2 text-slate-200"
                >
                  <div className="px-3 py-1.5 border-b border-slate-800 mb-1 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-pink-400 tracking-wider uppercase">Menu</span>
                    <Sparkles className="w-3 h-3 text-pink-400 animate-pulse fill-pink-400" />
                  </div>

                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenSettings();
                    }}
                    className="w-full text-left px-3 py-2 text-xs font-semibold text-white hover:bg-purple-950/50 rounded-xl flex items-center gap-2.5 transition-all cursor-pointer"
                  >
                    <Settings className="w-4 h-4 text-purple-450" />
                    Full Settings Panel
                  </button>

                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      onBack();
                    }}
                    className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-350 hover:bg-purple-950/50 rounded-xl flex items-center gap-2.5 transition-all cursor-pointer border-t border-slate-800/60 mt-1 pt-2"
                  >
                    <Home className="w-4 h-4 text-slate-400" />
                    Back to Home
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        <span className="text-[17px] font-bold tracking-tight text-white font-sans flex items-center gap-2">
          <span className="text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.7)] text-sm">✦</span>
          <span>Emotion Monitor</span>
          <span className="text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.7)] text-sm">✦</span>
        </span>

        <button
          onClick={() => alert("Mariya's real-time emotional status analysis panel.")}
          className="p-1.5 hover:bg-slate-900/60 rounded-full text-slate-300 hover:text-white transition-all cursor-pointer"
          title="Information"
        >
          <Info className="w-5.5 h-5.5" />
        </button>
      </div>

      <div className="px-6 py-4 space-y-6 z-10 flex-grow pb-12">

        {/* CURRENT MOOD CARD */}
        <div className="bg-[#19152b] border border-[#272142]/60 rounded-[28px] p-4.5 flex items-center justify-between h-[106px] relative overflow-hidden shadow-[0_4px_25px_rgba(0,0,0,0.35)]">
          {/* Internal ambient glowing bulb overlay */}
          <div className="absolute -left-10 top-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-purple-500/10 blur-2xl pointer-events-none" />
          
          <div className="flex items-center gap-4 relative z-10">
            {/* Round glowing purple mood element */}
            <div className="relative w-15 h-15 rounded-full bg-[#261f44] flex items-center justify-center border border-purple-500/30 shadow-[0_0_20px_rgba(168,85,247,0.4)]">
              {/* Subtle inner bloom */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-500/20 to-transparent pointer-events-none" />
              <span className="text-3xl drop-shadow-[0_2px_10px_rgba(168,85,247,0.4)]">😊</span>
            </div>

            <div>
              <span className="text-[#8883aa] text-xs font-semibold tracking-wide font-sans">
                Current Mood
              </span>
              <h3 className="text-2xl font-extrabold text-[#f43f5e] tracking-tight font-sans drop-shadow-[0_2px_8px_rgba(244,63,94,0.2)] mt-0.5">
                Happy
              </h3>
            </div>
          </div>

          {/* Golden locks companion portrait flush aligned on right */}
          <div className="absolute right-0 bottom-0 top-0 w-[120px] overflow-hidden select-none touch-none">
            <img
              src="/src/assets/images/veltrixa_portrait_1782100897341.jpg"
              alt="Mariya Happy Face"
              className="w-full h-[155px] object-cover object-top scale-105 translate-y-3 brightness-[1.02]"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* EMOTION STATUS LIST PANEL */}
        <div className="space-y-3">
          <span className="text-[13px] font-bold text-[#827b9c] tracking-wider font-sans uppercase block pl-1">
            Emotion Status
          </span>

          <div className="bg-[#19152b] border border-[#272142]/60 rounded-[28px] p-5 space-y-4.5 shadow-[0_4px_25px_rgba(0,0,0,0.3)]">
            
            {statusItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between font-sans">
                
                {/* Icon box and category title */}
                <div className="flex items-center gap-3">
                  <div
                    className="w-[34px] h-[34px] rounded-full flex items-center justify-center text-sm border border-white/5 transition-transform hover:scale-105 shadow-inner"
                    style={{
                      backgroundColor: item.glowBg,
                      boxShadow: `0 0 14px ${item.glowBg}`
                    }}
                  >
                    <span className="drop-shadow-sm">{item.emoji}</span>
                  </div>
                  <span className="text-[13.5px] font-bold text-slate-200">
                    {item.label}
                  </span>
                </div>

                {/* Progress track & label precision alignment matching screenshot */}
                <div className="flex items-center gap-3.5 w-[164px] justify-end">
                  
                  {/* Slider rail */}
                  <div className="flex-1 bg-slate-950/80 h-1.5 rounded-full overflow-hidden p-[0.3px]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.val}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className={`${item.barColor} h-full rounded-full`}
                      style={{
                        boxShadow: `0 0 10px var(--tw-shadow-color, ${item.textColor})`
                      }}
                    />
                  </div>

                  {/* Percentage state */}
                  <span className={`text-[12.5px] font-extrabold tracking-tight font-sans min-w-[34px] text-right ${item.textColor}`}>
                    {item.val}%
                  </span>

                </div>

              </div>
            ))}

          </div>
        </div>

        {/* TIMELINE ANALYSIS PLOT */}
        <div className="space-y-3">
          <div className="bg-[#19152b] border border-[#272142]/60 rounded-[28px] p-5 shadow-[0_4px_25px_rgba(0,0,0,0.3)]">
            
            <div className="mb-3.5 pl-1">
              <span className="text-14px font-bold text-white font-sans flex items-center gap-1.5">
                <span>Emotion History</span>
                <span className="text-[#827b9c] font-semibold text-[13px]">(Today)</span>
              </span>
            </div>

            {/* Glowing spline with grids & peak dots */}
            <div className="w-full h-[96px] bg-[#0c0919] rounded-[20px] border border-purple-950/20 relative p-1 mt-1 overflow-hidden">
              
              {/* Graphic background dashed gridlines */}
              <div className="absolute inset-0 flex flex-col justify-between py-5 opacity-10 pointer-events-none">
                <div className="w-full border-t border-dashed border-white" />
                <div className="w-full border-t border-dashed border-white" />
                <div className="w-full border-t border-dashed border-white" />
              </div>

              {/* Vertical timeline division lanes */}
              <div className="absolute inset-0 flex justify-between px-6 pointer-events-none opacity-5">
                <div className="h-full border-l border-dashed border-white" />
                <div className="h-full border-l border-dashed border-white" />
                <div className="h-full border-l border-dashed border-white" />
                <div className="h-full border-l border-dashed border-white" />
                <div className="h-full border-l border-dashed border-white" />
              </div>

              {/* Precise Vector Spline representing historical states */}
              <svg
                className="absolute inset-0 w-full h-[74px]"
                viewBox="0 0 100 30"
                preserveAspectRatio="none"
              >
                <defs>
                  {/* Glowing neon pink gradient under-curve fill */}
                  <linearGradient id="curveFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ec4899" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#ec4899" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Ribbon fill area */}
                <path
                  d="M 0 30 L 0 24 C 12 21, 22 23, 30 20 C 42 16, 48 10, 52 11 C 60 12, 68 25, 78 20 C 88 18, 94 23, 100 15 L 100 30 Z"
                  fill="url(#curveFill)"
                  stroke="none"
                />
                
                {/* Fine spline render */}
                <path
                  d="M 0 24 C 12 21, 22 23, 30 20 C 42 16, 48 10, 52 11 C 60 12, 68 25, 78 20 C 88 18, 94 23, 100 15"
                  className="stroke-[#ec4899] fill-none animate-pulse"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />

                {/* Sub nodes peaks representing intermediate checkpoints */}
                <circle cx="12" cy="22.5" r="1.1" className="fill-pink-300" />
                <circle cx="30" cy="20" r="1.1" className="fill-pink-300" />
                <circle cx="78" cy="20" r="1.1" className="fill-pink-300" />
                <circle cx="100" cy="15" r="1.1" className="fill-[#ec4899]" />
                
                {/* Neon-highlighted peak coordinates exact match */}
                <circle
                  cx="52"
                  cy="11"
                  r="2.8"
                  className="fill-[#ec4899] stroke-[#110e20] stroke-[0.8]"
                />
              </svg>

              {/* Pulsing halo over peak dot */}
              <div
                className="absolute w-5 h-5 bg-pink-500/30 rounded-full blur-[4px] pointer-events-none animate-ping"
                style={{
                  left: "52%",
                  top: "15%",
                  transform: "translate(-50%, -50%)"
                }}
              />

              {/* Horizontal time markings positioned perfectly on bottom rail */}
              <div className="absolute bottom-2.5 inset-x-[18px] flex justify-between text-[10px] font-bold text-[#827b9c] font-sans pointer-events-none opacity-85">
                <span>00:00</span>
                <span>06:00</span>
                <span>12:00</span>
                <span>18:00</span>
                <span>24:00</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
