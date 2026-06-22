import React, { useEffect, useState } from "react";

interface EcgWaveProps {
  heartRate: number;
}

export const EcgWave: React.FC<EcgWaveProps> = ({ heartRate }) => {
  const [points, setPoints] = useState<number[]>([]);

  // Generate continuous heart wave nodes
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setPoints((prev) => {
        const nextPoints = [...prev];
        if (nextPoints.length > 40) {
          nextPoints.shift();
        }
        
        // Generate ECG pulse sequence
        const cycleIndex = index % 16;
        let y = 15; // baseline center
        if (cycleIndex === 2) y = 13; // P wave
        else if (cycleIndex === 4) y = 25; // S downward dip
        else if (cycleIndex === 5) y = 2;   // R massive spike
        else if (cycleIndex === 6) y = 28;  // S deep trough
        else if (cycleIndex === 8) y = 10;  // T curve
        
        // Add subtle random jitter for realism
        const jitter = (Math.random() - 0.5) * 1.5;
        nextPoints.push(y + jitter);
        return nextPoints;
      });
      index++;
    }, 120);

    return () => clearInterval(interval);
  }, []);

  const pathD = points
    .map((y, i) => `${i === 0 ? "M" : "L"} ${i * 6} ${y}`)
    .join(" ");

  return (
    <div className="flex items-center gap-3">
      <div className="flex flex-col">
        <span className="text-[10px] uppercase tracking-wider font-mono text-pink-400 font-bold">Heart Rate</span>
        <div className="flex items-baseline gap-1">
          <span className="text-xl font-bold font-mono text-white animate-pulse">{heartRate}</span>
          <span className="text-[10px] font-semibold text-pink-300">BPM</span>
        </div>
      </div>
      <div className="w-28 h-8 relative overflow-hidden bg-pink-950/20 rounded">
        <svg className="w-28 h-8 absolute inset-0 stroke-pink-500 fill-none" viewBox="0 0 240 30">
          <path
            d={pathD}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-100 ease-linear"
          />
        </svg>
      </div>
    </div>
  );
};
