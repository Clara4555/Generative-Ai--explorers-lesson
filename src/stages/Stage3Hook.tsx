import { motion } from 'framer-motion';
import { LESSONS } from '../lib/lesson-data';
import { useLesson } from '../context/LessonContext';
import { Lightbulb, Sparkles } from 'lucide-react';

export default function Stage3Hook() {
  const { currentLesson } = useLesson();
  const lesson = LESSONS[(currentLesson > 0 ? currentLesson : 1) - 1];

  // If no hook data, show a default
  const hasHook = lesson.hookTitle && lesson.hookDescription;

  return (
    <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full text-center px-4">
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-secondary/20 p-4 rounded-full mb-6"
      >
        <Lightbulb className="w-12 h-12 text-secondary" />
      </motion.div>

      <motion.h1 
        initial={{ y: 20, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ delay: 0.3 }}
        className="text-2xl sm:text-4xl font-bold text-foreground mb-4"
      >
        {hasHook ? lesson.hookTitle : "Let's Think About AI"}
      </motion.h1>
      
      <motion.p 
        initial={{ y: 20, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ delay: 0.5 }}
        className="text-xl sm:text-2xl text-muted-foreground font-medium mb-8"
      >
        {hasHook ? lesson.hookDescription : "What do you already know about AI?"}
      </motion.p>

      <motion.div 
        initial={{ y: 20, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ delay: 0.7 }}
        className="bg-white/80 backdrop-blur rounded-3xl p-6 sm:p-8 shadow-lg border border-white/50 w-full max-w-2xl"
      >
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="w-6 h-6 text-primary" />
          <h3 className="text-lg font-bold text-foreground">Think About It</h3>
        </div>
        
        {lesson.hookChoices && lesson.hookChoices.length > 0 ? (
          <div className="space-y-3">
            {lesson.hookChoices.map((choice, index) => (
              <div 
                key={index}
                className="bg-muted/30 p-4 rounded-xl border-2 border-muted hover:border-primary/30 transition-colors cursor-pointer"
              >
                <span className="text-lg font-medium text-foreground">{choice}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-lg text-muted-foreground">
            Share your thoughts with the class!
          </p>
        )}
      </motion.div>
    </div>
  );
}