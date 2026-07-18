import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Smartphone, Sparkles, Music, Map, Camera, ShoppingBag, MessageCircle } from 'lucide-react';
import { Button } from '../components/ui/button';

const cards = [
  {
    title: "AI in Your Phone 📱",
    content: "Every time you unlock your phone with your face, AI is working! It looks at your face and says 'Yes, that's you!' — just like it learned from millions of faces.",
    icon: <Smartphone className="w-20 h-20 text-blue-500" />,
    color: "bg-blue-50 border-blue-200",
    example: "Face Recognition"
  },
  {
    title: "AI Knows What You Like 🎵",
    content: "Spotify and YouTube use AI to suggest songs and videos you might enjoy. AI looks at what you've watched before and finds similar things you'll love!",
    icon: <Music className="w-20 h-20 text-green-500" />,
    color: "bg-green-50 border-green-200",
    example: "Recommendations"
  },
  {
    title: "AI Helps You Explore 🗺️",
    content: "Google Maps uses AI to find the fastest route. It looks at traffic data, road conditions, and millions of other trips to get you where you're going quickly!",
    icon: <Map className="w-20 h-20 text-red-500" />,
    color: "bg-red-50 border-red-200",
    example: "Navigation"
  },
  {
    title: "AI Makes You Look Great 📸",
    content: "Snapchat and Instagram filters use AI to track your face in real-time. It finds your eyes, nose, and mouth to put bunny ears or sparkles on you!",
    icon: <Camera className="w-20 h-20 text-pink-500" />,
    color: "bg-pink-50 border-pink-200",
    example: "Face Filters"
  },
  {
    title: "AI Helps You Shop 🛒",
    content: "Amazon and online stores use AI to suggest products you might want. It looks at what you've bought and what other people like you have bought!",
    icon: <ShoppingBag className="w-20 h-20 text-orange-500" />,
    color: "bg-orange-50 border-orange-200",
    example: "Shopping Suggestions"
  }
];

export default function Stage4TeachConceptS2() {
  const [currentIndex, setCurrentStage] = useState(0);

  const nextCard = () => setCurrentStage(p => Math.min(p + 1, cards.length - 1));
  const prevCard = () => setCurrentStage(p => Math.max(p - 1, 0));

  return (
    <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full h-full p-4">
      <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-center">
        AI is Everywhere! 🌍
      </h2>
      <p className="text-muted-foreground text-center mb-6 text-sm sm:text-base">
        Swipe through to see where AI lives in your daily life
      </p>
      
      <div className="relative w-full max-w-2xl aspect-[4/3] sm:aspect-[16/9]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -50, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className={`absolute inset-0 rounded-3xl p-6 sm:p-10 flex flex-col items-center justify-center text-center shadow-xl border-4 ${cards[currentIndex].color} bg-white`}
          >
            <div className="mb-4 p-4 bg-white rounded-full shadow-sm">
              {cards[currentIndex].icon}
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-foreground mb-3">
              {cards[currentIndex].title}
            </h3>
            <p className="text-base sm:text-xl text-muted-foreground font-medium leading-relaxed">
              {cards[currentIndex].content}
            </p>
            <div className="mt-4 px-4 py-2 bg-white/80 rounded-full border border-slate-200">
              <span className="text-sm font-bold text-primary">💡 Example: {cards[currentIndex].example}</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-4 mt-6">
        <Button 
          variant="outline" 
          size="icon" 
          className="w-10 h-10 rounded-full" 
          onClick={prevCard} 
          disabled={currentIndex === 0}
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <div className="flex gap-2">
          {cards.map((_, i) => (
            <div 
              key={i} 
              className={`w-2.5 h-2.5 rounded-full transition-colors ${i === currentIndex ? 'bg-primary' : 'bg-muted-foreground/30'}`} 
            />
          ))}
        </div>
        <Button 
          variant="outline" 
          size="icon" 
          className="w-10 h-10 rounded-full" 
          onClick={nextCard} 
          disabled={currentIndex === cards.length - 1}
        >
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>
      
      <p className="text-xs text-muted-foreground/60 mt-4">
        {currentIndex + 1} of {cards.length} • AI in Everyday Life
      </p>
    </div>
  );
}