import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, ThumbsUp, ThumbsDown, Smartphone, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

const Button = ({ size, ...props }: any) => <button type="button" {...props} />;

const questions = [
  { 
    text: "Your phone unlocks when it sees your face", 
    isAI: true, 
    explanation: "✅ Yes! This uses AI face recognition. The AI learned what your face looks like from thousands of examples!" 
  },
  { 
    text: "A calculator adds up numbers", 
    isAI: false, 
    explanation: "❌ No! This is just math. A calculator follows fixed rules, it doesn't learn like AI does." 
  },
  { 
    text: "YouTube suggests videos you might like", 
    isAI: true, 
    explanation: "✅ Yes! YouTube uses AI recommendations. It looks at what you've watched and finds similar videos you'll enjoy!" 
  },
  { 
    text: "Google Maps finds the fastest route", 
    isAI: true, 
    explanation: "✅ Yes! Google Maps uses AI to analyze traffic patterns and find the quickest way to your destination." 
  },
  { 
    text: "A timer counts down 5 minutes", 
    isAI: false, 
    explanation: "❌ No! This is just a timer. It follows a simple countdown, it doesn't learn or think." 
  },
  { 
    text: "Instagram filters track your face", 
    isAI: true, 
    explanation: "✅ Yes! Instagram uses AI to track your face and put filters on you. It learned from millions of faces!" 
  },
  { 
    text: "Spotify suggests songs you might like", 
    isAI: true, 
    explanation: "✅ Yes! Spotify uses AI to recommend music. It learns your taste from every song you listen to." 
  },
  { 
    text: "A light switch turns on and off", 
    isAI: false, 
    explanation: "❌ No! A light switch is simple. It doesn't learn or make decisions like AI does." 
  },
  { 
    text: "Netflix recommends movies based on what you watched", 
    isAI: true, 
    explanation: "✅ Yes! Netflix uses AI to suggest movies and shows you might like based on your viewing history." 
  },
  { 
    text: "A fridge beeps when you leave the door open", 
    isAI: false, 
    explanation: "❌ No! This is just a sensor. It doesn't learn or think, it just beeps when the door is open." 
  },
  { 
    text: "Siri or Google Assistant answers your questions", 
    isAI: true, 
    explanation: "✅ Yes! Voice assistants use AI to understand your voice and find the right answer." 
  },
  { 
    text: "A washing machine starts when you press 'Start'", 
    isAI: false, 
    explanation: "❌ No! This is just a button. The washing machine doesn't learn, it just follows the cycle you choose." 
  },
  { 
    text: "Amazon recommends products you might like", 
    isAI: true, 
    explanation: "✅ Yes! Amazon uses AI to suggest products based on what you've bought and what other people like you bought." 
  },
  { 
    text: "A toaster pops up when toast is ready", 
    isAI: false, 
    explanation: "❌ No! This is just a timer. The toaster doesn't learn, it just pops up when the timer is done." 
  },
  { 
    text: "Your phone auto-corrects your spelling", 
    isAI: true, 
    explanation: "✅ Yes! Auto-correct uses AI to learn how you type and suggest the right words." 
  },
  { 
    text: "A door opens when you pull the handle", 
    isAI: false, 
    explanation: "❌ No! This is just a door. It doesn't learn, it just opens when you pull it." 
  },
  { 
    text: "Snapchat filters change your face", 
    isAI: true, 
    explanation: "✅ Yes! Snapchat uses AI to track your face and add fun filters in real-time!" 
  }
];

