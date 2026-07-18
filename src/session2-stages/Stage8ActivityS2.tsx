import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Smartphone, PlayCircle, Music, Map, Camera, 
  ShoppingBag, MessageCircle, Gamepad2, 
  XCircle, CheckCircle2, Sparkles 
} from 'lucide-react';

// simple classNames helper to avoid dependency on external utils
const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(' ');

const tiles = [
  { 
    id: 1, 
    name: "Face Recognition", 
    icon: <Smartphone className="w-10 h-10" />, 
    isAI: true, 
    reason: "✅ Phone uses AI to recognize your face and unlock!" 
  },
  { 
    id: 2, 
    name: "Video Recommendations", 
    icon: <PlayCircle className="w-10 h-10" />, 
    isAI: true, 
    reason: "✅ YouTube uses AI to suggest videos you might like!" 
  },
  { 
    id: 3, 
    name: "Music Suggestions", 
    icon: <Music className="w-10 h-10" />, 
    isAI: true, 
    reason: "✅ Spotify uses AI to recommend songs you'll enjoy!" 
  },
  { 
    id: 4, 
    name: "Navigation", 
    icon: <Map className="w-10 h-10" />, 
    isAI: true, 
    reason: "✅ Google Maps uses AI to find the fastest route!" 
  },
  { 
    id: 5, 
    name: "Photo Filters", 
    icon: <Camera className="w-10 h-10" />, 
    isAI: true, 
    reason: "✅ Instagram uses AI to track your face and add filters!" 
  },
  { 
    id: 6, 
    name: "Shopping Suggestions", 
    icon: <ShoppingBag className="w-10 h-10" />, 
    isAI: true, 
    reason: "✅ Amazon uses AI to suggest products you might like!" 
  },
  { 
    id: 7, 
    name: "Smart Assistants", 
    icon: <MessageCircle className="w-10 h-10" />, 
    isAI: true, 
    reason: "✅ Siri and Google Assistant use AI to answer your questions!" 
  },
  { 
    id: 8, 
    name: "Game Recommendations", 
    icon: <Gamepad2 className="w-10 h-10" />, 
    isAI: true, 
    reason: "✅ Game apps use AI to suggest games you might enjoy!" 
  },
  { 
    id: 9, 
    name: "Auto-Correct", 
    icon: <Sparkles className="w-10 h-10" />, 
    isAI: true, 
    reason: "✅ Your phone uses AI to auto-correct your spelling!" 
  },
];

export default function Stage8ActivityS2() {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  const toggleReveal = (id: number) => {
    setRevealed(prev => ({ ...prev, [id]: true }));
  };

  const allRevealed = Object.keys(revealed).length === tiles.length;

  return (
    <div className="flex-1 flex flex-col items-center justify-start max-w-5xl mx-auto w-full py-6 sm:py-8 h-full overflow-y-auto px-4">
      <div className="text-center mb-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
          Spot the AI! 🔍
        </h2>
        <p className="text-base sm:text-xl text-muted-foreground max-w-2xl mx-auto">
          Click each tile to discover if it uses AI. 
          <span className="block text-sm text-muted-foreground/60 mt-1">All of these apps use AI in some way!</span>
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 w-full max-w-4xl">
        {tiles.map((item) => {
          const isFlipped = revealed[item.id];
          return (
            <div 
              key={item.id} 
              className="relative w-full aspect-[4/3] cursor-pointer"
              onClick={() => toggleReveal(item.id)}
            >
              <motion.div
                initial={false}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.5, type: "spring", stiffness: 200, damping: 20 }}
                className="w-full h-full"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Front - App Icon */}
                <div 
                  className={cn(
                    "absolute inset-0 backface-hidden bg-white rounded-2xl shadow-md border-2 border-slate-200 flex flex-col items-center justify-center p-3 hover:border-primary/40 hover:shadow-lg transition-all",
                    isFlipped ? "pointer-events-none" : ""
                  )}
                >
                  <div className="text-primary mb-2 bg-primary/10 p-3 rounded-full">
                    {item.icon}
                  </div>
                  <h3 className="font-bold text-sm sm:text-base text-foreground text-center px-1">
                    {item.name}
                  </h3>
                  <span className="text-xs text-muted-foreground mt-1">Click to reveal</span>
                </div>

                {/* Back - AI Info */}
                <div 
                  className={cn(
                    "absolute inset-0 backface-hidden rounded-2xl shadow-md border-2 flex flex-col items-center justify-center p-3 text-center",
                    "bg-green-50 border-green-200"
                  )}
                  style={{ transform: 'rotateY(180deg)' }}
                >
                  <div className="bg-green-100 p-2 rounded-full mb-2">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                  <span className="font-bold text-sm text-green-700 mb-1">
                    Uses AI!
                  </span>
                  <p className="text-xs font-medium text-foreground leading-tight">
                    {item.reason}
                  </p>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>

      {allRevealed && (
        <motion.div 
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mt-6 flex items-center gap-3 bg-green-100 text-green-700 px-6 py-3 rounded-full font-bold text-lg border-2 border-green-200"
        >
          <Sparkles className="w-6 h-6" /> 
          Amazing! You found AI in every app! 🎉
        </motion.div>
      )}

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 bg-white/80 p-4 rounded-2xl border border-slate-200 max-w-2xl w-full"
      >
        <p className="text-sm text-muted-foreground text-center font-medium">
          💡 All these apps use AI to make your life easier and more fun!
        </p>
        <p className="text-xs text-muted-foreground/60 text-center mt-1">
          Teacher: Ask students to share other apps they use that might have AI
        </p>
      </motion.div>
    </div>
  );
}