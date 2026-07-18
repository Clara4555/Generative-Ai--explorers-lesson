import { motion } from 'framer-motion';
import { Presentation, MessageSquare, Smartphone, Video, Music, Map } from 'lucide-react';

export default function Stage9TeacherDemoS2() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full h-full text-center p-4">
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-primary p-6 rounded-full mb-6 text-primary-foreground shadow-lg"
      >
        <Presentation className="w-16 h-16" />
      </motion.div>

      <motion.h2 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-4xl sm:text-5xl font-black text-foreground mb-3"
      >
        AI in Action! 📱
      </motion.h2>
      
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="text-lg text-muted-foreground mb-6"
      >
        Watch how AI powers the apps you use every day
      </motion.p>

      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border-4 border-primary/20 w-full text-left"
      >
        <div className="flex items-center gap-3 mb-4">
          <MessageSquare className="w-8 h-8 text-primary" />
          <h3 className="text-2xl font-bold text-foreground">Your teacher will show you:</h3>
        </div>

        {/* App Demo Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-200 flex items-center gap-3">
            <Smartphone className="w-8 h-8 text-blue-500" />
            <div>
              <p className="font-bold text-sm text-foreground">Face Recognition</p>
              <p className="text-xs text-muted-foreground">How your phone knows it's you</p>
            </div>
          </div>
          <div className="bg-red-50 rounded-xl p-4 border border-red-200 flex items-center gap-3">
            <Video className="w-8 h-8 text-red-500" />
            <div>
              <p className="font-bold text-sm text-foreground">Video Suggestions</p>
              <p className="text-xs text-muted-foreground">How YouTube recommends videos</p>
            </div>
          </div>
          <div className="bg-green-50 rounded-xl p-4 border border-green-200 flex items-center gap-3">
            <Music className="w-8 h-8 text-green-500" />
            <div>
              <p className="font-bold text-sm text-foreground">Music Recommendations</p>
              <p className="text-xs text-muted-foreground">How Spotify knows your taste</p>
            </div>
          </div>
          <div className="bg-purple-50 rounded-xl p-4 border border-purple-200 flex items-center gap-3">
            <Map className="w-8 h-8 text-purple-500" />
            <div>
              <p className="font-bold text-sm text-foreground">Smart Navigation</p>
              <p className="text-xs text-muted-foreground">How Google Maps finds routes</p>
            </div>
          </div>
        </div>

        <div className="bg-muted/50 rounded-2xl p-6 border border-border">
          <h4 className="font-bold text-lg text-primary mb-4 uppercase tracking-wider">👀 Watch for:</h4>
          <ul className="space-y-3">
            <li className="flex gap-4 text-base sm:text-lg font-medium items-start">
              <span className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0 mt-0.5">1</span>
              <span>How does the AI <span className="font-bold text-primary">learn</span> from examples?</span>
            </li>
            <li className="flex gap-4 text-base sm:text-lg font-medium items-start">
              <span className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0 mt-0.5">2</span>
              <span>What happens when the AI gets <span className="font-bold text-primary">confused</span>?</span>
            </li>
            <li className="flex gap-4 text-base sm:text-lg font-medium items-start">
              <span className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0 mt-0.5">3</span>
              <span>How does <span className="font-bold text-primary">more data</span> make the AI smarter?</span>
            </li>
          </ul>
        </div>

        <div className="mt-4 bg-amber-50 rounded-xl p-4 border border-amber-200">
          <p className="text-sm text-amber-700 font-medium flex items-center gap-2">
            <span>💡</span>
            <span>Think: Can you spot AI in the apps you use at home?</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
}