import { useState } from 'react';
import { motion } from 'framer-motion';
import { Presentation, MessageSquare, Check } from 'lucide-react';
import { cn } from '../lib/utils';
import { LESSONS } from '../lib/lesson-data';
import { useLesson } from '../context/LessonContext';

const defaultQuestions = [
  { id: 1, text: "What question did we ask?" },
  { id: 2, text: "How fast did the AI answer?" },
  { id: 3, text: "Did the answer sound like a robot or a human?" }
];

export default function Stage9TeacherDemo() {
  const { currentLesson } = useLesson();
  const lesson = LESSONS[(currentLesson > 0 ? currentLesson : 1) - 1];
  
  // Use lesson-specific demo questions if available
  const questions = lesson.demoQuestions || defaultQuestions;
  
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  const toggleCheck = (id: number) => {
    const isNowChecked = !checked[id];
    setChecked(prev => ({ ...prev, [id]: isNowChecked }));
    
    if (isNowChecked) {
      confetti({
        particleCount: 30,
        spread: 40,
        origin: { y: 0.8 },
        colors: ['#3b82f6', '#8b5cf6']
      });
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full h-full text-center">
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-primary p-6 rounded-full mb-8 text-primary-foreground shadow-lg"
      >
        <Presentation className="w-16 h-16" />
      </motion.div>

      <motion.h2 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-4xl sm:text-5xl font-black text-foreground mb-6"
      >
        Live Demonstration!
      </motion.h2>
      
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-3xl p-8 shadow-xl border-4 border-secondary/20 w-full text-left"
      >
        <div className="flex items-center gap-3 mb-6">
          <MessageSquare className="w-8 h-8 text-secondary" />
          <h3 className="text-2xl font-bold text-foreground">Over to your Teacher</h3>
        </div>
        
        <p className="text-xl text-muted-foreground font-medium mb-8 leading-relaxed">
          {lesson.demo?.byteIntro || "Your teacher is going to show you an AI working right now!"}
        </p>

        <div className="bg-muted/30 rounded-2xl p-6 border-2 border-muted">
          <h4 className="font-bold text-lg text-primary mb-4 uppercase tracking-wider">Class Discussion:</h4>
          <div className="space-y-4">
            {questions.map((q, index) => {
              const isChecked = checked[q.id];
              return (
                <motion.div 
                  key={q.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4 + (index * 0.1) }}
                  onClick={() => toggleCheck(q.id)}
                  className={cn(
                    "flex items-center gap-4 p-4 rounded-xl cursor-pointer border-2 transition-all duration-300",
                    isChecked 
                      ? "bg-primary/5 border-primary/40 shadow-sm" 
                      : "bg-white border-transparent hover:border-border hover:shadow-sm"
                  )}
                >
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors border-2",
                    isChecked 
                      ? "bg-primary border-primary text-primary-foreground" 
                      : "bg-primary/10 border-primary/20 text-primary"
                  )}>
                    {isChecked ? <Check className="w-5 h-5" /> : <span>{q.id}</span>}
                  </div>
                  <span className={cn(
                    "text-lg font-medium transition-colors",
                    isChecked ? "text-foreground" : "text-foreground/80"
                  )}>
                    {q.text}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
}