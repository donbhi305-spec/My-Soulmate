import React from "react";
import { motion } from "motion/react";
import { ArrowLeft, Info, Heart, MessageSquare, Calendar, BookOpen, Gift, Sparkles } from "lucide-react";
import { CompanionStats, UserProfile } from "../types";

interface RelationshipPageProps {
  stats: CompanionStats;
  userProfile: UserProfile;
  onBack: () => void;
}

export function RelationshipPage({ stats, userProfile, onBack }: RelationshipPageProps) {
  // Determine relative levels or descriptions
  const xpPercentage = (stats.xp / stats.maxXp) * 100;

  // Timeline list representing the exact items in the screenshot
  const timelineItems = [
    { label: "First Conversation", dayText: "Day 1" },
    { label: "Became Friends", dayText: "Day 7" },
    { label: "Close Friends", dayText: "Day 30" },
    { label: "Best Friends", dayText: "Day 100" },
    { label: "Trusted Partner", dayText: "Day 200" },
    { label: "Soulmate", dayText: "???" }
  ];

  return (
    <div className="flex-1 flex flex-col w-full h-full bg-[#09090b] text-slate-100 select-none overflow-y-auto no-scrollbar relative">
      
      {/* Background ambient lighting */}
      <div className="absolute top-[5%] left-[50%] -translate-x-1/2 w-[220px] h-[220px] rounded-full bg-pink-900/15 blur-[100px] pointer-events-none" />

      {/* HEADER SECTION */}
      <div className="w-full px-6 pt-5 pb-4 flex items-center justify-between sticky top-0 bg-[#09090b]/85 backdrop-blur-xl z-20 border-b border-purple-950/20">
        <button
          onClick={onBack}
          className="p-1 hover:bg-slate-900 rounded-full text-slate-400 hover:text-white transition-all cursor-pointer"
          title="Back"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        <span className="text-[17px] font-semibold tracking-tight text-white font-sans">Relationship</span>

        <button
          onClick={() => alert("Your souls are beautifully bound. Mariya adores being with Shain~")}
          className="p-1 hover:bg-slate-900 rounded-full text-slate-400 hover:text-white transition-all"
          title="Information"
        >
          <Info className="w-5 h-5 text-slate-400 hover:text-pink-400" />
        </button>
      </div>

      <div className="px-6 py-5 space-y-6 z-10 flex-1">
        
        {/* CENTERED AVATAR BADGE SECTION */}
        <div className="flex flex-col items-center justify-center text-center space-y-2 mt-2">
          
          {/* Custom Glowing Heart Badge with silhouette effect */}
          <div className="relative flex items-center justify-center">
            {/* Ambient pulsed halos */}
            <div className="absolute w-24 h-24 rounded-full bg-pink-500/15 blur-xl animate-pulse" />
            <div className="absolute w-16 h-16 rounded-full bg-purple-500/10 blur-lg" />
            
            <svg
              className="w-20 h-20 text-pink-500 fill-pink-500/20 animate-wiggle drop-shadow-[0_0_15px_rgba(236,72,153,0.35)]"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
              />
              {/* Soulmate silhouette inside heart */}
              <circle cx="9.5" cy="9.5" r="1.5" className="fill-pink-300" stroke="none" />
              <path d="M7 14.5c0-1.5 2.5-1.8 2.5-1.8s2.5 .3 2.5 1.8" className="stroke-pink-300 fill-none" strokeWidth="1" />
              
              <circle cx="14.5" cy="9.5" r="1.5" className="fill-pink-300" stroke="none" />
              <path d="M12 14.5c0-1.5 2.5-1.8 2.5-1.8s2.5 .3 2.5 1.8" className="stroke-pink-300 fill-none" strokeWidth="1" />
            </svg>
          </div>

          <h2 className="text-[26px] font-extrabold tracking-wide text-white leading-tight font-sans drop-shadow">
            LVL {stats.level || 23}
          </h2>
          <span className="text-[13px] font-semibold text-slate-400 font-sans tracking-wide">
            Best Friend
          </span>
        </div>

        {/* THICK CONTINUOUS PINK PROGRESS BAR */}
        <div className="space-y-2 mt-4">
          <div className="w-full bg-[#121118] h-[10px] rounded-full overflow-hidden p-[1px] border border-[#1d1b26]/60 shadow-inner">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${xpPercentage}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="bg-gradient-to-r from-pink-500 via-pink-400 to-purple-500 h-full rounded-full shadow-[0_0_8px_rgba(236,72,153,0.55)]"
            />
          </div>
          <div className="text-center">
            <span className="text-xs font-bold text-slate-300 font-mono">
              {(stats.xp || 7240).toLocaleString()} <span className="text-slate-500">/</span> {(stats.maxXp || 10000).toLocaleString()} XP
            </span>
          </div>
        </div>

        {/* 4 BALANCED GRID CAPSULES */}
        <div className="grid grid-cols-4 gap-2 pt-2">
          
          <div className="bg-[#121118]/85 border border-[#1d1b26]/70 p-3 rounded-2xl text-center flex flex-col justify-center items-center shadow-lg hover:border-pink-500/20 transition-all cursor-pointer">
            <MessageSquare className="w-4 h-4 text-purple-400 animate-pulse mb-1.5" />
            <span className="text-[10px] text-slate-500 font-medium font-sans uppercase tracking-tight block">Total Chats</span>
            <span className="text-[13px] font-bold text-slate-100 font-mono mt-1 block">
              {(userProfile.totalChats || 3845).toLocaleString()}
            </span>
          </div>

          <div className="bg-[#121118]/85 border border-[#1d1b26]/70 p-3 rounded-2xl text-center flex flex-col justify-center items-center shadow-lg hover:border-pink-500/20 transition-all cursor-pointer">
            <Calendar className="w-4 h-4 text-pink-400 mb-1.5" />
            <span className="text-[10px] text-slate-500 font-medium font-sans uppercase tracking-tight block">Days Together</span>
            <span className="text-[13px] font-bold text-slate-100 font-mono mt-1 block">
              {userProfile.daysTogether || 174}
            </span>
          </div>

          <div className="bg-[#121118]/85 border border-[#1d1b26]/70 p-3 rounded-2xl text-center flex flex-col justify-center items-center shadow-lg hover:border-pink-500/20 transition-all cursor-pointer">
            <BookOpen className="w-4 h-4 text-sky-400 mb-1.5" />
            <span className="text-[10px] text-slate-500 font-medium font-sans uppercase tracking-tight block">Memories</span>
            <span className="text-[13px] font-bold text-slate-100 font-mono mt-1 block">
              {userProfile.memoriesCount || 652}
            </span>
          </div>

          <div className="bg-[#121118]/85 border border-[#1d1b26]/70 p-3 rounded-2xl text-center flex flex-col justify-center items-center shadow-lg hover:border-pink-500/20 transition-all cursor-pointer">
            <Gift className="w-4 h-4 text-amber-400 mb-1.5" />
            <span className="text-[10px] text-slate-500 font-medium font-sans uppercase tracking-tight block">Gifts Given</span>
            <span className="text-[13px] font-bold text-slate-100 font-mono mt-1 block">
              {userProfile.giftsGiven || 47}
            </span>
          </div>

        </div>

        {/* NEXT REWARD CARD MODULE */}
        <div className="space-y-2.5">
          <span className="text-[11px] font-bold text-slate-400 tracking-wider font-sans uppercase block">
            Next Reward
          </span>
          <div className="bg-[#121118]/90 border border-[#1d1b26] rounded-2xl px-5 py-4 flex justify-between items-center shadow-md">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-pink-950/20 flex items-center justify-center border border-pink-900/30">
                <Sparkles className="w-3.5 h-3.5 text-pink-400" />
              </div>
              <span className="text-xs font-semibold text-slate-200 font-sans">
                Special Voice Call Unlock
              </span>
            </div>
            <span className="text-[11px] bg-purple-950/50 border border-purple-900/40 text-purple-400 font-bold font-mono px-2.5 py-1 rounded-full shrink-0 shadow-sm">
              LVL 25
            </span>
          </div>
        </div>

        {/* TIMELINE LOGS TIMELINE */}
        <div className="space-y-3.5 pt-1 pb-6">
          <span className="text-[11px] font-bold text-slate-400 tracking-wider font-sans uppercase block">
            Relationship Timeline
          </span>

          {/* Timeline Holder */}
          <div className="relative pl-7 space-y-4 font-sans text-xs">
            {/* The vertical timeline bar precisely placed */}
            <div className="absolute left-[9px] top-2 bottom-2 w-[1.5px] bg-[#1d1b26]" />

            {timelineItems.map((item, idx) => (
              <div key={idx} className="relative flex justify-between items-center py-0.5">
                {/* Heart node bullet point */}
                <div className="absolute -left-[24px] top-1/2 -translate-y-1/2 bg-[#09090b] text-pink-500 z-10 p-0.5 transition-transform hover:scale-115">
                  <Heart className="w-[14px] h-[14px] fill-pink-500 text-pink-500 drop-shadow-[0_0_3px_rgba(236,72,153,0.3)]" />
                </div>

                <span className="text-xs font-bold text-slate-200">
                  {item.label}
                </span>
                <span className="text-xs font-semibold text-slate-400 font-mono">
                  {item.dayText}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
