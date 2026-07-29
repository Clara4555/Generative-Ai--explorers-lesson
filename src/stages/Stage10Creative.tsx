import { motion } from 'framer-motion';
import { PenTool, Sparkles, BrainCircuit, Eye, MessageCircle } from 'lucide-react';
import { LESSONS } from '../lib/lesson-data';
import { useLesson } from '../context/LessonContext';

export default function Stage10Creative() {
  const { currentLesson } = useLesson();
  const lesson = LESSONS[(currentLesson > 0 ? currentLesson : 1) - 1];

  return (
    <div className="flex-1 flex flex-col items-center justify-center max-w-5xl mx-auto w-full py-8 h-full">
      <div className="text-center mb-10">
        <motion.div 
          initial={{ rotate: -180, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          className="inline-block bg-accent/20 p-4 rounded-full mb-4"
        >
          <PenTool className="w-12 h-12 text-accent" />
        </motion.div>
        <h2 className="text-3xl sm:text-5xl font-bold text-foreground">Creative Challenge</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl p-8 shadow-lg border-2 border-primary/20 flex flex-col justify-center"
        >
          <h3 className="text-2xl font-bold text-primary mb-6 flex items-center gap-3">
            <BrainCircuit className="w-8 h-8" />
            {lesson.activity?.title || "Design a Dream AI Helper!"}
          </h3>
          <p className="text-xl text-muted-foreground font-medium mb-8 leading-relaxed">
            {lesson.activity?.instruction || "If you could build an AI robot to help your school, what would it do? Grab some paper and draw your ideas!"}
          </p>
          
          <div className="space-y-4">
            {lesson.activity?.writePrompts ? (
              lesson.activity.writePrompts.map((prompt, i) => (
                <div key={i} className="flex items-start gap-4">
                  <Sparkles className="w-6 h-6 text-secondary shrink-0 mt-1" />
                  <p className="text-lg font-medium text-foreground">{prompt}</p>
                </div>
              ))
            ) : (
              <>
                <div className="flex items-start gap-4">
                  <Eye className="w-6 h-6 text-secondary shrink-0 mt-1" />
                  <p className="text-lg font-medium text-foreground">What does it look like?</p>
                </div>
                <div className="flex items-start gap-4">
                  <Sparkles className="w-6 h-6 text-secondary shrink-0 mt-1" />
                  <p className="text-lg font-medium text-foreground">What problem does it solve?</p>
                </div>
                <div className="flex items-start gap-4">
                  <MessageCircle className="w-6 h-6 text-secondary shrink-0 mt-1" />
                  <p className="text-lg font-medium text-foreground">What does its voice sound like?</p>
                </div>
              </>
            )}
          </div>
        </motion.div>

        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-accent/5 rounded-3xl p-8 shadow-sm border-2 border-accent/20 flex flex-col items-center justify-center text-center relative overflow-hidden"
        >
          <Sparkles className="absolute top-4 right-4 w-12 h-12 text-accent/20 animate-pulse" />
          <Sparkles className="absolute bottom-4 left-4 w-8 h-8 text-accent/20 animate-pulse" style={{ animationDelay: '1s' }} />
          
          <div className="w-48 h-48 mb-6">
            <img src="/images/ai-brain.png" alt="Creative AI Brain" className="w-full h-full object-contain filter drop-shadow-xl" />
          </div>
          <p className="text-2xl font-bold text-accent-foreground font-display">
            There are no wrong answers in imagination!
          </p>
        </motion.div>
      </div>
    </div>
  );
}