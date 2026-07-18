import { motion } from 'framer-motion';
import { 
  Trophy, Smartphone, Play, Music, Map, Camera, 
  Sparkles, Target, CheckCircle2, Brain, Eye, Award
} from 'lucide-react';

export default function Stage10CreativeS2() {
  return (
    <div className="flex-1 flex flex-col items-center justify-start max-w-5xl mx-auto w-full py-4 sm:py-6 h-full overflow-y-auto px-3 sm:px-4">
      <div className="text-center mb-4 sm:mb-6">
        <motion.div 
          initial={{ rotate: -180, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-block bg-accent/20 p-3 sm:p-4 rounded-full mb-2 sm:mb-3"
        >
          <Trophy className="w-8 h-8 sm:w-10 sm:h-10 text-accent" />
        </motion.div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
          AI Review Challenge! 🏆
        </h2>
        <p className="text-sm sm:text-base md:text-lg text-muted-foreground mt-1 sm:mt-2">
          Show what you've learned about AI in everyday life!
        </p>
      </div>

      <div className="w-full max-w-5xl">
        {/* Challenge Cards - Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
          {/* Card 1 - Face Recognition */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-lg border-2 border-blue-200 hover:shadow-xl transition"
          >
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <Smartphone className="w-6 h-6 sm:w-8 sm:h-8 text-blue-500" />
              <span className="bg-blue-100 text-blue-600 text-[10px] sm:text-xs font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">AI</span>
            </div>
            <h3 className="font-bold text-sm sm:text-base text-foreground">Face Recognition</h3>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 sm:mt-1">Your phone knows it's you!</p>
            <p className="text-[10px] sm:text-xs text-green-600 mt-1 sm:mt-2">✅ Learned from millions of faces</p>
          </motion.div>

          {/* Card 2 - Video Suggestions */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-lg border-2 border-red-200 hover:shadow-xl transition"
          >
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <Play className="w-6 h-6 sm:w-8 sm:h-8 text-red-500" />
              <span className="bg-red-100 text-red-600 text-[10px] sm:text-xs font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">AI</span>
            </div>
            <h3 className="font-bold text-sm sm:text-base text-foreground">Video Suggestions</h3>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 sm:mt-1">YouTube recommends videos</p>
            <p className="text-[10px] sm:text-xs text-green-600 mt-1 sm:mt-2">✅ Learns from what you watch</p>
          </motion.div>

          {/* Card 3 - Music Recommendations */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-lg border-2 border-green-200 hover:shadow-xl transition"
          >
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <Music className="w-6 h-6 sm:w-8 sm:h-8 text-green-500" />
              <span className="bg-green-100 text-green-600 text-[10px] sm:text-xs font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">AI</span>
            </div>
            <h3 className="font-bold text-sm sm:text-base text-foreground">Music Recommendations</h3>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 sm:mt-1">Spotify knows your taste</p>
            <p className="text-[10px] sm:text-xs text-green-600 mt-1 sm:mt-2">✅ Learns from what you listen to</p>
          </motion.div>

          {/* Card 4 - Smart Navigation */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-lg border-2 border-purple-200 hover:shadow-xl transition"
          >
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <Map className="w-6 h-6 sm:w-8 sm:h-8 text-purple-500" />
              <span className="bg-purple-100 text-purple-600 text-[10px] sm:text-xs font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">AI</span>
            </div>
            <h3 className="font-bold text-sm sm:text-base text-foreground">Smart Navigation</h3>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 sm:mt-1">Google Maps finds routes</p>
            <p className="text-[10px] sm:text-xs text-green-600 mt-1 sm:mt-2">✅ Learns from traffic patterns</p>
          </motion.div>

          {/* Card 5 - Photo Filters */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-lg border-2 border-pink-200 hover:shadow-xl transition"
          >
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <Camera className="w-6 h-6 sm:w-8 sm:h-8 text-pink-500" />
              <span className="bg-pink-100 text-pink-600 text-[10px] sm:text-xs font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">AI</span>
            </div>
            <h3 className="font-bold text-sm sm:text-base text-foreground">Photo Filters</h3>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 sm:mt-1">Instagram tracks your face</p>
            <p className="text-[10px] sm:text-xs text-green-600 mt-1 sm:mt-2">✅ Learned from millions of faces</p>
          </motion.div>

          {/* Card 6 - Auto-Correct */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-lg border-2 border-amber-200 hover:shadow-xl transition"
          >
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-amber-500" />
              <span className="bg-amber-100 text-amber-600 text-[10px] sm:text-xs font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">AI</span>
            </div>
            <h3 className="font-bold text-sm sm:text-base text-foreground">Auto-Correct</h3>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 sm:mt-1">Your phone fixes spelling</p>
            <p className="text-[10px] sm:text-xs text-green-600 mt-1 sm:mt-2">✅ Learns from how you type</p>
          </motion.div>
        </div>

        {/* Review Challenge Card - Responsive */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xl border-2 border-primary/20"
        >
          <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <Brain className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
            <h3 className="text-xl sm:text-2xl font-bold text-foreground">What Did We Learn?</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            {/* Left Column - Review Questions */}
            <div className="space-y-2 sm:space-y-3">
              <div className="bg-blue-50 rounded-xl p-3 sm:p-4 border border-blue-200">
                <div className="flex items-start gap-2 sm:gap-3">
                  <Target className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-xs sm:text-sm text-foreground">Where is AI found?</p>
                    <p className="text-xs sm:text-sm text-muted-foreground">In apps we use every day!</p>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 rounded-xl p-3 sm:p-4 border border-green-200">
                <div className="flex items-start gap-2 sm:gap-3">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-xs sm:text-sm text-foreground">How does AI learn?</p>
                    <p className="text-xs sm:text-sm text-muted-foreground">From lots of examples (data)!</p>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 rounded-xl p-3 sm:p-4 border border-purple-200">
                <div className="flex items-start gap-2 sm:gap-3">
                  <Eye className="w-4 h-4 sm:w-5 sm:h-5 text-purple-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-xs sm:text-sm text-foreground">What makes AI smarter?</p>
                    <p className="text-xs sm:text-sm text-muted-foreground">More data = smarter AI!</p>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 rounded-xl p-3 sm:p-4 border border-amber-200">
                <div className="flex items-start gap-2 sm:gap-3">
                  <Award className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-xs sm:text-sm text-foreground">Key Takeaway</p>
                    <p className="text-xs sm:text-sm text-muted-foreground">AI is everywhere around you!</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Quick Quiz */}
            <div className="bg-secondary/10 rounded-xl p-4 sm:p-5 border-2 border-secondary/20">
              <h4 className="font-bold text-foreground mb-2 sm:mb-3 flex items-center gap-2 text-sm sm:text-base">
                <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                Quick Review Quiz
              </h4>
              <div className="space-y-2">
                <div className="bg-white rounded-lg p-2 sm:p-3 shadow-sm">
                  <p className="text-xs sm:text-sm font-medium">1. Which app uses AI for face filters?</p>
                  <p className="text-xs sm:text-sm text-green-600 font-bold">✅ Instagram / Snapchat</p>
                </div>
                <div className="bg-white rounded-lg p-2 sm:p-3 shadow-sm">
                  <p className="text-xs sm:text-sm font-medium">2. How does AI learn?</p>
                  <p className="text-xs sm:text-sm text-green-600 font-bold">✅ From lots of examples (data)</p>
                </div>
                <div className="bg-white rounded-lg p-2 sm:p-3 shadow-sm">
                  <p className="text-xs sm:text-sm font-medium">3. Which app uses AI for recommendations?</p>
                  <p className="text-xs sm:text-sm text-green-600 font-bold">✅ YouTube / Spotify / Netflix</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-4 sm:mt-6 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-primary/10"
        >
          <p className="text-xs sm:text-sm text-foreground font-medium flex items-center gap-1 sm:gap-2 justify-center text-center">
            <span>🌟</span>
            <span>Great job, Explorers! You now know that AI is everywhere in your daily life!</span>
            <span>🌟</span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}