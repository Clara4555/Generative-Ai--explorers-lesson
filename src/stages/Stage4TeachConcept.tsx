import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Bot, User, Brain } from 'lucide-react';
import { Button } from '../components/ui/button';

const cards = [
  {
    title: "What is AI?",
    content: "AI stands for Artificial Intelligence. It's when we teach computers to do things that normally require human brainpower—like seeing, hearing, or making choices!",
    icon: <Brain className="w-20 h-20 text-primary" />,
    color: "bg-primary/10 border-primary/20"
  },
  {
    title: "What AI IS",
    content: "AI is a set of rules and code (called algorithms) that learns from lots of examples to get better at a specific job.",
    icon: <Bot className="w-20 h-20 text-secondary" />,
    color: "bg-secondary/10 border-secondary/20"
  },
  {
    title: "What AI is NOT",
    content: "AI is NOT magic. It's not a real person hiding inside a computer, and it doesn't have real feelings like we do.",
    icon: <User className="w-20 h-20 text-destructive" />,
    color: "bg-destructive/10 border-destructive/20"
  }
];

export default function Stage4TeachConcept() {
  const [currentIndex, setCurrentStage] = useState(0);

  const nextCard = () => setCurrentStage(p => Math.min(p + 1, cards.length - 1));
  const prevCard = () => setCurrentStage(p => Math.max(p - 1, 0));

  return (
    <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full h-full">
      <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-8 text-center">
        Let's learn the basics
      </h2>
      
      <div className="relative w-full max-w-2xl aspect-[4/3] sm:aspect-[16/9]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -50, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`absolute inset-0 rounded-3xl p-8 sm:p-12 flex flex-col items-center justify-center text-center shadow-xl border-4 ${cards[currentIndex].color} bg-white cursor-pointer group`}
          >
            <div className="mb-8 p-6 bg-white rounded-full shadow-sm group-hover:shadow-md transition-shadow group-hover:-translate-y-2 duration-300">
              {cards[currentIndex].icon}
            </div>
            <h3 className="text-3xl sm:text-4xl font-black text-foreground mb-6">
              {cards[currentIndex].title}
            </h3>
            <p className="text-xl sm:text-2xl text-muted-foreground font-medium leading-relaxed">
              {cards[currentIndex].content}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-6 mt-8">
        <Button 
          variant="outline" 
          size="icon" 
          className="w-12 h-12 rounded-full" 
          onClick={prevCard} 
          disabled={currentIndex === 0}
        >
          <ChevronLeft className="w-6 h-6" />
        </Button>
        <div className="flex gap-2">
          {cards.map((_, i) => (
            <div 
              key={i} 
              className={`w-3 h-3 rounded-full transition-colors ${i === currentIndex ? 'bg-primary' : 'bg-muted-foreground/30'}`} 
            />
          ))}
        </div>
        <Button 
          variant="outline" 
          size="icon" 
          className="w-12 h-12 rounded-full" 
          onClick={nextCard} 
          disabled={currentIndex === cards.length - 1}
        >
          <ChevronRight className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
}