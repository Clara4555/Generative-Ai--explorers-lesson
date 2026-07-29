import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, ArrowRight } from 'lucide-react';
import { LESSONS } from '../lib/lesson-data';
import { useLesson } from '../context/LessonContext';
import confetti from 'canvas-confetti';

export default function Stage13Celebration({ score, onNextSession }: { score: number, onNextSession?: () => void }) {
  const { currentLesson } = useLesson();
  
  // Get current lesson using currentLesson (which is the ID, not index)
  const lesson = LESSONS.find(l => l.id === currentLesson);
  // Get next lesson by finding the lesson with id = currentLesson + 1
  const nextLesson = LESSONS.find(l => l.id === (currentLesson + 1));

  useEffect(() => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  // If no lesson found, show loading or fallback
  if (!lesson) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center">
        <p className="text-white">Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full py-8 h-full text-center relative">
      
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", bounce: 0.6, duration: 1 }}
        className="relative mb-8"
      >
        <div className="absolute inset-0 bg-yellow-400 rounded-full blur-3xl opacity-50 animate-pulse" />
        <div className="w-48 h-48 sm:w-64 sm:h-64 relative z-10">
          <img src="/images/celebration-badge.png" alt="AI Spotter Badge" className="w-full h-full drop-shadow-2xl" />
        </div>
      </motion.div>

      <motion.h1 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-5xl sm:text-7xl font-black text-primary mb-4"
      >
        {lesson.emoji} Lesson Complete!
      </motion.h1>

      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="flex items-center gap-4 bg-white/80 backdrop-blur px-8 py-4 rounded-full shadow-lg border-2 border-yellow-400 mb-12"
      >
        <Trophy className="w-8 h-8 text-yellow-500" />
        <span className="text-2xl font-bold text-foreground">
          You earned the <span className="text-yellow-600">AI Spotter</span> Badge!
        </span>
      </motion.div>

      {nextLesson && onNextSession && (
        <motion.div 
          onClick={onNextSession}
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="bg-white rounded-3xl p-8 shadow-xl border-4 border-muted w-full max-w-2xl relative overflow-hidden group cursor-pointer hover:border-primary/50 hover:shadow-2xl transition-all"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -z-10 transition-transform group-hover:scale-110" />
          <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-2">Coming Up Next Session</h3>
          <h4 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">{nextLesson.title}</h4>
          <div className="flex items-center justify-center text-primary font-bold text-lg gap-2 cursor-pointer group-hover:translate-x-2 transition-transform">
            Start Session {nextLesson.id} <ArrowRight className="w-6 h-6" />
          </div>
        </motion.div>
      )}

      {!nextLesson && (
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="bg-white rounded-3xl p-8 shadow-xl border-4 border-yellow-400 w-full max-w-2xl"
        >
          <h3 className="text-2xl font-bold text-foreground mb-4">🎉 You've Completed All Lessons!</h3>
          <p className="text-xl text-muted-foreground">You are now an AI Master Explorer! 🏆</p>
        </motion.div>
      )}

    </div>
  );
}