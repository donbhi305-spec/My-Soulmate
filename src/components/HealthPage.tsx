import React, { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Info, Heart, Shield, Activity } from "lucide-react";
import { CompanionStats } from "../types";

interface HealthPageProps {
  stats: CompanionStats;
  onBack: () => void;
}

export function HealthPage({ stats, onBack }: HealthPageProps) {
  const sparklineRef = useRef<HTMLCanvasElement | null>(null);

  // Animate heart sparkline in real-time
  useEffect(() => {
    const canvas = sparklineRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let offset = 0;
    const width = (canvas.width = 120);
    const height = (canvas.height = 36);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = "rgba(244, 63, 94, 0.85)"; // glowing deep rose/red
      ctx.lineWidth = 1.5;
      ctx.shadowBlur = 4;
      ctx.shadowColor = "rgba(244, 63, 94, 0.6)";
      ctx.beginPath();

      for (let x = 0; x < width; x++) {
        let y = height / 2;
        // Generate continuous heartbeat pulse wave matching medical telemetry
        const cycle = (x + offset) % 65;
        if (cycle > 12 && cycle < 18) {
          y -= Math.sin((cycle - 12) * Math.PI / 3) * 11; // Peak up
        } else if (cycle >= 18 && cycle < 24) {
          y += Math.sin((cycle - 18) * Math.PI / 3) * 6; // Dip down
        }

        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }

      ctx.stroke();
      ctx.shadowBlur = 0; // reset
      offset += 1.8;
      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
  }, []);

  // Health indices modeled strictly after reference screenshot
  const healthMetrics = [
    {
      id: "hunger",
      label: "Hunger",
      valText: `${stats.hunger}%`,
      valPercent: stats.hunger,
      color: "bg-orange-500",
      icon: "🍔"
    },
    {
      id: "hydration",
      label: "Hydration",
      valText: `${stats.hydration}%`,
      valPercent: stats.hydration,
      color: "bg-sky-500",
      icon: "💧"
    },
    {
      id: "sleep",
      label: "Sleep",
      valText: `${stats.sleep}%`,
      valPercent: stats.sleep,
      color: "bg-purple-500",
      icon: "🌙"
    },
    {
      id: "health",
      label: "Health",
      valText: `${stats.health}%`,
      valPercent: stats.health,
      color: "bg-emerald-500",
      icon: "🛡️"
    },
    {
      id: "bloodPressure",
      label: "Blood Pressure",
      valText: stats.bloodPressure || "120 / 80",
      valPercent: 70, // Red indicator scale for 120/80 normal bounds
      color: "bg-rose-500",
      icon: "❤️"
    },
    {
      id: "sugarLevel",
      label: "Sugar Level",
      valText: `${stats.sugarLevel || 92} mg/dL`,
      valPercent: stats.sugarLevel ? Math.min(100, (stats.sugarLevel / 140) * 100) : 65,
      color: "bg-amber-500",
      icon: "🧊"
    },
    {
      id: "energy",
      label: "Energy",
      valText: `${stats.energy}%`,
      valPercent: stats.energy,
      color: "bg-amber-500",
      icon: "⚡"
    }
  ];

  return (
    <div className="flex-1 flex flex-col w-full h-full bg-[#09090b] text-slate-100 select-none overflow-y-auto no-scrollbar">
      
      {/* Glow Backdrops */}
      <div className="absolute top-[8%] left-[15%] w-[180px] h-[180px] rounded-full bg-rose-900/10 blur-[90px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[10%] w-[180px] h-[180px] rounded-full bg-emerald-900/10 blur-[90px] pointer-events-none" />

      {/* HEADER SECTION */}
      <div className="w-full px-6 pt-5 pb-4 flex items-center justify-between sticky top-0 bg-[#09090b]/85 backdrop-blur-xl z-20 border-b border-purple-950/20">
        <button
          onClick={onBack}
          className="p-1 hover:bg-slate-900 rounded-full text-slate-400 hover:text-white transition-all cursor-pointer"
          title="Back"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        <span className="text-[17px] font-semibold tracking-tight text-white font-sans">Health Monitor</span>

        <button
          onClick={() => alert("All medical metabolic telemetry are fully normal. Connected live to smart tracker.")}
          className="p-1 hover:bg-slate-900 rounded-full text-slate-400 hover:text-white transition-all"
          title="Info"
        >
          <Info className="w-5 h-5 text-slate-400 hover:text-pink-400" />
        </button>
      </div>

      {/* METRIC ROWS WRAPPER - Exact representation matching reference card structure */}
      <div className="px-6 py-4 space-y-3 pb-8 z-10">
        
        {/* ROW 1: Heart Rate with realtime Sparkline */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-[#121118]/80 border border-[#1d1b26]/50 rounded-2xl p-4 flex items-center justify-between"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-rose-950/30 flex items-center justify-center text-[20px] shadow-sm">
              ❤️
            </div>
            <span className="text-xs font-semibold text-slate-100 font-sans">Heart Rate</span>
          </div>

          <div className="flex items-center gap-3">
            <canvas ref={sparklineRef} className="w-[120px] h-9" />
            <span className="text-xs font-bold text-slate-200 font-mono tracking-tight text-right w-[64px]">
              {stats.heartRate || 78} BPM
            </span>
          </div>
        </motion.div>

        {/* LOOP CHRONICLED HEALTH METRICS */}
        {healthMetrics.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: (idx + 1) * 0.05 }}
            className="bg-[#121118]/80 border border-[#1d1b26]/50 rounded-2xl p-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-slate-900/60 flex items-center justify-center text-[19px] shadow-sm">
                {item.icon}
              </div>
              <span className="text-xs font-semibold text-slate-100 font-sans">{item.label}</span>
            </div>

            {/* Right side aligned bar and value */}
            <div className="flex items-center gap-4 w-[160px] justify-end">
              {/* Scaled slider bar mimicking reference screenshot */}
              <div className="flex-1 bg-slate-950 h-1.5 rounded-full overflow-hidden">
                <div
                  className={`${item.color} h-full rounded-full transition-all duration-500`}
                  style={{ width: `${item.valPercent}%` }}
                />
              </div>

              {/* Dynamic telemetry label value */}
              <span className="text-xs font-bold text-slate-200 font-mono tracking-tight shrink-0 text-right min-w-[45px]">
                {item.valText}
              </span>
            </div>
          </motion.div>
        ))}

        {/* ROW 9: Stomach with standard green badge labeled 'Normal' exactly */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.4 }}
          className="bg-[#121118]/80 border border-[#1d1b26]/50 rounded-2xl p-4 flex items-center justify-between"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-orange-950/20 flex items-center justify-center text-[19px]">
              🍕
            </div>
            <span className="text-xs font-semibold text-slate-100 font-sans">Stomach</span>
          </div>

          <span className="text-xs font-extrabold text-[#22c55e] font-sans tracking-tight">
            Normal
          </span>
        </motion.div>

        {/* ROW 10: Mood Stability with progress bar matching screen */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.45 }}
          className="bg-[#121118]/80 border border-[#1d1b26]/50 rounded-2xl p-4 flex items-center justify-between"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-purple-950/20 flex items-center justify-center text-[19px]">
              🧠
            </div>
            <span className="text-xs font-semibold text-slate-100 font-sans">Mood Stability</span>
          </div>

          <div className="flex items-center gap-4 w-[160px] justify-end">
            <div className="flex-1 bg-slate-950 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-purple-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${stats.moodStability || 75}%` }}
              />
            </div>

            <span className="text-xs font-bold text-slate-200 font-mono tracking-tight shrink-0 text-right min-w-[45px]">
              {stats.moodStability || 75}%
            </span>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
