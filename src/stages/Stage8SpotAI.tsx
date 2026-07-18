import { useState } from 'react';
import { motion } from 'framer-motion';
import { Map, Calculator, Mic, Clock, Tv, Lightbulb, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const items = [
  { id: 1, name: "Maps App", icon: <Map className="w-12 h-12" />, isAI: true, reason: "Finds the fastest route using traffic data." },
  { id: 2, name: "Calculator", icon: <Calculator className="w-12 h-12" />, isAI: false, reason: "Just follows math rules, doesn't learn." },
  { id: 3, name: "Voice Assistant", icon: <Mic className="w-12 h-12" />, isAI: true, reason: "Understands your speech and finds answers." },
  { id: 4, name: "Alarm Clock", icon: <Clock className="w-12 h-12" />, isAI: false, reason: "Just rings at a set time." },
  { id: 5, name: "Streaming Feed", icon: <Tv className="w-12 h-12" />, isAI: true, reason: "Learns what you like and suggests movies." },
  { id: 6, name: "Lightbulb", icon: <Lightbulb className="w-12 h-12" />, isAI: false, reason: "Just turns on and off." },
];

export default function Stage8SpotAI() {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  const toggleReveal = (id: number) => {
    setRevealed(prev => ({ ...prev, [id]: true }));
  };

  const allRevealed = Object.keys(revealed).length === items.length;

  return (
    <div className="flex-1 flex flex-col items-center justify-start max-w-5xl mx-auto w-full py-8 h-full">
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Spot the AI!</h2>
        <p className="text-xl text-muted-foreground">Click each tile to see if it uses AI or not.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 w-full px-4 perspective-1000">
        {items.map((item) => {
          const isFlipped = revealed[item.id];
          return (
            <div 
              key={item.id} 
              className="relative w-full aspect-square cursor-pointer preserve-3d"
              onClick={() => toggleReveal(item.id)}
            >
              <motion.div
                initial={false}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 200, damping: 20 }}
                className="w-full h-full preserve-3d"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Front */}
                <div 
                  className={cn(
                    "absolute inset-0 backface-hidden bg-white rounded-3xl shadow-sm border-2 border-border flex flex-col items-center justify-center p-4 hover:border-primary/50 hover:shadow-md transition-all",
                    isFlipped ? "pointer-events-none" : ""
                  )}
                >
                  <div className="text-primary mb-4 bg-primary/10 p-4 rounded-full">{item.icon}</div>
                  <h3 className="font-bold text-xl text-foreground text-center">{item.name}</h3>
                </div>

                {/* Back */}
                <div 
                  className={cn(
                    "absolute inset-0 backface-hidden rounded-3xl shadow-md border-2 flex flex-col items-center justify-center p-6 text-center rotate-y-180",
                    item.isAI ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"
                  )}
                  style={{ transform: 'rotateY(180deg)' }}
                >
                  <span className={cn("font-black text-2xl mb-2", item.isAI ? "text-green-600" : "text-red-600")}>
                    {item.isAI ? "YES!" : "NO."}
                  </span>
                  <p className="text-base font-medium text-foreground leading-snug">
                    {item.reason}
                  </p>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>

      {allRevealed && (
        <motion.div 
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mt-10 flex items-center gap-3 bg-green-100 text-green-700 px-6 py-3 rounded-full font-bold text-xl"
        >
          <CheckCircle2 className="w-6 h-6" /> Great job spotting the AI!
        </motion.div>
      )}
    </div>
  );
}