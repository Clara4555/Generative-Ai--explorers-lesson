import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Bot, User } from 'lucide-react';
import { Button } from '../components/ui/button';
import { LESSONS } from '../lib/lesson-data';
import { useLesson } from '../context/LessonContext';
import confetti from 'canvas-confetti';

// Default questions
const defaultQuestions = [
  { text: "A robot vacuum that maps your living room", isAI: true },
  { text: "Your friend drawing you a birthday card", isAI: false },
  { text: "An app that finishes your sentence when texting", isAI: true },
  { text: "A teacher grading your handwritten essay", isAI: false },
  { text: "A photo app that turns you into a cartoon", isAI: true }
];

export default function Stage7Quiz({ onScoreUpdate }: { onScoreUpdate: (score: number) => void }) {
  const { currentLesson } = useLesson();
  const lesson = LESSONS[(currentLesson > 0 ? currentLesson : 1) - 1];
  
  // Use lesson-specific quiz questions if available
  const questions = lesson.quizQuestions || defaultQuestions;
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [wasCorrect, setWasCorrect] = useState(false);

  const handleAnswer = (pickedAI: boolean) => {
    if (showAnswer) return;
    
    const correct = pickedAI === questions[currentIndex].isAI;
    setWasCorrect(correct);
    setShowAnswer(true);
    
    if (correct) {
      setScore(s => s + 1);
      onScoreUpdate(score + 1);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#f59e0b', '#ec4899']
      });
    }

    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(i => i + 1);
        setShowAnswer(false);
      }
    }, 2000);
  };

  const isDone = currentIndex === questions.length - 1 && showAnswer;

  return (
    <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full h-full">
      <h2 className="text-3xl font-bold text-foreground mb-2 text-center">AI or Human?</h2>
      <p className="text-muted-foreground text-lg mb-8 font-medium">Question {currentIndex + 1} of {questions.length}</p>

      <div className="relative w-full max-w-2xl h-80 perspective-1000">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ rotateX: -90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            exit={{ rotateX: 90, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 bg-white rounded-3xl p-8 shadow-xl border-4 border-primary/10 flex flex-col items-center justify-center text-center backface-hidden"
          >
            <p className="text-2xl sm:text-4xl font-bold text-foreground leading-tight mb-8">
              "{questions[currentIndex].text}"
            </p>

            <AnimatePresence>
              {showAnswer && (
                <motion.div 
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className={`absolute inset-0 rounded-2xl flex items-center justify-center bg-white/95 backdrop-blur-sm z-10 flex-col gap-4 border-4 ${wasCorrect ? 'border-green-400' : 'border-red-400'}`}
                >
                  {wasCorrect ? (
                    <>
                      <div className="bg-green-100 p-6 rounded-full"><Check className="w-20 h-20 text-green-500" /></div>
                      <span className="text-4xl font-black text-green-600">Correct!</span>
                    </>
                  ) : (
                    <>
                      <div className="bg-red-100 p-6 rounded-full"><X className="w-20 h-20 text-red-500" /></div>
                      <span className="text-4xl font-black text-red-600">Oops!</span>
                      <span className="text-xl font-medium text-muted-foreground mt-2">
                        That was {questions[currentIndex].isAI ? "AI" : "Human"}.
                      </span>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex gap-4 sm:gap-8 w-full justify-center">
              <Button 
                onClick={() => handleAnswer(true)} 
                disabled={showAnswer}
                size="lg"
                className="h-24 flex-1 text-2xl font-bold bg-primary hover:bg-primary/90 gap-3 rounded-2xl"
              >
                <Bot className="w-8 h-8" /> AI
              </Button>
              <Button 
                onClick={() => handleAnswer(false)} 
                disabled={showAnswer}
                size="lg"
                className="h-24 flex-1 text-2xl font-bold bg-secondary text-secondary-foreground hover:bg-secondary/90 gap-3 rounded-2xl"
              >
                <User className="w-8 h-8" /> Human
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {isDone && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 text-center"
        >
          <p className="text-2xl font-bold text-foreground">
            Quiz Complete! You scored {score} out of {questions.length}.
          </p>
        </motion.div>
      )}
    </div>
  );
}