import { motion } from 'framer-motion';
import { lessonData } from '../lib/lesson-data';

export default function Stage2MeetGuide() {
  return (
    <div className="flex-1 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 max-w-5xl mx-auto w-full h-full p-4">
      <motion.div 
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.9, rotate: [0, -10, 10, -10, 10, 0] }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="w-48 sm:w-80 h-48 sm:h-80 shrink-0 cursor-pointer relative group"
      >
        <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <img src="/images/mascot.png" alt={lessonData.mascotName} className="w-full h-full object-contain filter drop-shadow-2xl relative z-10" />
      </motion.div>

      <div className="flex flex-col gap-6 max-w-2xl">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
          className="bg-white rounded-3xl rounded-tl-none p-6 sm:p-8 shadow-xl border-2 border-primary/10 relative"
        >
          <div className="absolute -left-4 top-0 w-8 h-8 bg-white rotate-45 transform origin-top-left border-l-2 border-t-2 border-primary/10 hidden md:block" />
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4 leading-tight">
            Hi everyone! I'm {lessonData.mascotName}.
          </h2>
          <p className="text-xl sm:text-2xl text-foreground font-medium leading-relaxed">
            I'm a little robot friend here to help you learn all about Artificial Intelligence today!
          </p>
        </motion.div>

        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.8, type: "spring" }}
          className="bg-secondary/10 rounded-3xl rounded-bl-none p-6 sm:p-8 shadow-lg border-2 border-secondary/20 relative"
        >
          <div className="absolute -left-4 bottom-8 w-8 h-8 bg-amber-50 rotate-45 transform origin-bottom-left border-b-2 border-l-2 border-secondary/20 hidden md:block" />
          <p className="text-lg sm:text-xl text-secondary-foreground font-medium leading-relaxed">
            Don't worry if "Artificial Intelligence" sounds like a big fancy word. By the end of today, you'll be an expert AI spotter! Ready to go?
          </p>
        </motion.div>
      </div>
    </div>
  );
}