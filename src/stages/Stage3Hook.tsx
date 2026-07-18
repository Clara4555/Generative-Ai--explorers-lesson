import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircleQuestion, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

const choices = [
  "It's magic!",
  "It's a robot brain",
  "It's something else..."
];

const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(' ');

export default function Stage3Hook() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const handleSelect = (idx: number) => {
    setSelectedIdx(idx);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#6366f1', '#f59e0b', '#ec4899', '#10b981']
    });
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center max-w-5xl mx-auto w-full h-full text-center py-6">
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="mb-4"
      >
        <div className="bg-primary/10 p-3 rounded-full inline-flex mb-4">
          <MessageCircleQuestion className="w-10 h-10 text-primary" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-foreground leading-tight max-w-3xl mx-auto">
          Have you ever asked a phone a question... and it answered you?
        </h2>
      </motion.div>

      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.05, rotate: 2 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        className="w-48 h-48 sm:w-64 sm:h-64 my-6 rounded-full shadow-xl border-8 border-white overflow-hidden cursor-pointer"
      >
        <img src="/images/hook-magic.png" alt="Magic floating phone" className="w-full h-full object-cover" />
      </motion.div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="w-full max-w-3xl"
      >
        <div className="bg-white rounded-3xl p-6 shadow-lg border-b-4 border-secondary mb-6 relative">
          <p className="text-2xl font-display font-bold text-secondary-foreground mb-6">
            Was that magic... or something else?
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-4">
            {choices.map((choice, idx) => {
              const isSelected = selectedIdx === idx;
              return (
                <motion.button
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleSelect(idx)}
                  className={cn(
                    "px-6 py-3 rounded-full font-bold text-lg transition-all duration-300 border-2",
                    isSelected 
                      ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/30" 
                      : "bg-primary/5 text-primary border-primary/20 hover:bg-primary/10 hover:border-primary/40"
                  )}
                >
                  {choice}
                </motion.button>
              );
            })}
          </div>
          
          <AnimatePresence>
            {selectedIdx !== null && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="mt-4 flex items-center justify-center gap-2 text-primary font-medium"
              >
                <Sparkles className="w-5 h-5" />
                <span>Great idea! Let's talk about it...</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <p className="text-muted-foreground font-medium text-lg">
          (Teacher: Ask the class for their ideas before clicking Next!)
        </p>
      </motion.div>
    </div>
  );
}
