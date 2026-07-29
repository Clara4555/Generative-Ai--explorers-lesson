import { motion } from 'framer-motion';
import { MessageCircle, Sparkles } from 'lucide-react';
import { LESSONS } from '../lib/lesson-data';
import { useLesson } from '../context/LessonContext';

export default function Stage2MeetGuide() {
  const { currentLesson } = useLesson();
  const lesson = LESSONS[(currentLesson > 0 ? currentLesson : 1) - 1];

  return (
    <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full text-center px-4">
      <motion.div 
        initial={{ scale: 0 }} 
        animate={{ scale: 1 }} 
        transition={{ type: "spring", bounce: 0.5, duration: 1 }}
        className="relative mb-8"
      >
        <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full bg-white shadow-xl flex items-center justify-center border-4 border-primary/20 overflow-hidden relative z-10">
          <img src="/images/mascot.png" alt="Byte the Mascot" className="w-[120%] h-[120%] object-cover animate-bounce" style={{ animationDuration: '3s' }} />
        </div>
      </motion.div>

      <motion.h1 
        initial={{ y: 20, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ delay: 0.3 }}
        className="text-3xl sm:text-5xl font-black text-primary mb-2"
      >
        Meet {lesson.mascotName}!
      </motion.h1>
      
      <motion.p 
        initial={{ y: 20, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ delay: 0.5 }}
        className="text-xl sm:text-2xl text-foreground font-semibold mb-6"
      >
        Your AI Guide for Today's Adventure
      </motion.p>

      <motion.div 
        initial={{ y: 20, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ delay: 0.7 }}
        className="bg-white/80 backdrop-blur rounded-3xl p-6 sm:p-8 shadow-lg border border-white/50 w-full max-w-2xl"
      >
        <div className="flex items-start gap-4 text-left">
          <div className="bg-secondary/20 p-3 rounded-full shrink-0 mt-1">
            <MessageCircle className="w-6 h-6 text-secondary" />
          </div>
          <div>
            <p className="text-lg sm:text-xl font-medium text-foreground leading-relaxed">
              {lesson.byteWelcomeMessage}
            </p>
            <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
              <Sparkles className="w-4 h-4" />
              <span>Your guide: {lesson.mascotName}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}