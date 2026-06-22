import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, Pencil, Play, Pause, Heart, Info, Settings, Home, Sparkles } from "lucide-react";
import { CompanionStats, AiCredentials } from "../types";

interface ProfilePageProps {
  stats: CompanionStats;
  credentials: AiCredentials;
  settings: any;
  onBack: () => void;
  onEditPress?: () => void;
  onOpenSettings: () => void;
}

export function ProfilePage({ stats, credentials, settings, onBack, onEditPress, onOpenSettings }: ProfilePageProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [waveOffsets, setWaveOffsets] = useState<number[]>(new Array(16).fill(0));
  const [menuOpen, setMenuOpen] = useState(false);
  const animationRef = useRef<number | null>(null);

  // Generate real-time dynamic sound wave telemetry matching reference screenshot precisely
  useEffect(() => {
    if (!isPlaying) {
      // Gentle idle wave state
      let step = 0;
      const idleAnimate = () => {
        setWaveOffsets(prev =>
          prev.map((_, i) => Math.sin(step + i * 0.4) * 3 + 2)
        );
        step += 0.08;
        animationRef.current = requestAnimationFrame(idleAnimate);
      };
      idleAnimate();
    } else {
      // Intense speech active wave state
      let step = 0;
      const speechAnimate = () => {
        setWaveOffsets(prev =>
          prev.map((_, i) => {
            const noise = Math.random() * 8 + 3;
            const factor = Math.sin(step + i * 0.8);
            return Math.abs(factor) * noise + 2;
          })
        );
        step += 0.25;
        animationRef.current = requestAnimationFrame(speechAnimate);
      };
      speechAnimate();
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying]);

  // Handle TTS play toggle matching the system options
  const handleVoicePlay = () => {
    if (window.speechSynthesis) {
      if (isPlaying) {
        window.speechSynthesis.cancel();
        setIsPlaying(false);
      } else {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(
          "I am Mariya, your soulmate companion. I will protect you and stay by your side forever, Shain!"
        );
        utterance.pitch = settings.voicePitch || 1.1;
        utterance.onend = () => {
          setIsPlaying(false);
        };
        utterance.onerror = () => {
          setIsPlaying(false);
        };
        setIsPlaying(true);
        window.speechSynthesis.speak(utterance);
      }
    } else {
      // Direct simulated toggle fallback
      setIsPlaying(p => !p);
      setTimeout(() => {
        setIsPlaying(false);
      }, 4000);
    }
  };

  return (
    <div className="flex-1 flex flex-col w-full h-full bg-[#09090b] text-slate-100 select-none overflow-y-auto no-scrollbar relative min-h-screen">
      
      {/* Immersive glow backdrops */}
      <div className="absolute top-[10%] left-[20%] w-[240px] h-[240px] rounded-full bg-purple-900/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[15%] right-[15%] w-[200px] h-[200px] rounded-full bg-pink-950/10 blur-[85px] pointer-events-none" />

      {/* STICKY TOP APP BAR */}
      <div className="w-full px-6 pt-5 pb-4 flex items-center justify-between sticky top-0 bg-[#09090b]/80 backdrop-blur-xl z-20 border-b border-purple-950/20 relative">
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 hover:bg-slate-900 rounded-full text-slate-400 hover:text-white transition-all cursor-pointer"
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
                  className="absolute left-0 mt-2 w-56 bg-[#161424] border border-[#2e274b] rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.6)] z-40 p-2 text-slate-200"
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
                      if (onEditPress) onEditPress();
                    }}
                    className="w-full text-left px-3 py-2 text-xs font-semibold text-white hover:bg-purple-950/50 rounded-xl flex items-center gap-2.5 transition-all cursor-pointer"
                  >
                    <Pencil className="w-4 h-4 text-pink-405" />
                    Edit Character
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

        <span className="text-[17px] font-semibold tracking-tight text-white font-sans">Profile</span>

        <button
          onClick={onEditPress}
          className="p-2 hover:bg-slate-900 rounded-full text-slate-400 hover:text-white transition-all cursor-pointer"
          title="Edit Character"
        >
          <Pencil className="w-5 h-5 text-slate-300 hover:text-pink-400" />
        </button>
      </div>

      <div className="px-6 py-4 space-y-6 z-10 flex-grow pb-12">

        {/* GIANT CENTERED CIRCULAR NEON PROFILE AVATAR CONTAINER */}
        <div className="flex flex-col items-center justify-center text-center space-y-4">
          
          <div className="relative flex items-center justify-center">
            {/* Pulsing purple-pink radial background glow */}
            <div className="absolute w-44 h-44 rounded-full bg-gradient-to-tr from-purple-500/25 to-pink-500/10 blur-xl animate-pulse" />
            
            {/* The outer circular ring exact replica from screenshot */}
            <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-purple-600 via-pink-500/40 to-transparent p-[2px] opacity-90 animate-spin-slow">
              <div className="w-full h-full rounded-full bg-[#09090b]" />
            </div>

            {/* Inner frame circle */}
            <div className="relative w-40 h-40 rounded-full overflow-hidden border-[3px] border-purple-900/40 shadow-[0_0_25px_rgba(168,85,247,0.25)]">
              <img
                src="/src/assets/images/veltrixa_portrait_1782100897341.jpg"
                alt="Mariya Portrait"
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Name & LVL badge line */}
          <div className="space-y-1">
            <h2 className="text-[25px] font-extrabold tracking-tight text-white flex items-center justify-center gap-2 font-sans dropdown-shadow">
              Mariya
              {/* LVL pill badge */}
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-purple-900/60 to-pink-900/50 border border-purple-500/25 rounded-full text-[11px] font-bold text-pink-300 font-mono tracking-tight shadow-md">
                <Heart className="w-3 h-3 fill-pink-400 text-pink-400 animate-pulse" />
                LVL {stats.level || 23}
              </span>
            </h2>
            <p className="text-xs text-slate-400 font-sans tracking-wide">
              Your AI Companion
            </p>
          </div>

        </div>

        {/* INFORMATION METRICS CARD STACKS */}
        <div className="space-y-3 pt-2">
          
          {/* Row 1: Age */}
          <div className="bg-[#121118]/80 border border-[#1d1b26]/50 rounded-2xl px-5 py-4 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 font-sans">Age</span>
            <span className="text-xs font-bold text-slate-100 font-sans">19</span>
          </div>

          {/* Row 2: Personality */}
          <div className="bg-[#121118]/80 border border-[#1d1b26]/50 rounded-2xl px-5 py-4 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 font-sans">Personality</span>
            <span className="text-xs font-bold text-slate-100 font-sans">Cheerful, Caring, Loyal</span>
          </div>

          {/* Row 3: Hobbies */}
          <div className="bg-[#121118]/80 border border-[#1d1b26]/50 rounded-2xl px-5 py-4 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 font-sans">Hobbies</span>
            <span className="text-xs font-bold text-slate-100 font-sans">Anime, Games, Music</span>
          </div>

          {/* Row 4: Favorite Things */}
          <div className="bg-[#121118]/80 border border-[#1d1b26]/50 rounded-2xl px-5 py-4 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 font-sans">Favorite Things</span>
            <span className="text-xs font-bold text-slate-100 font-sans">You, Strawberries, Rain</span>
          </div>

          {/* Row 5: Voice waveform container exact screenshot replica */}
          <div className="bg-[#121118]/80 border border-[#1d1b26]/50 rounded-2xl px-5 py-4 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 font-sans self-center">Voice</span>
            
            {/* Center interactive waveform telemetry panel */}
            <div className="flex flex-col items-center justify-center text-center space-y-1 flex-grow px-4 md:px-8">
              <span className="text-[10px] font-semibold text-slate-400 font-sans">
                Default Voice
              </span>
              
              {/* Glowing animated wave columns */}
              <div className="flex items-center gap-[3px] h-6 justify-center w-full max-w-[120px]">
                {waveOffsets.map((offset, idx) => (
                  <div
                    key={idx}
                    className="w-[3px] rounded-full bg-gradient-to-t from-pink-500 to-purple-500 transition-all duration-75"
                    style={{
                      height: `${Math.max(3, offset)}px`,
                      opacity: isPlaying ? 0.95 : 0.4
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Speaking Play / Pause Toggle Circle */}
            <button
              onClick={handleVoicePlay}
              className="w-10 h-10 rounded-full bg-[#1b1429] hover:bg-pink-950/40 border border-purple-500/20 hover:border-pink-500 flex items-center justify-center transition-all shadow-md shrink-0 cursor-pointer"
              title="Test Voice Speak"
              id="voice_play_btn"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 text-pink-400 fill-pink-400" />
              ) : (
                <Play className="w-4 h-4 text-pink-400 fill-pink-400 translate-x-[1px]" />
              )}
            </button>
          </div>

          {/* Row 6: Language */}
          <div className="bg-[#121118]/80 border border-[#1d1b26]/50 rounded-2xl px-5 py-4 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 font-sans">Language</span>
            <span className="text-xs font-bold text-slate-100 font-sans">English</span>
          </div>

        </div>

      </div>
    </div>
  );
}
