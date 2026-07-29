import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Map, Calculator, Mic, Clock, Tv, Lightbulb, CheckCircle2, 
  Bot, Sparkles, Palette, MessageCircle, Video, Image, 
  BookOpen, Smartphone, Music, Mail, PlayCircle, ShoppingBag,
  Camera, Gamepad2, Globe
} from 'lucide-react';
import { cn } from '../lib/utils';
import { LESSONS } from '../lib/lesson-data';
import { useLesson } from '../context/LessonContext';

// Default Narrow AI items (The Specialists)
const defaultNarrowAI = [
  { id: 1, name: "🗺️ Google Maps", icon: <Map className="w-10 h-10 sm:w-12 sm:h-12" />, isAI: true, type: "narrow", reason: "🤖 NARROW AI — Finds routes only!" },
  { id: 2, name: "📱 Face ID", icon: <Smartphone className="w-10 h-10 sm:w-12 sm:h-12" />, isAI: true, type: "narrow", reason: "🤖 NARROW AI — Recognizes faces only!" },
  { id: 3, name: "🎵 Spotify", icon: <Music className="w-10 h-10 sm:w-12 sm:h-12" />, isAI: true, type: "narrow", reason: "🤖 NARROW AI — Recommends songs only!" },
  { id: 4, name: "📧 Spam Filter", icon: <Mail className="w-10 h-10 sm:w-12 sm:h-12" />, isAI: true, type: "narrow", reason: "🤖 NARROW AI — Sorts emails only!" },
  { id: 5, name: "📺 YouTube", icon: <PlayCircle className="w-10 h-10 sm:w-12 sm:h-12" />, isAI: true, type: "narrow", reason: "🤖 NARROW AI — Suggests videos only!" },
  { id: 6, name: "🛒 Amazon", icon: <ShoppingBag className="w-10 h-10 sm:w-12 sm:h-12" />, isAI: true, type: "narrow", reason: "🤖 NARROW AI — Recommends products only!" },
  { id: 7, name: "🗣️ Siri", icon: <Mic className="w-10 h-10 sm:w-12 sm:h-12" />, isAI: true, type: "narrow", reason: "🤖 NARROW AI — Gives weather & info only!" },
  { id: 8, name: "🧮 Calculator", icon: <Calculator className="w-10 h-10 sm:w-12 sm:h-12" />, isAI: false, type: "narrow", reason: "🤖 NARROW AI — Does math only!" },
];

// Default Generative AI items (The Creators)
const defaultGenerativeAI = [
  { id: 9, name: "✍️ ChatGPT", icon: <MessageCircle className="w-10 h-10 sm:w-12 sm:h-12" />, isAI: true, type: "generative", reason: "🎨 GENERATIVE AI — Creates stories!" },
  { id: 10, name: "🎨 DALL-E", icon: <Palette className="w-10 h-10 sm:w-12 sm:h-12" />, isAI: true, type: "generative", reason: "🎨 GENERATIVE AI — Creates art!" },
  { id: 11, name: "🎵 AI Music", icon: <Music className="w-10 h-10 sm:w-12 sm:h-12" />, isAI: true, type: "generative", reason: "🎨 GENERATIVE AI — Creates songs!" },
  { id: 12, name: "🎬 AI Video", icon: <Video className="w-10 h-10 sm:w-12 sm:h-12" />, isAI: true, type: "generative", reason: "🎨 GENERATIVE AI — Creates animations!" },
  { id: 13, name: "🎨 Midjourney", icon: <Image className="w-10 h-10 sm:w-12 sm:h-12" />, isAI: true, type: "generative", reason: "🎨 GENERATIVE AI — Creates images!" },
  { id: 14, name: "📝 AI Story", icon: <BookOpen className="w-10 h-10 sm:w-12 sm:h-12" />, isAI: true, type: "generative", reason: "🎨 GENERATIVE AI — Creates stories!" },
  { id: 15, name: "✨ AI Art", icon: <Sparkles className="w-10 h-10 sm:w-12 sm:h-12" />, isAI: true, type: "generative", reason: "🎨 GENERATIVE AI — Creates art!" },
  { id: 16, name: "🤖 Chatbot", icon: <Bot className="w-10 h-10 sm:w-12 sm:h-12" />, isAI: true, type: "generative", reason: "🎨 GENERATIVE AI — Creates conversations!" },
];

