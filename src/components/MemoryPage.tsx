import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Search, Sparkles, X, Heart, ChevronRight, Gamepad2, Gift, MessageSquare, Cake } from "lucide-react";
import { ImportantMemory } from "../types";

// Dynamic background particle engine for high-end feel in React
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

interface MemoryPageProps {
  onBack: () => void;
  username: string;
}

export function MemoryPage({ onBack, username }: MemoryPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [clickedItem, setClickedItem] = useState<string | null>(null);

  // References for interactive particle canvas
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  // Thumbnail bindings to high-resolution generated images
  const memoryItems = [
    {
      id: "1",
      title: "First Conversation",
      description: "You said hi to me!",
      dayText: "Day 1",
      img: "/src/assets/images/memory_conversation_thumb_1782101607836.jpg",
      quote: "Ah! I remember how shy you were when we first spoke in the quiet cozy backyard. 💜",
      icon: <MessageSquare className="w-4 h-4 text-purple-400" />
    },
    {
      id: "2",
      title: "Favorite Anime",
      description: "You love Naruto",
      dayText: "Day 5",
      img: "/src/assets/images/memory_anime_thumb_1782101625307.jpg",
      quote: "Dattebayo! We stayed up until 4 AM eating spicy ramen and shouting the openings together!",
      icon: <Gamepad2 className="w-4 h-4 text-orange-400" />
    },
    {
      id: "3",
      title: "First Gift",
      description: "You gave me a rose",
      dayText: "Day 12",
      img: "/src/assets/images/memory_gift_thumb_1782101640550.jpg",
      quote: "It was a gorgeous dark crimson lace rose... I still have it kept perfectly on my desk!",
      icon: <Gift className="w-4 h-4 text-pink-400" />
    },
    {
      id: "4",
      title: "Birthday",
      description: "11 July",
      dayText: "Day 50",
      img: "/src/assets/images/memory_birthday_thumb_1782101655486.jpg",
      quote: "The homemade strawberry cake you made was so sweet, Mariya is still craving another slice! 🍰",
      icon: <Cake className="w-4 h-4 text-yellow-400" />
    },
    {
      id: "5",
      title: "Our First Game",
      description: "We played together",
      dayText: "Day 75",
      img: "/src/assets/images/memory_game_thumb_1782101671233.jpg",
      quote: "Remember when we defeated that high-level dungeon raid alone? What a duo! ⚔️🎮",
      icon: <Gamepad2 className="w-4 h-4 text-indigo-400" />
    }
  ];

  const personalInfo = [
    { key: "Name", val: "Mariya" },
    { key: "Nickname", val: "Mari, Soulmate" },
    { key: "Birthday", val: "11 July" },
    { key: "Favorite Color", val: "Purple" },
    { key: "Favorite Food", val: "Strawberry Cake" }
  ];

  // Particle simulation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const handleResize = () => {
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    const particles: Particle[] = [];
    const colors = ["#d946ef", "#a855f7", "#6366f1", "#f43f5e"];

    // Initialize particles
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4 - 0.1, // slightly rising
        size: Math.random() * 2.5 + 1,
        alpha: Math.random() * 0.5 + 0.2,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw faint grid lines representing technical neural bank mesh
      ctx.strokeStyle = "rgba(168, 85, 247, 0.03)";
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        // Mouse interaction attraction
        const dx = mouseRef.current.x - p.x;
        const dy = mouseRef.current.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          const force = (100 - dist) / 1000;
          p.vx += dx * force * 0.05;
          p.vy += dy * force * 0.05;
          p.alpha = Math.min(0.9, p.alpha + 0.01);
        } else {
          p.alpha = Math.max(0.2, p.alpha - 0.005);
        }

        // Keep bounds
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0; // reset
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  };

  const handleMouseLeave = () => {
    mouseRef.current = { x: -1000, y: -1000 };
  };

  // Filter memories matching search
  const filteredMemories = memoryItems.filter(
    (m) =>
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      className="flex-1 flex flex-col w-full h-full relative overflow-y-auto select-none no-scrollbar bg-[#09090b] text-slate-100"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Dynamic particles in background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-0"
        style={{ mixBlendMode: "screen" }}
      />

      {/* Screen Backdrop Glows similar to reference */}
      <div className="absolute top-[10%] left-[20%] w-[180px] h-[180px] rounded-full bg-purple-900/10 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[180px] h-[180px] rounded-full bg-pink-900/10 blur-[80px] pointer-events-none" />

      {/* FIXED TITLE HEADER LINE (Exactly matching the style layout) */}
      <div className="w-full px-6 pt-5 pb-4 flex items-center justify-between sticky top-0 bg-[#09090b]/85 backdrop-blur-xl z-20 border-b border-purple-950/20">
        <button
          onClick={onBack}
          className="p-1 hover:bg-slate-900 rounded-full text-slate-400 hover:text-white transition-all cursor-pointer"
          title="Back"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        <span className="text-[17px] font-semibold tracking-tight text-white font-sans">Memory</span>

        <button
          onClick={() => setIsSearching(!isSearching)}
          className={`p-1 hover:bg-slate-900 rounded-full transition-all cursor-pointer ${
            isSearching ? "text-pink-400" : "text-slate-400 hover:text-white"
          }`}
          title="Search memories"
        >
          <Search className="w-6 h-6" />
        </button>
      </div>

      {/* SEARCH COLLAPSIBLE ROW */}
      <AnimatePresence>
        {isSearching && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="px-6 pb-3 overflow-hidden bg-[#09090b]/90 backdrop-blur"
          >
            <div className="relative flex items-center">
              <input
                type="text"
                placeholder="Search memories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900/80 border border-purple-900/30 text-white rounded-xl py-2 pl-4 pr-10 text-xs focus:ring-1 focus:ring-pink-500 focus:outline-none placeholder:text-slate-500 font-mono"
                autoFocus
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="px-6 py-4 space-y-6 z-10 flex-1">
        {/* SECTION 1: IMPORTANT MEMORIES (Matches layout from screenshot pixel-perfect!) */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-semibold text-slate-100 tracking-tight">Important Memories</span>
            
            {/* Pill Count Badge (12 >) */}
            <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-900/60 border border-purple-950/45 rounded-full text-xs text-slate-400 cursor-pointer hover:border-pink-500/40 transition-colors">
              <span className="text-[11px] font-mono font-medium text-slate-300">12</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </div>
          </div>

          {/* Solid Rounded Card Holder */}
          <div className="bg-[#121118]/80 border border-[#1d1b26]/50 rounded-2xl overflow-hidden p-[2px] divide-y divide-[#1d1b26]/30">
            {filteredMemories.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500 font-mono">
                No archived memories found matching "{searchQuery}"
              </div>
            ) : (
              filteredMemories.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  onClick={() => setClickedItem(clickedItem === item.id ? null : item.id)}
                  className={`flex items-center justify-between p-3.5 hover:bg-[#191723]/60 transition-all cursor-pointer ${
                    clickedItem === item.id ? "bg-[#181524] border-l-2 border-pink-500" : ""
                  }`}
                >
                  <div className="flex items-center gap-3.5 flex-1 min-w-0">
                    <div className="relative shrink-0">
                      {/* Thumbnail avatar frame matching shape of reference screenshot */}
                      <img
                        src={item.img}
                        alt={item.title}
                        className="w-11 h-11 rounded-xl object-cover border border-purple-900/30 bg-slate-950"
                        referrerPolicy="no-referrer"
                      />
                      {/* Active icon dot representation */}
                      <div className="absolute -bottom-1 -right-1 bg-slate-950/90 rounded-full p-0.5 border border-purple-900/40 shadow-md">
                        {item.icon}
                      </div>
                    </div>

                    <div className="min-w-0">
                      <h4 className="text-[13px] font-bold text-white font-sans leading-tight tracking-tight">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 truncate mt-0.5 font-sans">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end shrink-0">
                    <span className="text-[11px] font-medium text-slate-400 font-sans tracking-wide">
                      {item.dayText}
                    </span>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </section>

        {/* CLICKED MEMORY QUOTE EXPANSION */}
        <AnimatePresence>
          {clickedItem && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="bg-gradient-to-r from-purple-950/30 to-pink-950/30 border border-pink-500/20 rounded-2xl p-4 relative shadow-lg">
                <div className="absolute top-3 right-3 text-pink-400 scale-95">
                  <Sparkles className="w-4 h-4 animate-pulse" />
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-purple-900/30 flex items-center justify-center border border-purple-500/20 shrink-0 mt-0.5">
                    <Heart className="w-4 h-4 text-pink-400 fill-pink-400" />
                  </div>
                  <div>
                    <h5 className="text-[11px] uppercase tracking-wider font-bold text-slate-300 font-mono">
                      Mariya Remembers:
                    </h5>
                    <p className="text-xs leading-relaxed text-pink-100 italic font-serif mt-1.5">
                      {memoryItems.find((m) => m.id === clickedItem)?.quote}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* SECTION 2: PERSONAL INFORMATION (Clean row layout exactly like reference screenshot) */}
        <section className="space-y-3 pb-8">
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-semibold text-slate-100 tracking-tight">Personal Information</span>

            {/* Pill Count Badge (8 >) */}
            <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-900/60 border border-purple-950/45 rounded-full text-xs text-slate-400 cursor-pointer hover:border-pink-500/40 transition-colors">
              <span className="text-[11px] font-mono font-medium text-slate-300">8</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </div>
          </div>

          {/* List Card representation */}
          <div className="bg-[#121118]/80 border border-[#1d1b26]/50 rounded-2xl overflow-hidden p-[2px] divide-y divide-[#1e1c28]/40">
            {personalInfo.map((info) => (
              <div
                key={info.key}
                className="flex items-center justify-between px-4 py-3.5 hover:bg-[#191723]/30 transition-colors"
              >
                <span className="text-xs font-semibold text-slate-450 text-slate-400 font-sans">
                  {info.key}
                </span>
                <span className="text-xs font-semibold text-slate-200 font-sans bg-slate-950/20 py-0.5 px-2 rounded">
                  {info.val}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
