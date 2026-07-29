import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import { LESSONS } from '../lib/lesson-data';
import { useLesson } from '../context/LessonContext';
const defaultPrompts = [
  "What surprised you today?",
  "What did you enjoy most?",
  "What's one new thing you learned?"
];

export default function Stage11Reflection() {
  const { currentLesson } = useLesson();
  const lesson = LESSONS[(currentLesson > 0 ? currentLesson : 1) - 1];
  
  const prompts = lesson.reflection?.questions || defaultPrompts;
  const [answers, setAnswers] = useState<string[]>(prompts.map(() => ''));

  return (
    <div className="flex-1 flex flex-col items-center justify-start max-w-4xl mx-auto w-full py-8 h-full overflow-y-auto">
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-8"
      >
        <BookOpen className="w-12 h-12 text-primary mx-auto mb-4" />
        <h2 className="text-3xl sm:text-5xl font-bold text-foreground">Reflection Time</h2>
        <p className="text-xl text-muted-foreground mt-2">Let's think about what we explored today.</p>
      </motion.div>

      <div className="w-full space-y-6">
        {prompts.map((prompt, i) => (
          <motion.div 
            key={i}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.2 }}
            className="bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxkZWZzPjxwYXR0ZXJuIGlkPSJsaW5lcyIgeD0iMCIgeT0iMCIgd2lkdGg9IjEwMCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PGxpbmUgeDE9IjAiIHkxPSIzOSIgeDI9IjEwMCIgeTI9IjM5IiBzdHJva2U9IiNlMmU4ZjAiIHN0cm9rZS13aWR0aD0iMSIgLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjbGluZXMpIiAvPjwvc3ZnPg==')] bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-border relative overflow-hidden"
          >
            <div className="absolute left-6 sm:left-10 top-0 bottom-0 w-px bg-red-300/50" />
            <div className="absolute left-7 sm:left-11 top-0 bottom-0 w-px bg-red-300/50" />
            
            <div className="pl-10 sm:pl-16 relative z-10">
              <label className="block text-xl sm:text-2xl font-bold text-primary mb-4 font-display">
                {prompt}
              </label>
              <textarea 
                value={answers[i] || ''}
                onChange={e => {
                  const newAns = [...answers];
                  newAns[i] = e.target.value;
                  setAnswers(newAns);
                }}
                className="w-full bg-transparent border-none focus:ring-0 text-xl font-medium text-foreground resize-none leading-[40px] h-[120px] placeholder:text-muted-foreground/40 font-sans"
                placeholder="Type your thoughts here..."
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}