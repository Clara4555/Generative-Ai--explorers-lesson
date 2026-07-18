import { motion } from 'framer-motion';
import { Smartphone, Sparkles } from 'lucide-react';

export default function Stage3HookS2() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center max-w-5xl mx-auto w-full h-full text-center p-4">
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="mb-6"
      >
        <div className="bg-secondary/20 p-4 rounded-full inline-flex mb-4">
          <Smartphone className="w-12 h-12 text-secondary-foreground" />
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-foreground leading-tight max-w-3xl mx-auto">
          Did you know AI is in your pocket?
        </h2>
      </motion.div>

      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 my-6 w-full max-w-2xl"
      >
        {[
          { emoji: '📱', label: 'Face Unlock' },
          { emoji: '🎵', label: 'Music Suggestions' },
          { emoji: '📺', label: 'Video Recommendations' },
          { emoji: '🗺️', label: 'Maps & Navigation' },
          { emoji: '📸', label: 'Photo Filters' },
          { emoji: '🛒', label: 'Shopping Suggestions' },
          { emoji: '🎮', label: 'Game Recommendations' },
          { emoji: '💬', label: 'Smart Assistants' },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4 + (i * 0.05), duration: 0.3, type: "spring", stiffness: 300 }}
            className="bg-white rounded-2xl p-3 sm:p-4 shadow-md border border-slate-100 hover:shadow-lg transition"
          >
            <div className="text-3xl sm:text-4xl mb-1">{item.emoji}</div>
            <p className="text-xs sm:text-sm font-medium text-foreground">{item.label}</p>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="bg-white rounded-3xl p-6 shadow-lg border-b-4 border-primary max-w-2xl mx-auto"
      >
        <p className="text-2xl font-display font-bold text-primary mb-2">
          AI is everywhere! 🌍
        </p>
        <p className="text-muted-foreground font-medium text-base sm:text-lg">
          From your phone to your favourite apps — AI is helping you every day!
        </p>
        <p className="text-sm text-muted-foreground/60 mt-3">
          (Teacher: Ask students to share one app they use that has AI!)
        </p>
      </motion.div>
    </div>
  );
}