import { motion } from 'framer-motion';
import { session2Data } from '../lib/lesson-data';

export default function Stage2MeetGuideS2() {
  return (
    <div className="flex-1 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 max-w-5xl mx-auto w-full h-full p-4">
      {/* Robot Mascot with Animation */}
      <motion.div 
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="w-48 sm:w-80 h-48 sm:h-80 shrink-0 relative"
      >
        {/* Floating animation */}
        <motion.div
          animate={{ 
            y: [0, -12, 0],
            rotate: [0, 3, -3, 0]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-full h-full"
        >
          <img 
            src="/images/mascot.png" 
            alt="Byte the Robot" 
            className="w-full h-full object-contain filter drop-shadow-2xl" 
          />
        </motion.div>

        {/* Floating sparkles around robot */}
        <motion.div
          className="absolute -top-4 -right-4 text-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.6, 1, 0.6]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
        >
          ✨
        </motion.div>
        <motion.div
          className="absolute -bottom-2 -left-2 text-2xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        >
          ⭐
        </motion.div>
        <motion.div
          className="absolute top-1/2 -right-6 text-xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.4, 0.8, 0.4]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.3
          }}
        >
          💫
        </motion.div>
      </motion.div>

      <div className="flex flex-col gap-6 max-w-2xl">
        {/* Speech Bubble 1 */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
          className="bg-white rounded-3xl rounded-tl-none p-6 sm:p-8 shadow-xl border-2 border-secondary/10 relative"
        >
          <div className="absolute -left-4 top-0 w-8 h-8 bg-white rotate-45 transform origin-top-left border-l-2 border-t-2 border-secondary/10 hidden md:block" />
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary-foreground mb-4 leading-tight">
            I'm back, Explorers! 🤖
          </h2>
          <p className="text-xl sm:text-2xl text-foreground font-medium leading-relaxed">
            Last time we met, you learned what AI is. Now it's time to see 
            <span className="text-primary font-bold"> how AI actually learns!</span>
          </p>
        </motion.div>

        {/* Speech Bubble 2 */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.8, type: "spring" }}
          className="bg-primary/10 rounded-3xl rounded-bl-none p-6 sm:p-8 shadow-lg border-2 border-primary/20 relative"
        >
          <div className="absolute -left-4 bottom-8 w-8 h-8 bg-blue-50 rotate-45 transform origin-bottom-left border-b-2 border-l-2 border-primary/20 hidden md:block" />
          <p className="text-lg sm:text-xl text-primary font-medium leading-relaxed">
            Today, we're going to discover <span className="font-bold">AI in everyday life</span> — 
            from your favourite apps to the filters you use! 
            <span className="block mt-2 text-sm text-primary/70">📱 YouTube • Spotify • Instagram • Google Maps</span>
          </p>
        </motion.div>

        {/* Small hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex items-center gap-2 text-sm text-muted-foreground/60 px-2"
        >
          <span className="text-lg">💡</span>
          <span>Hint: AI is everywhere around you!</span>
        </motion.div>
      </div>
    </div>
  );
}