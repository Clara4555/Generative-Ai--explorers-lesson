import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Smartphone, Sparkles, Brain } from 'lucide-react';

const prompts = [
  {
    icon: <Smartphone className="w-6 h-6 text-blue-500" />,
    question: "What app do you use that has AI? How does it help you?",
    hint: "Think about YouTube, Spotify, Instagram, Google Maps, or your phone!"
  },
  {
    icon: <Sparkles className="w-6 h-6 text-amber-500" />,
    question: "What surprised you most about AI in everyday life?",
    hint: "Was there anything you didn't realize used AI?"
  },
  {
    icon: <Brain className="w-6 h-6 text-purple-500" />,
    question: "If you could create your own AI app, what would it do and who would it help?",
    hint: "Think about a problem at school or home that AI could solve!"
  }
];

export default function Stage11ReflectionS2() {
  const [answers, setAnswers] = useState(['', '', '']);

  return (
    <div className="flex-1 flex flex-col items-center justify-start max-w-4xl mx-auto w-full py-4 sm:py-8 h-full overflow-y-auto px-4">
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-6 sm:mb-8"
      >
        <div className="bg-primary/10 p-3 sm:p-4 rounded-full inline-block mb-3">
          <BookOpen className="w-8 h-8 sm:w-12 sm:h-12 text-primary" />
        </div>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-foreground">
          Reflection Time 🤔
        </h2>
        <p className="text-sm sm:text-base md:text-xl text-muted-foreground mt-1 sm:mt-2">
          Think about everything you learned about AI in everyday life!
        </p>
      </motion.div>

      <div className="w-full space-y-4 sm:space-y-6 pb-8">
        {prompts.map((prompt, i) => (
          <motion.div 
            key={i}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.15 }}
            className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-sm border border-slate-200 hover:shadow-md transition"
          >
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="bg-slate-50 p-2 rounded-xl shrink-0 mt-0.5">
                {prompt.icon}
              </div>
              <div className="flex-1 min-w-0">
                <label className="block text-base sm:text-xl font-bold text-foreground mb-1 sm:mb-2">
                  {prompt.question}
                </label>
                <p className="text-xs sm:text-sm text-muted-foreground/70 mb-2 sm:mb-3">
                  💡 {prompt.hint}
                </p>
                <textarea 
                  value={answers[i]}
                  onChange={e => {
                    const newAns = [...answers];
                    newAns[i] = e.target.value;
                    setAnswers(newAns);
                  }}
                  className="w-full bg-slate-50 border-2 border-slate-200 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 rounded-xl p-3 sm:p-4 text-sm sm:text-base text-foreground resize-none h-20 sm:h-24 placeholder:text-muted-foreground/40 font-sans transition"
                  placeholder="Write your thoughts here..."
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-2 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-primary/10 w-full"
      >
        <p className="text-xs sm:text-sm text-muted-foreground text-center font-medium">
          💬 Share your answers with the class when you're done!
        </p>
      </motion.div>
    </div>
  );
}