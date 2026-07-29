import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Smartphone,
  Image as ImageIcon,
  Sparkles,
  PlayCircle,
  RefreshCw
} from "lucide-react";
import { LESSONS } from '../lib/lesson-data';
import { useLesson } from '../context/LessonContext';

const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(' ');

// Default examples
const defaultExamples = [
  {
    id: 1,
    title: "Voice Assistants",
    desc: "Siri or Alexa understand your voice and find answers.",
    bonus: "Have you asked a voice assistant to tell you a joke recently?",
    icon: <Smartphone className="w-12 h-12 text-blue-500" />,
    color: "bg-blue-50 border-blue-200",
    backColor: "bg-blue-500 border-blue-600"
  },
  {
    id: 2,
    title: "Photo Filters",
    desc: "Apps that give you dog ears or smooth backgrounds use AI to find your face.",
    bonus: "Bonus Fact: AI looks for eyes, nose, and mouth to know where to stick the dog ears!",
    icon: <ImageIcon className="w-12 h-12 text-pink-500" />,
    color: "bg-pink-50 border-pink-200",
    backColor: "bg-pink-500 border-pink-600"
  },
  {
    id: 3,
    title: "Video Recommendations",
    desc: "YouTube suggesting a video you might like based on what you watched before.",
    bonus: "The AI looks at millions of clicks to guess your favorite videos!",
    icon: <PlayCircle className="w-12 h-12 text-red-500" />,
    color: "bg-red-50 border-red-200",
    backColor: "bg-red-500 border-red-600"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { type: "spring" } }
};

export default function Stage5EverydayLife() {
  const { currentLesson } = useLesson();
  const lesson = LESSONS[(currentLesson > 0 ? currentLesson : 1) - 1];
  
  const examples = lesson.everydayLifeExamples || defaultExamples;
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});

  const toggleFlip = (id: number) => {
    setFlipped(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center max-w-6xl mx-auto w-full h-full py-8">
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center justify-center p-3 bg-secondary/20 rounded-full mb-4">
          <Sparkles className="w-8 h-8 text-secondary" />
        </div>
        <h2 className="text-3xl sm:text-5xl font-bold text-foreground">
          AI is already all around us!
        </h2>
        <p className="text-xl text-muted-foreground mt-4">
          Tap the cards to reveal fun facts about AI you use every day.
        </p>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 w-full px-4 perspective-1000"
      >
        {examples.map((ex) => {
          const isFlipped = flipped[ex.id];
          return (
            <motion.div 
              key={ex.id}
              variants={itemVariants}
              className="relative w-full aspect-square md:aspect-[4/5] cursor-pointer preserve-3d"
              onClick={() => toggleFlip(ex.id)}
            >
              <motion.div
                initial={false}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 200, damping: 20 }}
                className="w-full h-full preserve-3d"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Front */}
                <div 
                  className={cn(
                    "absolute inset-0 backface-hidden rounded-3xl border-2 shadow-sm flex flex-col items-center justify-center text-center p-8 hover:shadow-md transition-all",
                    ex.color,
                    isFlipped ? "pointer-events-none" : ""
                  )}
                >
                  <div className="bg-white p-4 rounded-full shadow-sm mb-6 relative group-hover:scale-110 transition-transform">
                    {ex.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">{ex.title}</h3>
                  <p className="text-lg text-muted-foreground font-medium">{ex.desc}</p>
                  <div className="absolute bottom-4 right-4 bg-black/5 p-2 rounded-full">
                    <RefreshCw className="w-5 h-5 text-muted-foreground" />
                  </div>
                </div>

                {/* Back */}
                <div 
                  className={cn(
                    "absolute inset-0 backface-hidden rounded-3xl shadow-md border-2 flex flex-col items-center justify-center p-8 text-center rotate-y-180 text-white",
                    ex.backColor
                  )}
                  style={{ transform: 'rotateY(180deg)' }}
                >
                  <div className="bg-white/20 p-4 rounded-full mb-6">
                    <Sparkles className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">Did you know?</h3>
                  <p className="text-lg font-medium leading-relaxed">
                    {ex.bonus}
                  </p>
                  <div className="absolute bottom-4 right-4 bg-white/20 p-2 rounded-full">
                    <RefreshCw className="w-5 h-5 text-white" />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}