export default function Stage8SpotAI() {
  const { currentLesson } = useLesson();
  const lesson = LESSONS[(currentLesson > 0 ? currentLesson : 1) - 1];
  
  // Use lesson-specific spot AI items or defaults
  let narrowAI = defaultNarrowAI;
  let generativeAI = defaultGenerativeAI;
  
  if (lesson.spotAIItems && lesson.spotAIItems.length > 0) {
    // Split items based on ID or type
    const allItems = lesson.spotAIItems;
    // Assume first half are Narrow AI, second half are Generative AI
    const midPoint = Math.ceil(allItems.length / 2);
    narrowAI = allItems.slice(0, midPoint).map(item => ({
      ...item,
      type: 'narrow',
      reason: item.reason || '🤖 NARROW AI — Specialized task!'
    }));
    generativeAI = allItems.slice(midPoint).map(item => ({
      ...item,
      type: 'generative',
      reason: item.reason || '🎨 GENERATIVE AI — Creates new things!'
    }));
  }
  
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [sectionRevealed, setSectionRevealed] = useState<{ narrow: boolean; generative: boolean }>({
    narrow: false,
    generative: false
  });

  const toggleReveal = (id: number) => {
    setRevealed(prev => ({ ...prev, [id]: true }));
  };

  const toggleSection = (section: 'narrow' | 'generative') => {
    setSectionRevealed(prev => ({ ...prev, [section]: !prev[section] }));
  };

  // Check if all items in a section are revealed
  const isSectionComplete = (items: typeof narrowAI) => {
    return items.every(item => revealed[item.id] || sectionRevealed.narrow || sectionRevealed.generative);
  };

  const isNarrowComplete = narrowAI.every(item => revealed[item.id] || sectionRevealed.narrow);
  const isGenerativeComplete = generativeAI.every(item => revealed[item.id] || sectionRevealed.generative);
  const allRevealed = isNarrowComplete && isGenerativeComplete;

  return (
    <div className="flex-1 flex flex-col items-center justify-start max-w-6xl mx-auto w-full py-4 sm:py-6 h-full overflow-y-auto px-4">
      {/* Header */}
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-4xl font-bold text-foreground mb-2">🔍 Spot the AI!</h2>
        <p className="text-base sm:text-xl text-muted-foreground">Tap each card to learn if it's Narrow AI or Generative AI!</p>
      </div>

      <div className="w-full space-y-6 sm:space-y-8">
        
        {/* ============================================================
            SECTION 1: NARROW AI (The Specialists)
            ============================================================ */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-green-50/70 rounded-2xl sm:rounded-3xl p-4 sm:p-6 border-2 border-green-200"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-green-500 p-2 sm:p-3 rounded-full flex-shrink-0">
                <Bot className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-green-700">🤖 Narrow AI</h3>
                <p className="text-xs sm:text-sm text-green-600">The Specialists — Do ONE job really well!</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm font-medium text-green-600">
                {narrowAI.filter(item => revealed[item.id] || sectionRevealed.narrow).length}/{narrowAI.length}
              </span>
              <button
                onClick={() => toggleSection('narrow')}
                className={cn(
                  "px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium transition-colors",
                  sectionRevealed.narrow 
                    ? "bg-red-500 text-white hover:bg-red-600" 
                    : "bg-green-500 text-white hover:bg-green-600"
                )}
              >
                {sectionRevealed.narrow ? "Hide All" : "Reveal All"}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {narrowAI.map((item) => {
              const isFlipped = revealed[item.id] || sectionRevealed.narrow;
              return (
                <div 
                  key={item.id} 
                  className="relative w-full aspect-square cursor-pointer preserve-3d"
                  onClick={() => toggleReveal(item.id)}
                >
                  <motion.div
                    initial={false}
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.5, type: "spring", stiffness: 200, damping: 20 }}
                    className="w-full h-full preserve-3d"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {/* Front */}
                    <div 
                      className={cn(
                        "absolute inset-0 backface-hidden bg-white rounded-xl sm:rounded-2xl shadow-sm border-2 border-green-200 flex flex-col items-center justify-center p-3 sm:p-4 hover:border-green-400 hover:shadow-md transition-all",
                        isFlipped ? "pointer-events-none" : ""
                      )}
                    >
                      <div className="text-green-600 mb-2 bg-green-100 p-2 sm:p-3 rounded-full">
                        {item.icon}
                      </div>
                      <h3 className="font-bold text-xs sm:text-sm text-foreground text-center leading-tight">
                        {item.name}
                      </h3>
                    </div>

                    {/* Back */}
                    <div 
                      className={cn(
                        "absolute inset-0 backface-hidden rounded-xl sm:rounded-2xl shadow-md border-2 flex flex-col items-center justify-center p-3 sm:p-4 text-center rotate-y-180",
                        "bg-green-50 border-green-300"
                      )}
                      style={{ transform: 'rotateY(180deg)' }}
                    >
                      <div className="flex flex-col items-center gap-1">
                        <span className="font-black text-xs sm:text-sm text-green-700">🤖 NARROW AI</span>
                        <p className="text-[10px] sm:text-xs font-medium text-green-800 leading-tight">
                          {item.reason || "Specialized in ONE task!"}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
          
          {isNarrowComplete && (
            <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mt-4 flex items-center justify-center gap-2 bg-green-100 text-green-700 px-3 sm:px-4 py-2 rounded-full font-bold text-xs sm:text-sm"
            >
              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" /> Great! You found all the Narrow AI!
            </motion.div>
          )}
        </motion.div>

        {/* ============================================================
            SECTION 2: GENERATIVE AI (The Creators)
            ============================================================ */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-purple-50/70 rounded-2xl sm:rounded-3xl p-4 sm:p-6 border-2 border-purple-200"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-purple-500 p-2 sm:p-3 rounded-full flex-shrink-0">
                <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-purple-700">🎨 Generative AI</h3>
                <p className="text-xs sm:text-sm text-purple-600">The Creators — Make NEW things!</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm font-medium text-purple-600">
                {generativeAI.filter(item => revealed[item.id] || sectionRevealed.generative).length}/{generativeAI.length}
              </span>
              <button
                onClick={() => toggleSection('generative')}
                className={cn(
                  "px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium transition-colors",
                  sectionRevealed.generative 
                    ? "bg-red-500 text-white hover:bg-red-600" 
                    : "bg-purple-500 text-white hover:bg-purple-600"
                )}
              >
                {sectionRevealed.generative ? "Hide All" : "Reveal All"}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {generativeAI.map((item) => {
              const isFlipped = revealed[item.id] || sectionRevealed.generative;
              return (
                <div 
                  key={item.id} 
                  className="relative w-full aspect-square cursor-pointer preserve-3d"
                  onClick={() => toggleReveal(item.id)}
                >
                  <motion.div
                    initial={false}
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.5, type: "spring", stiffness: 200, damping: 20 }}
                    className="w-full h-full preserve-3d"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {/* Front */}
                    <div 
                      className={cn(
                        "absolute inset-0 backface-hidden bg-white rounded-xl sm:rounded-2xl shadow-sm border-2 border-purple-200 flex flex-col items-center justify-center p-3 sm:p-4 hover:border-purple-400 hover:shadow-md transition-all",
                        isFlipped ? "pointer-events-none" : ""
                      )}
                    >
                      <div className="text-purple-600 mb-2 bg-purple-100 p-2 sm:p-3 rounded-full">
                        {item.icon}
                      </div>
                      <h3 className="font-bold text-xs sm:text-sm text-foreground text-center leading-tight">
                        {item.name}
                      </h3>
                    </div>

                    {/* Back */}
                    <div 
                      className={cn(
                        "absolute inset-0 backface-hidden rounded-xl sm:rounded-2xl shadow-md border-2 flex flex-col items-center justify-center p-3 sm:p-4 text-center rotate-y-180",
                        "bg-purple-50 border-purple-300"
                      )}
                      style={{ transform: 'rotateY(180deg)' }}
                    >
                      <div className="flex flex-col items-center gap-1">
                        <span className="font-black text-xs sm:text-sm text-purple-700">🎨 GENERATIVE AI</span>
                        <p className="text-[10px] sm:text-xs font-medium text-purple-800 leading-tight">
                          {item.reason || "Creates brand new things!"}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
          
          {isGenerativeComplete && (
            <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mt-4 flex items-center justify-center gap-2 bg-purple-100 text-purple-700 px-3 sm:px-4 py-2 rounded-full font-bold text-xs sm:text-sm"
            >
              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" /> Amazing! You found all the Generative AI!
            </motion.div>
          )}
        </motion.div>

        {/* ============================================================
            COMPLETION BANNER
            ============================================================ */}
        {allRevealed && (
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-gradient-to-r from-green-500 to-purple-500 text-white p-4 sm:p-6 rounded-2xl sm:rounded-3xl text-center shadow-xl"
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <span className="text-4xl sm:text-5xl">🏆</span>
              <div>
                <h3 className="text-lg sm:text-2xl font-bold">You're an AI Spotting Master!</h3>
                <p className="text-sm sm:text-lg opacity-90">You can now tell the difference between Narrow AI and Generative AI!</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* ============================================================
            SUMMARY / REMINDER
            ============================================================ */}
        {allRevealed && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border-2 border-primary/20 shadow-sm"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center">
              <div className="bg-green-50 p-4 rounded-xl border border-green-200">
                <div className="text-2xl sm:text-3xl mb-2">🤖</div>
                <h4 className="font-bold text-green-700 text-sm sm:text-base">Narrow AI</h4>
                <p className="text-xs sm:text-sm text-green-600">Does ONE job really well<br/>Like a specialist!</p>
                <div className="mt-2 text-[10px] sm:text-xs text-green-500 font-medium">
                  Google Maps • Face ID • Spotify
                </div>
              </div>
              <div className="bg-purple-50 p-4 rounded-xl border border-purple-200">
                <div className="text-2xl sm:text-3xl mb-2">🎨</div>
                <h4 className="font-bold text-purple-700 text-sm sm:text-base">Generative AI</h4>
                <p className="text-xs sm:text-sm text-purple-600">Creates NEW things<br/>Like an artist!</p>
                <div className="mt-2 text-[10px] sm:text-xs text-purple-500 font-medium">
                  ChatGPT • DALL-E • AI Music
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}