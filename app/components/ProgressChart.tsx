"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function ProgressChart() {
  const weeks = Array.from({ length: 12 }, (_, i) => i);
  const days = Array.from({ length: 7 }, (_, i) => i);
  
  // हाइड्रेशन एरर से बचने के लिए माउंटेड स्टेट
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="flex items-center justify-between text-xs text-zinc-400">
        <span>Weekly Activity Graph</span>
        <span className="text-emerald-400 font-medium">🔥 +24% this week</span>
      </div>
      
      <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-none">
        {weeks.map((week) => (
          <div key={week} className="flex flex-col gap-1.5">
            {days.map((day) => {
              // जब तक कंपोनेंट पूरी तरह क्लाइंट पर लोड न हो, न्यूट्रल बैकग्राउंड दिखाएं
              let opacityLevel = "bg-zinc-800";
              
              if (isMounted) {
                // क्लाइंट साइड पर आने के बाद ही रैंडम कलर जेनरेट होगा
                const rand = Math.random();
                opacityLevel = rand > 0.4 
                  ? (rand > 0.7 ? "bg-indigo-500" : "bg-indigo-600/60") 
                  : "bg-zinc-800";
              }

              return (
                <motion.div
                  key={day}
                  whileHover={{ scale: 1.2, zIndex: 10 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`w-4 h-4 rounded-sm transition-colors duration-200 ${opacityLevel}`}
                  title="Activity block"
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}