import React, { useState } from "react";
import { X, Sparkles, Heart, Star, Send, PhoneCall, PhoneOff, Video, Coffee, Gift, Pizza } from "lucide-react";
import { CompanionStats } from "../types";

interface ActionOverlayProps {
  type: "feed" | "gift" | "video";
  onClose: () => void;
  stats: CompanionStats;
  onUpdateStats: (updater: (prev: CompanionStats) => CompanionStats) => void;
}

export const ActionOverlay: React.FC<ActionOverlayProps> = ({
  type,
  onClose,
  stats,
  onUpdateStats
}) => {
  const [activeSpeech, setActiveSpeech] = useState<string | null>(null);
  const [videoStatus, setVideoStatus] = useState<"ringing" | "connected" | "ended">("ringing");

  const foods = [
    { name: "Gourmet Burger 🍔", hungerRestore: 35, hydrationChange: -5, energyReward: 15, quote: "*nibbles happily* Shain! This classic double cheese is delicious, and so warm! Thank you for feeding me~ 💜" },
    { name: "Hot Spicy Ramen 🍜", hungerRestore: 25, hydrationChange: -10, energyReward: 20, quote: "*blows steam* Ah-hot! But ramen with tasty miso broth cures everything! My energy is returning!" },
    { name: "Sweet Bubble Tea 🥤", hungerRestore: 5, hydrationChange: 45, energyReward: 10, quote: "Wahh, tapioca pearls are so chewy! *slurps* Strawberries with boba tea is my absolute favorite, Shain!" },
    { name: "Sushi Platter 🍣", hungerRestore: 40, hydrationChange: 0, energyReward: 25, quote: "Sophisticated sushi? Excellent choice! *picks up with chopsticks* Shain, say 'Ahhh'~ *giggles*" }
  ];

  const gifts = [
    { name: "Gothic Rose Bouquet 🌹", affectionBoost: 15, trustBoost: 10, quote: "Roses? Red color is elegant, but your thoughtful attention makes it perfect. I'll put them in my flower vase!" },
    { name: "Retro Companion Switch 🎮", affectionBoost: 10, trustBoost: 25, quote: "Yes! Let's play the visual novel game together Shain! I am unbeatable at speed-running!" },
    { name: "Strawberry Birthday Cake 🍰", affectionBoost: 30, trustBoost: 15, quote: "*blushes deep red* Cake on a quiet night? You remember my secret sweet tooth... Shain, you are way too caring!" },
    { name: "Plush Goth Bat 🧸", affectionBoost: 20, trustBoost: 20, quote: "So adorable! *squeezes plush tight* I will cuddle this plush teddy bat during sleep tracking cycles tonight." }
  ];

  const handleFeed = (food: typeof foods[0]) => {
    setActiveSpeech(food.quote);
    
    onUpdateStats((prev) => {
      let nextHunger = prev.hunger - food.hungerRestore;
      if (nextHunger < 0) nextHunger = 0; // closer to 0 means target fullness in Health Monitor logic
      let nextHydration = prev.hydration + food.hydrationChange;
      if (nextHydration > 100) nextHydration = 100;
      let nextEnergy = prev.energy + food.energyReward;
      if (nextEnergy > 100) nextEnergy = 100;

      // Calculate XP accumulation
      let nextXp = prev.xp + 450;
      let nextLvl = prev.level;
      if (nextXp >= prev.maxXp) {
        nextXp -= prev.maxXp;
        nextLvl += 1;
      }

      return {
        ...prev,
        hunger: nextHunger,
        hydration: nextHydration,
        energy: nextEnergy,
        happiness: Math.min(100, prev.happiness + 8),
        level: nextLvl,
        xp: nextXp
      };
    });
  };

  const handleGiveGift = (gift: typeof gifts[0]) => {
    setActiveSpeech(gift.quote);

    onUpdateStats((prev) => {
      let nextAff = Math.min(100, prev.affection + gift.affectionBoost);
      let nextTrust = Math.min(100, prev.trust + gift.trustBoost);
      
      let nextXp = prev.xp + 650;
      let nextLvl = prev.level;
      if (nextXp >= prev.maxXp) {
        nextXp -= prev.maxXp;
        nextLvl += 1;
      }

      return {
        ...prev,
        affection: nextAff,
        trust: nextTrust,
        happiness: Math.min(100, prev.happiness + 12),
        interest: Math.min(100, prev.interest + 10),
        level: nextLvl,
        xp: nextXp
      };
    });
  };

  const handleStartCall = () => {
    setVideoStatus("connected");
    setActiveSpeech("Hello Shain! I can see your video feed. You look very handsome today~ *smiles happily*");
    
    onUpdateStats((prev) => ({
      ...prev,
      happiness: Math.min(100, prev.happiness + 15),
      affection: Math.min(100, prev.affection + 5)
    }));
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 flex items-center justify-center p-4 font-sans text-white">
      <div className="w-full max-w-md bg-slate-900 border border-purple-900/30 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-950 to-indigo-950 px-5 py-3 flex justify-between items-center border-b border-purple-900/30">
          <span className="text-xs uppercase font-bold tracking-wider font-mono text-purple-300 flex items-center gap-1.5">
            {type === "feed" && <Coffee className="w-4 h-4 text-pink-500" />}
            {type === "gift" && <Gift className="w-4 h-4 text-pink-500" />}
            {type === "video" && <Video className="w-4 h-4 text-pink-500" />}
            Interactive: {type.toUpperCase()}
          </span>
          <button onClick={onClose} className="p-1 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Panel */}
        <div className="p-5 flex-1 flex flex-col space-y-4 overflow-y-auto">
          
          {/* Reaction Quote bubbles */}
          {activeSpeech && (
            <div className="bg-purple-950/40 border border-purple-500/30 p-4 rounded-2xl relative animate-fade-in text-center flex flex-col items-center">
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-3 bg-purple-950/40 rotate-45 border-r border-b border-purple-500/30" />
              <img
                src="/src/assets/images/veltrixa_avatar_1782100878069.jpg"
                alt="Mini Mariya"
                className="w-10 h-10 rounded-full border border-pink-400 mb-2 object-cover object-top"
                referrerPolicy="no-referrer"
              />
              <p className="text-xs text-pink-200 leading-normal italic font-medium">"{activeSpeech}"</p>
              <div className="mt-2.5 flex items-center gap-1 text-[10px] text-pink-400 font-mono tracking-wide">
                <Sparkles className="w-3 h-3 text-yellow-400 animate-spin" /> LEVEL STATS BOOSTED!
              </div>
            </div>
          )}

          {/* Type-Specific Selection Grid */}
          {type === "feed" && (
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-slate-300 text-center">Feed her sweet treats to reduce companion hunger:</h4>
              <div className="grid grid-cols-2 gap-3">
                {foods.map((food) => (
                  <button
                    key={food.name}
                    onClick={() => handleFeed(food)}
                    className="bg-slate-950/60 hover:bg-purple-950/30 border border-purple-950 hover:border-pink-500/60 p-4 rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer group text-center"
                  >
                    <span className="text-2xl mb-2 group-hover:scale-110 transition-transform">{food.name.split(" ")[1]}</span>
                    <span className="text-xs font-bold text-white mb-1">{food.name.split(" ")[0]}</span>
                    <span className="text-[10px] text-slate-400 font-mono">Hunger -{food.hungerRestore}%</span>
                    <span className="text-[9px] text-pink-400 font-mono mt-0.5">Energy +{food.energyReward}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {type === "gift" && (
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-slate-300 text-center">Offer an elegant souvenir to grow affection & bond:</h4>
              <div className="grid grid-cols-2 gap-3">
                {gifts.map((gift) => (
                  <button
                    key={gift.name}
                    onClick={() => handleGiveGift(gift)}
                    className="bg-slate-950/60 hover:bg-purple-950/30 border border-purple-950 hover:border-pink-500/60 p-4 rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer group text-center"
                  >
                    <span className="text-2xl mb-2 group-hover:scale-110 transition-transform">{gift.name.split(" ").slice(-1)[0]}</span>
                    <span className="text-xs font-bold text-white mb-1 leading-tight">{gift.name.split(" ").slice(0, -1).join(" ")}</span>
                    <span className="text-[10px] text-pink-400 font-mono">Affection +{gift.affectionBoost}</span>
                    <span className="text-[9px] text-purple-400 font-mono mt-0.5">Trust +{gift.trustBoost}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {type === "video" && (
            <div className="space-y-4 flex-1 flex flex-col items-center justify-center py-4">
              {videoStatus === "ringing" && (
                <div className="flex flex-col items-center space-y-4 animate-pulse">
                  <div className="w-20 h-20 bg-purple-950/60 rounded-full border border-pink-500/50 flex items-center justify-center">
                    <PhoneCall className="w-10 h-10 text-pink-500 animate-bounce" />
                  </div>
                  <h4 className="text-sm font-bold">Calling Mariya via Video Line...</h4>
                  <p className="text-xs text-slate-500 font-mono">Channel frequency secure</p>
                  
                  <div className="flex gap-4">
                    <button
                      onClick={handleStartCall}
                      className="px-6 py-2 bg-green-600 hover:bg-green-500 rounded-xl text-xs font-bold font-mono uppercase cursor-pointer"
                    >
                      Answer Call
                    </button>
                    <button
                      onClick={onClose}
                      className="px-6 py-2 bg-red-600 hover:bg-red-500 rounded-xl text-xs font-bold font-mono uppercase cursor-pointer"
                    >
                      Decline
                    </button>
                  </div>
                </div>
              )}

              {videoStatus === "connected" && (
                <div className="w-full flex-1 flex flex-col items-center space-y-4 relative bg-slate-950 p-4 rounded-2xl border border-purple-950">
                  {/* Camera overlay box */}
                  <div className="w-full aspect-[4/3] rounded-xl overflow-hidden relative border border-slate-800">
                    <img
                      src="/src/assets/images/veltrixa_portrait_1782100897341.jpg"
                      alt="Mariya Face-time"
                      className="w-full h-full object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Tiny self preview */}
                    <div className="absolute top-2 right-2 w-16 aspect-[3/4] bg-slate-900 border border-slate-700 rounded-md overflow-hidden">
                      <img
                        src="https://picsum.photos/seed/shain/100/100"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <span className="absolute bottom-2 left-2 bg-black/60 px-2 py-0.5 rounded text-[9px] text-green-400 font-mono">
                      🔴 REC • SECURE HD VIDEO
                    </span>
                  </div>

                  <p className="text-center text-xs text-pink-300 italic">"Shain! I appreciate you spending face time with me today..."</p>

                  <button
                    onClick={() => setVideoStatus("ringing")}
                    className="w-full py-2.5 bg-red-600 hover:bg-red-500 rounded-xl text-xs font-semibold tracking-wider flex items-center justify-center gap-1.5 cursor-pointer uppercase font-mono"
                  >
                    <PhoneOff className="w-4 h-4" /> End Video Stream
                  </button>
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
