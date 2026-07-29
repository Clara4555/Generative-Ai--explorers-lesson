import { useState } from 'react';
import { motion } from 'framer-motion';
import { Home, Check } from 'lucide-react';
import { cn } from '../lib/utils';
import { LESSONS } from '../lib/lesson-data';
import { useLesson } from '../context/LessonContext';
import confetti from 'canvas-confetti';

const defaultMissions = [
  "Find one AI helper in your house and tell a family member how it works.",
  "Ask a grown-up: what's one thing you wish a computer could do for you?",
  "Finish drawing your AI helper idea from class today."
];

export default function Stage12Mission() {
  const { currentLesson } = useLesson();
  const lesson = LESSONS[(currentLesson > 0 ? currentLesson : 1) - 1];
  
  const missions = lesson.homework?.tasks || defaultMissions;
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

  return (
    <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full py-8 h-full">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-secondary p-5 rounded-full mb-8 shadow-lg"
      >
        <Home className="w-12 h-12 text-secondary-foreground" />
      </motion.div>
      
      <motion.h2 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-4xl sm:text-5xl font-black text-foreground mb-4 text-center"
      >
        {lesson.homework?.title || "Your Mission at Home"}
      </motion.h2>
      <p className="text-xl text-muted-foreground mb-10 text-center font-medium">
        {lesson.homework?.description || "Take these tasks home and keep exploring!"}
      </p>

      <div className="w-full space-y-4">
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
                "p-6 rounded-2xl border-4 cursor-pointer transition-all duration-300 flex items-center gap-6 group",
                isDone 
                  ? "bg-green-50 border-green-400 scale-[1.02] shadow-md" 
                  : "bg-white border-border hover:border-secondary/50 hover:bg-secondary/5"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-full border-4 flex items-center justify-center shrink-0 transition-colors",
                isDone ? "bg-green-500 border-green-500" : "bg-white border-muted-foreground/30 group-hover:border-secondary"
              )}>
                {isDone && <Check className="w-6 h-6 text-white" strokeWidth={4} />}
              </div>
              
              <span className={cn(
                "text-xl font-bold transition-colors",
                isDone ? "text-green-700" : "text-foreground"
              )}>
                {mission}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}