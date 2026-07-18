import { useState } from 'react';
import { motion } from 'framer-motion';
import { Home, Check, Smartphone, Search, Lightbulb } from 'lucide-react';
import { cn } from '../lib/utils';
import confetti from 'canvas-confetti';

const missions = [
  {
    icon: <Smartphone className="w-5 h-5" />,
    text: "Find 3 apps on your phone or tablet that use AI. What do they do?",
    hint: "YouTube, Spotify, Instagram, Google Maps, or your camera!"
  },
  {
    icon: <Search className="w-5 h-5" />,
    text: "Look around your house. Find 2 devices that might use AI.",
    hint: "Smart speakers, smart TVs, voice assistants, or your phone!"
  },
  {
    icon: <Lightbulb className="w-5 h-5" />,
    text: "Ask a grown-up: What AI do they use at work or at home?",
    hint: "They might use Google Maps, Siri, or recommend products online!"
  }
];

export default function Stage12MissionS2() {
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  const toggleCheck = (index: number) => {
    const isNowChecked = !checked[index];
    setChecked(prev => ({ ...prev, [index]: isNowChecked }));
    
    if (isNowChecked) {
      confetti({
        particleCount: 50,
        spread: 40,
        origin: { y: 0.8 },
        colors: ['#22c55e', '#10b981']
      });
    }
  };

  const allChecked = Object.keys(checked).length === missions.length;

  return (
    <div className="flex-1 flex flex-col items-center justify-start max-w-4xl mx-auto w-full py-4 sm:py-8 h-full overflow-y-auto px-4">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-primary/20 p-3 sm:p-5 rounded-full mb-4 sm:mb-6 shadow-lg"
      >
        <Home className="w-8 h-8 sm:w-12 sm:h-12 text-primary" />
      </motion.div>
      
      <motion.h2 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-2xl sm:text-4xl md:text-5xl font-black text-foreground mb-2 text-center"
      >
        Your AI Detective Mission! 🔍
      </motion.h2>
      <motion.p 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="text-sm sm:text-base md:text-xl text-muted-foreground mb-4 sm:mb-6 text-center font-medium"
      >
        Take these missions home and become an AI Detective! 🕵️
      </motion.p>

      <div className="w-full space-y-3 sm:space-y-4">
        {missions.map((mission, i) => {
          const isDone = checked[i];
          return (
            <motion.div
              key={i}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 + (i * 0.1) }}
              onClick={() => toggleCheck(i)}
              className={cn(
                "p-4 sm:p-6 rounded-2xl border-4 cursor-pointer transition-all duration-300 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 group",
                isDone 
                  ? "bg-green-50 border-green-400 scale-[1.02] shadow-md" 
                  : "bg-white border-slate-200 hover:border-primary/50 hover:bg-primary/5"
              )}
            >
              <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                <div className={cn(
                  "w-8 h-8 sm:w-10 sm:h-10 rounded-full border-4 flex items-center justify-center shrink-0 transition-colors",
                  isDone ? "bg-green-500 border-green-500" : "bg-white border-muted-foreground/30 group-hover:border-primary"
                )}>
                  {isDone ? (
                    <Check className="w-4 h-4 sm:w-6 sm:h-6 text-white" strokeWidth={4} />
                  ) : (
                    <span className="text-muted-foreground/50">{mission.icon}</span>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className={cn(
                    "text-sm sm:text-base md:text-lg font-bold transition-colors",
                    isDone ? "text-green-700" : "text-foreground"
                  )}>
                    {mission.text}
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground/60 mt-0.5">
                    💡 {mission.hint}
                  </p>
                </div>
              </div>
              
              {isDone && (
                <span className="text-xs sm:text-sm font-bold text-green-600 shrink-0">
                  ✅ Done!
                </span>
              )}
            </motion.div>
          );
        })}
      </div>

      {allChecked && (
        <motion.div 
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
          className="mt-6 sm:mt-8 bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-4 sm:p-6 border-2 border-green-300 text-center w-full"
        >
          <p className="text-lg sm:text-2xl font-bold text-green-700">
            🎉 Amazing! You're a true AI Detective!
          </p>
          <p className="text-sm sm:text-base text-green-600 mt-1">
            Share what you found with the class next session!
          </p>
        </motion.div>
      )}

      {/* Footer */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-4 sm:mt-6 bg-amber-50 rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-amber-200 w-full"
      >
        <p className="text-xs sm:text-sm text-amber-700 font-medium text-center">
          📝 Remember to bring your findings to share with the class!
        </p>
      </motion.div>
    </div>
  );
}