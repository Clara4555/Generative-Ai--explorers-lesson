import { motion } from 'framer-motion';
import { LESSONS } from '../lib/lesson-data';
import { useLesson } from '../context/LessonContext';
import { CheckCircle2, Target } from 'lucide-react';


export default function Stage1Welcome() {
  const { currentLesson } = useLesson();
  const lesson = LESSONS[(currentLesson > 0 ? currentLesson : 1) - 1];

  return (
    <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full text-center">
      <motion.div 
        initial={{ scale: 0 }} 
        animate={{ scale: 1 }} 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", bounce: 0.5, duration: 1 }}
        className="relative mb-8 cursor-pointer group"
      >
        <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-white shadow-xl flex items-center justify-center border-4 border-primary/20 overflow-hidden relative z-10 group-hover:border-primary/50 transition-colors">
          <img src="/images/mascot.png" alt="Byte the Mascot" className="w-[120%] h-[120%] object-cover animate-bounce" style={{ animationDuration: '3s' }} />
        </div>
        <motion.div 
          animate={{ rotate: 360 }} 
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[-20px] rounded-full border-2 border-dashed border-secondary opacity-50 z-0 group-hover:opacity-80 group-hover:border-primary transition-colors"
        />
      </motion.div>

      <motion.h1 
        initial={{ y: 20, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ delay: 0.3 }}
        className="text-4xl sm:text-6xl font-black text-primary mb-4 text-shadow-sm"
      >
        Welcome AI Explorers!
      </motion.h1>
      
      <motion.h2 
        initial={{ y: 20, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ delay: 0.5 }}
        className="text-2xl sm:text-3xl text-foreground font-semibold mb-12"
      >
        Today's Mission: {lesson.title}
      </motion.h2>

      <motion.div 
        initial={{ y: 20, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ delay: 0.7 }}
        className="bg-white/80 backdrop-blur rounded-3xl p-6 sm:p-8 shadow-lg border border-white/50 w-full max-w-2xl text-left"
      >
        <h3 className="text-xl font-bold text-secondary-foreground mb-4 uppercase tracking-wider flex items-center gap-2">
          <Target className="w-6 h-6 text-secondary" /> Learning Goals
        </h3>
        <ul className="space-y-4">
          {lesson.objectives.map((goal, i) => (
            <motion.li 
              key={i}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.9 + (i * 0.2) }}
              className="flex items-start gap-4 text-lg sm:text-xl font-medium text-foreground"
            >
              <div className="mt-1 bg-secondary/20 p-1 rounded-full text-secondary">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              {goal}
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}