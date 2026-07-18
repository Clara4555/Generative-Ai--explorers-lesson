import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, ArrowLeft, Sparkles, Smartphone, Award } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Stage13CelebrationS2({ score, onHome }: { score: number, onHome: () => void }) {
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

  // Determine badge based on quiz score
  const getBadge = () => {
    if (score >= 8) return { name: "AI Master 🏆", color: "text-yellow-500", bg: "bg-yellow-100" };
    if (score >= 5) return { name: "AI Explorer 🌟", color: "text-blue-500", bg: "bg-blue-100" };
    return { name: "AI Learner 📚", color: "text-green-500", bg: "bg-green-100" };
  };

  const badge = getBadge();

  return (
    <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full py-6 sm:py-8 h-full text-center px-4 relative">
      
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", bounce: 0.6, duration: 1 }}
        className="relative mb-4 sm:mb-8"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full blur-3xl opacity-50 animate-pulse" />
        <div className="w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 relative z-10 flex items-center justify-center">
          <div className="text-7xl sm:text-8xl md:text-9xl">🤖</div>
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -top-2 -right-2 text-2xl sm:text-3xl"
          >
            ⭐
          </motion.div>
        </div>
      </motion.div>

      <motion.h1 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-3xl sm:text-5xl md:text-6xl font-black text-secondary-foreground mb-2"
      >
        🎉 Session Complete!
      </motion.h1>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-sm sm:text-base md:text-lg text-muted-foreground mb-4"
      >
        You've learned how AI is everywhere in your daily life!
      </motion.p>

      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className={`${badge.bg} px-4 sm:px-6 py-3 sm:py-4 rounded-full shadow-lg border-2 border-primary/20 mb-4 sm:mb-6`}
      >
        <div className="flex items-center gap-2 sm:gap-3">
          <Award className="w-5 h-5 sm:w-7 sm:h-7 text-primary" />
          <span className="text-base sm:text-xl md:text-2xl font-bold text-foreground">
            Badge: <span className={badge.color}>{badge.name}</span>
          </span>
        </div>
      </motion.div>

      {/* Quick Summary of What Was Learned */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="bg-white/80 backdrop-blur rounded-2xl p-4 sm:p-6 shadow-lg border border-white/50 w-full max-w-2xl mb-6"
      >
        <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-3">What You Learned Today:</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
          <div className="bg-blue-50 rounded-xl p-2 sm:p-3 text-center border border-blue-100">
            <span className="text-xl sm:text-2xl">📱</span>
            <p className="text-[10px] sm:text-xs font-bold text-blue-700">AI in Apps</p>
          </div>
          <div className="bg-red-50 rounded-xl p-2 sm:p-3 text-center border border-red-100">
            <span className="text-xl sm:text-2xl">🎵</span>
            <p className="text-[10px] sm:text-xs font-bold text-red-700">Recommendations</p>
          </div>
          <div className="bg-green-50 rounded-xl p-2 sm:p-3 text-center border border-green-100">
            <span className="text-xl sm:text-2xl">🗺️</span>
            <p className="text-[10px] sm:text-xs font-bold text-green-700">Navigation</p>
          </div>
          <div className="bg-pink-50 rounded-xl p-2 sm:p-3 text-center border border-pink-100">
            <span className="text-xl sm:text-2xl">📸</span>
            <p className="text-[10px] sm:text-xs font-bold text-pink-700">Face Filters</p>
          </div>
          <div className="bg-purple-50 rounded-xl p-2 sm:p-3 text-center border border-purple-100">
            <span className="text-xl sm:text-2xl">🧠</span>
            <p className="text-[10px] sm:text-xs font-bold text-purple-700">How AI Learns</p>
          </div>
          <div className="bg-amber-50 rounded-xl p-2 sm:p-3 text-center border border-amber-100">
            <span className="text-xl sm:text-2xl">✅</span>
            <p className="text-[10px] sm:text-xs font-bold text-amber-700">Spot the AI</p>
          </div>
        </div>
      </motion.div>

      <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 w-full max-w-3xl">
        <motion.div 
          onClick={onHome}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex-1 bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xl border-4 border-muted cursor-pointer hover:border-primary/50 hover:shadow-2xl transition-all group"
        >
          <div className="flex flex-col items-center justify-center">
            <div className="flex items-center text-primary font-bold gap-2 group-hover:-translate-x-2 transition-transform">
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" /> 
              <span className="text-sm sm:text-base">Back to Menu</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Return to lesson library</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="flex-[2] bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-inner border-4 border-primary/20 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-primary/5 rounded-bl-full -z-10" />
          <h3 className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Coming Up Next Session</h3>
          <h4 className="text-base sm:text-xl font-bold text-foreground mb-2">AI vs Humans: Who Does What Better?</h4>
          <p className="text-xs sm:text-sm text-muted-foreground mb-2">Compare AI and human abilities!</p>
          <div className="inline-block bg-primary/20 text-primary font-bold px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs">
            🚀 Session 3
          </div>
        </motion.div>
      </div>

    </div>
  );
}