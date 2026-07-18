import { useState } from 'react';
import ReactPlayer from 'react-player';
import { motion } from 'framer-motion';
import { PlayCircle, HelpCircle } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function Stage6Video() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="flex-1 flex flex-col items-center justify-start max-w-5xl mx-auto w-full py-4 sm:py-8 h-full overflow-y-auto">
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl sm:text-4xl font-bold text-foreground mb-6 text-center"
      >
        Watch & Learn
      </motion.h2>

      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="w-full aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl relative flex-shrink-0"
      >
        {!isPlaying ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[url('https://img.youtube.com/vi/GKOoIqoqCxc/maxresdefault.jpg')] bg-cover bg-center">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
            <Button 
              size="lg" 
              className="relative z-10 rounded-full w-24 h-24 sm:w-32 sm:h-32 p-0 bg-primary/90 hover:bg-primary hover:scale-110 transition-transform"
              onClick={() => setIsPlaying(true)}
            >
              <PlayCircle className="w-12 h-12 sm:w-16 sm:h-16 text-white" />
            </Button>
            <p className="relative z-10 text-white font-bold mt-4 text-xl">Play Video</p>
          </div>
        ) : (
        <ReactPlayer
          src="https://www.youtube.com/watch?v=GKOoIqoqCxc"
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
        className="mt-8 bg-white/80 p-6 rounded-3xl w-full border border-border shadow-sm shrink-0"
      >
        <h3 className="font-bold text-xl text-primary mb-4">Teacher Discussion Questions:</h3>
        <ul className="space-y-3 text-lg font-medium text-foreground">
          <li className="flex gap-3"><HelpCircle className="text-secondary w-6 h-6 shrink-0" /> What was one cool thing the robot could do?</li>
          <li className="flex gap-3"><HelpCircle className="text-secondary w-6 h-6 shrink-0" /> Does AI have a real brain like we do?</li>
        </ul>
      </motion.div>
    </div>
  );
}