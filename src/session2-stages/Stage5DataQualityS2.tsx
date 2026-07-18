import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Smartphone, Users, ThumbsUp, ShieldCheck } from 'lucide-react';
import { Button } from '../components/ui/button';

const slides = [
  {
    title: "AI Learns From Examples 📚",
    content: "AI learns by looking at thousands of examples. Just like you learned to recognize a dog by seeing many dogs, AI learns by seeing lots of data!",
    icon: <Smartphone className="w-16 h-16 text-blue-500" />,
    color: "bg-blue-50 border-blue-200",
    example: "YouTube watches millions of videos to learn what you like"
  },
  {
    title: "The More Data, The Smarter 🧠",
    content: "The more examples AI sees, the better it gets! Spotify learns your music taste from every song you listen to and skip.",
    icon: <Users className="w-16 h-16 text-purple-500" />,
    color: "bg-purple-50 border-purple-200",
    example: "Netflix learns from what millions of people watch"
  },
  {
    title: "Good Data = Smart AI ✅",
    content: "When AI gets lots of clear, different examples, it becomes really smart! That's how Google Maps knows the fastest route.",
    icon: <ThumbsUp className="w-16 h-16 text-green-500" />,
    color: "bg-green-50 border-green-200",
    example: "Instagram filters work because AI learned from millions of faces"
  }
];

export default function Stage5DataQualityS2() {
  const [currentIndex, setCurrentStage] = useState(0);

  const nextCard = () => setCurrentStage(p => Math.min(p + 1, slides.length - 1));
  const prevCard = () => setCurrentStage(p => Math.max(p - 1, 0));

  return (
    <div className="flex-1 flex flex-col lg:flex-row items-center justify-center max-w-6xl mx-auto w-full h-full gap-8 p-4">
      
      <div className="w-full lg:w-1/2 flex justify-center">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md aspect-square rounded-[3rem] shadow-xl border-4 border-white overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10 p-6 flex flex-col items-center justify-center"
        >
          <div className="text-8xl sm:text-9xl mb-4">📱</div>
          <div className="grid grid-cols-3 gap-2 w-full max-w-xs">
            {['🎵', '📺', '🗺️', '📸', '🛒', '💬', '🎮', '📱', '✨'].map((emoji, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
                className="bg-white rounded-xl p-2 text-center shadow-sm text-2xl"
              >
                {emoji}
              </motion.div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-4 font-medium">
            AI is learning from your apps right now!
          </p>
        </motion.div>
      </div>

      <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start">
        <h2 className="text-3xl sm:text-5xl font-black text-foreground mb-6 text-center lg:text-left">
          How AI Learns 📚
        </h2>
        
        <div className="relative w-full aspect-[4/3] sm:aspect-video lg:aspect-auto lg:h-80">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className={`absolute inset-0 rounded-3xl p-6 sm:p-8 flex flex-col items-start justify-center text-left shadow-lg border-2 ${slides[currentIndex].color} bg-white`}
            >
              <div className="mb-4 p-4 bg-white rounded-2xl shadow-sm inline-flex">
                {slides[currentIndex].icon}
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
                {slides[currentIndex].title}
              </h3>
              <p className="text-base sm:text-lg text-muted-foreground font-medium leading-relaxed">
                {slides[currentIndex].content}
              </p>
              <div className="mt-4 px-4 py-2 bg-white/80 rounded-full border border-slate-200">
                <span className="text-sm font-bold text-primary">💡 {slides[currentIndex].example}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-4 mt-6">
          <Button 
            variant="outline" 
            size="icon" 
            className="w-12 h-12 rounded-full bg-white" 
            onClick={prevCard} 
            disabled={currentIndex === 0}
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <div className="flex gap-2">
            {slides.map((_, i) => (
              <div 
                key={i} 
                className={`w-3 h-3 rounded-full transition-colors ${i === currentIndex ? 'bg-primary' : 'bg-muted-foreground/30'}`} 
              />
            ))}
          </div>
          <Button 
            variant="outline" 
            size="icon" 
            className="w-12 h-12 rounded-full bg-white" 
            onClick={nextCard} 
            disabled={currentIndex === slides.length - 1}
          >
            <ChevronRight className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </div>
  );
}