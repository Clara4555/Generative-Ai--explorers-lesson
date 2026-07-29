import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LESSONS } from '../lib/lesson-data';
import { useLesson } from '../context/LessonContext';
import { BookOpen, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Stage4TeachConcept() {
  const { currentLesson } = useLesson();
  const lesson = LESSONS[(currentLesson > 0 ? currentLesson : 1) - 1];
  const [currentCard, setCurrentCard] = useState(0);
  
  const cards = lesson.learn?.cards || [];
  const totalCards = cards.length;

  const goNext = () => {
    if (currentCard < totalCards - 1) {
      setCurrentCard(prev => prev + 1);
    }
  };

  const goPrev = () => {
    if (currentCard > 0) {
      setCurrentCard(prev => prev - 1);
    }
  };

  // If no cards, show default
  if (totalCards === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-xl text-muted-foreground">No content available for this lesson.</p>
      </div>
    );
  }

  const card = cards[currentCard];

  return (
    <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full px-4 py-8">
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-6"
      >
        <div className="flex items-center justify-center gap-3 mb-2">
          <BookOpen className="w-8 h-8 text-primary" />
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            {lesson.learn?.title || "Learn About AI"}
          </h2>
        </div>
        <p className="text-lg text-muted-foreground">
          {lesson.learn?.subtitle || ""}
        </p>
        <div className="flex items-center justify-center gap-2 mt-2">
          {Array.from({ length: totalCards }).map((_, i) => (
            <div 
              key={i}
              className={cn(
                "h-2 rounded-full transition-all",
                i === currentCard ? "w-8 bg-primary" : "w-2 bg-muted"
              )}
            />
          ))}
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentCard}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-primary/10 w-full max-w-3xl"
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-primary mb-4">
            {card.title}
          </h3>
          <p className="text-lg text-foreground leading-relaxed mb-6">
            {card.body}
          </p>
          
          <div className="bg-secondary/10 rounded-2xl p-4 mb-4">
            <div className="flex items-center gap-2 text-secondary font-semibold mb-2">
              <Sparkles className="w-5 h-5" />
              <span>Fun Fact</span>
            </div>
            <p className="text-lg text-foreground">{card.funFact}</p>
          </div>

          {card.quiz && (
            <div className="bg-muted/30 rounded-2xl p-4 border-2 border-muted">
              <p className="font-medium text-foreground">
                💡 Quick Check: {card.quiz.question}
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                {card.quiz.explanation}
              </p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="flex items-center gap-4 mt-6">
        <button 
          onClick={goPrev}
          disabled={currentCard === 0}
          className={cn(
            "p-3 rounded-full border-2 transition-all",
            currentCard === 0 
              ? "border-muted text-muted-foreground cursor-not-allowed" 
              : "border-primary text-primary hover:bg-primary/10"
          )}
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <span className="text-sm font-medium text-muted-foreground">
          {currentCard + 1} / {totalCards}
        </span>
        <button 
          onClick={goNext}
          disabled={currentCard === totalCards - 1}
          className={cn(
            "p-3 rounded-full border-2 transition-all",
            currentCard === totalCards - 1 
              ? "border-muted text-muted-foreground cursor-not-allowed" 
              : "border-primary text-primary hover:bg-primary/10"
          )}
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}