export default function Stage7QuizS2({ onScoreUpdate }: { onScoreUpdate: (score: number) => void }) {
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
        particleCount: 60,
        spread: 50,
        origin: { y: 0.6 },
        colors: ['#22c55e', '#3b82f6', '#eab308']
      });
    }

    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(i => i + 1);
        setShowAnswer(false);
      }
    }, 3000);
  };

  const isDone = currentIndex === questions.length - 1 && showAnswer;

  // Calculate stats
  const totalQuestions = questions.length;
  const percentage = Math.round((score / totalQuestions) * 100);

  return (
    <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full h-full p-4">
      <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-2 text-center">
        AI or Not? 🤔
      </h2>
      <p className="text-muted-foreground text-base sm:text-lg mb-6 font-medium text-center">
        Is this AI or just a regular thing? • {currentIndex + 1} of {questions.length}
      </p>

      {/* Progress bar for quiz */}
      <div className="w-full max-w-3xl bg-slate-100 rounded-full h-2.5 mb-6">
        <div
          className="h-full bg-gradient-to-r from-primary to-purple-500 rounded-full transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
        />
      </div>

      <div className="relative w-full max-w-3xl min-h-[380px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ rotateX: -90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            exit={{ rotateX: 90, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 bg-white rounded-3xl p-6 sm:p-8 shadow-xl border-4 border-secondary/10 flex flex-col items-center justify-center text-center"
          >
            <p className="text-xl sm:text-3xl font-bold text-foreground leading-tight mb-6">
              {questions[currentIndex].text}
            </p>

            <AnimatePresence>
              {showAnswer && (
                <motion.div 
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className={`absolute inset-0 rounded-2xl flex items-center justify-center bg-white/95 backdrop-blur-sm z-10 flex-col gap-3 border-4 p-6 ${
                    wasCorrect ? 'border-green-400' : 'border-red-400'
                  }`}
                >
                  {wasCorrect ? (
                    <>
                      <div className="bg-green-100 p-3 rounded-full">
                        <Check className="w-12 h-12 text-green-500" />
                      </div>
                      <span className="text-2xl font-black text-green-600">Correct! 🎉</span>
                    </>
                  ) : (
                    <>
                      <div className="bg-red-100 p-3 rounded-full">
                        <X className="w-12 h-12 text-red-500" />
                      </div>
                      <span className="text-2xl font-black text-red-600">Not Quite!</span>
                    </>
                  )}
                  <div className="bg-muted/50 p-4 rounded-xl mt-2 w-full max-w-lg">
                    <p className="text-base sm:text-lg font-medium text-foreground">
                      {questions[currentIndex].explanation}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex gap-3 sm:gap-6 w-full justify-center mt-auto">
              <Button 
                onClick={() => handleAnswer(true)} 
                disabled={showAnswer}
                size="lg"
                className="h-20 flex-1 text-lg sm:text-2xl font-bold bg-green-500 hover:bg-green-600 text-white gap-2 rounded-2xl"
              >
                <Smartphone className="w-6 h-6 sm:w-8 sm:h-8" /> Yes, it's AI
              </Button>
              <Button 
                onClick={() => handleAnswer(false)} 
                disabled={showAnswer}
                size="lg"
                className="h-20 flex-1 text-lg sm:text-2xl font-bold bg-red-500 hover:bg-red-600 text-white gap-2 rounded-2xl"
              >
                <Sparkles className="w-6 h-6 sm:w-8 sm:h-8" /> No, not AI
              </Button>
            </div>

            {/* Score tracker */}
            <div className="absolute bottom-4 left-4 text-xs text-muted-foreground">
              Score: {score}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {isDone && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 text-center bg-white rounded-2xl p-6 shadow-lg border border-primary/10 max-w-md w-full"
        >
          <p className="text-2xl font-bold text-foreground">
            🎯 Quiz Complete!
          </p>
          <p className="text-lg text-muted-foreground mt-2">
            You scored <span className="font-bold text-primary text-3xl">{score}</span> out of {questions.length}
          </p>
          <div className="w-full bg-slate-100 rounded-full h-3 mt-4 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                percentage >= 80 ? 'bg-green-500' :
                percentage >= 60 ? 'bg-amber-500' :
                'bg-red-500'
              }`}
              style={{ width: `${percentage}%` }}
            />
          </div>
          <p className="text-sm text-muted-foreground mt-2">{percentage}% correct</p>
          {percentage >= 80 ? (
            <p className="text-green-600 font-bold mt-3 text-lg">🌟 Amazing! You're an AI Expert!</p>
          ) : percentage >= 60 ? (
            <p className="text-amber-600 font-bold mt-3 text-lg">💪 Good job! Keep learning!</p>
          ) : (
            <p className="text-blue-600 font-bold mt-3 text-lg">📚 Review the lessons and try again!</p>
          )}
        </motion.div>
      )}
    </div>
  );
}