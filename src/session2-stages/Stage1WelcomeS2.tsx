import { motion } from 'framer-motion';
import { session2Data } from '../lib/lesson-data';
import { CheckCircle2, Target, Smartphone, Sparkles } from 'lucide-react';

export default function Stage1WelcomeS2() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full text-center">
      {/* Icon with subtle animation */}
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative mb-8"
      >
        <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 shadow-xl flex items-center justify-center border-4 border-secondary/30 overflow-hidden relative z-10">
          <Smartphone className="w-24 h-24 sm:w-32 sm:h-32 text-primary" />
          <div className="absolute top-2 right-2">
            <Sparkles className="w-8 h-8 text-yellow-400" />
          </div>
        </div>
      </motion.div>

      {/* Title with fade in */}
      <motion.h1 
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="text-4xl sm:text-6xl font-black text-secondary-foreground mb-4 text-shadow-sm"
      >
        AI Is Everywhere! 📱
      </motion.h1>
      
      {/* Subtitle with fade in */}
      <motion.h2 
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="text-2xl sm:text-3xl text-foreground font-semibold mb-12"
      >
        Session 2: {session2Data.moduleName}
      </motion.h2>

      {/* Learning Goals Card */}
      <motion.div 
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.4 }}
        className="bg-white/80 backdrop-blur rounded-3xl p-6 sm:p-8 shadow-lg border border-white/50 w-full max-w-2xl text-left"
      >
        <div className="flex items-center gap-3 mb-6">
          <Target className="w-7 h-7 text-primary" />
          <h3 className="text-xl font-bold text-primary uppercase tracking-wider">
            Learning Goals
          </h3>
        </div>
        <ul className="space-y-4">
          {session2Data.learningGoals.map((goal, i) => (
            <motion.li 
              key={i}
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 + (i * 0.1), duration: 0.3 }}
              className="flex items-start gap-4 text-lg sm:text-xl font-medium text-foreground"
            >
              <div className="mt-1 bg-primary/10 p-1 rounded-full text-primary shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              {goal}
            </motion.li>
          ))}
        </ul>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.4 }}
          className="mt-6 pt-6 border-t border-gray-200"
        >
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            <span className="bg-primary/10 px-3 py-1 rounded-full text-primary text-xs font-bold">
              📱 Key Skill
            </span>
            <span>Identifying AI in apps and everyday life</span>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}