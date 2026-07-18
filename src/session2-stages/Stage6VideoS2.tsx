import { useState } from 'react';
import ReactPlayer from 'react-player';
import { motion } from 'framer-motion';
import { PlayCircle, HelpCircle, Smartphone, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function Stage6VideoS2() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="flex-1 flex flex-col items-center justify-start max-w-5xl mx-auto w-full py-4 sm:py-8 h-full overflow-y-auto">
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl sm:text-4xl font-bold text-foreground mb-2 text-center"
      >
        Watch & Learn: AI in Apps 📱
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-muted-foreground text-center mb-6"
      >
        See how AI powers the apps you use every day!
      </motion.p>

      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="w-full aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl relative flex-shrink-0"
      >
        {!isPlaying ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-blue-600/80 to-purple-600/80">
            <div className="absolute inset-0 bg-black/20" />
            {/* Decorative app icons floating */}
            <div className="absolute top-8 left-8 text-4xl opacity-30 animate-float">🎵</div>
            <div className="absolute top-8 right-8 text-4xl opacity-30 animate-float-delayed">📺</div>
            <div className="absolute bottom-8 left-8 text-4xl opacity-30 animate-float-slow">🗺️</div>
            <div className="absolute bottom-8 right-8 text-4xl opacity-30 animate-float-delayed">📸</div>
            
            <Button 
              size="lg" 
              className="relative z-10 rounded-full w-24 h-24 sm:w-32 sm:h-32 p-0 bg-secondary/90 hover:bg-secondary hover:scale-110 transition-transform"
              onClick={() => setIsPlaying(true)}
            >
              <PlayCircle className="w-12 h-12 sm:w-16 sm:h-16 text-secondary-foreground" />
            </Button>
            <p className="relative z-10 text-white font-bold mt-4 text-xl drop-shadow-lg">Watch How AI Works</p>
            <p className="relative z-10 text-white/60 text-sm mt-1 drop-shadow-lg">YouTube • Spotify • Instagram • Google Maps</p>
          </div>
        ) : (
          <ReactPlayer 
            src="https://youtu.be/2ZKs7RcJTx8?si=dtJOTb9Q_xNRcFWh" 
            width="100%" 
            height="100%" 
            playing={isPlaying}
            controls
          />
        )}
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-6 bg-white/80 p-6 rounded-3xl w-full border border-border shadow-sm shrink-0"
      >
        <h3 className="font-bold text-xl text-primary mb-4 flex items-center gap-2">
          <HelpCircle className="w-6 h-6" />
          Teacher Discussion Questions:
        </h3>
        <ul className="space-y-3 text-base sm:text-lg font-medium text-foreground">
          <li className="flex gap-3">
            <span className="text-secondary text-xl shrink-0">🤔</span> 
            What apps do you use that have AI inside them?
          </li>
          <li className="flex gap-3">
            <span className="text-secondary text-xl shrink-0">💡</span> 
            How does AI help make those apps better?
          </li>
          <li className="flex gap-3">
            <span className="text-secondary text-xl shrink-0">🎯</span> 
            Can you think of an app that doesn't use AI?
          </li>
        </ul>
      </motion.div>
    </div>
  );
}