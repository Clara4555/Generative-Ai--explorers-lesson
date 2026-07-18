import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, Lock, BookOpen, CheckCircle, ChevronRight, 
  Sparkles, Brain, Star, Palette, Trophy,
  Globe, Shield, Users, Wand2
} from 'lucide-react';
import { useState } from 'react';

interface HomeMenuProps {
  onSelectSession: (id: number) => void;
  onSelectLesson?: (moduleId: number, lessonId: number) => void;
}

export function HomeMenu({ onSelectSession, onSelectLesson }: HomeMenuProps) {
  const [hoveredModule, setHoveredModule] = useState<number | null>(null);
  const [hoveredLesson, setHoveredLesson] = useState<string | null>(null);
  const [expandedModule, setExpandedModule] = useState<number | null>(1);
  const [clickedLessons, setClickedLessons] = useState<Set<string>>(new Set());

  const handleLessonClick = (moduleId: number, lessonId: number) => {
    const key = `${moduleId}-${lessonId}`;
    setClickedLessons(prev => new Set(prev).add(key));
    
    const sessionMap: Record<string, number> = {
      '1-1': 1, '1-2': 2, '1-3': 3, '1-4': 4, '1-5': 5,
      '2-1': 6, '2-2': 7, '2-3': 8, '2-4': 9,
      '3-1': 10, '3-2': 11, '3-3': 12, '3-4': 13,
      '4-1': 14, '4-2': 15, '4-3': 16, '4-4': 17,
      '5-1': 18, '5-2': 19, '5-3': 20, '5-4': 21,
    };
    const sessionId = sessionMap[key] || moduleId;
    if (onSelectLesson) {
      onSelectLesson(moduleId, lessonId);
    } else {
      onSelectSession(sessionId);
    }
  };

  // Junior Explorer Curriculum - 5 Modules
  const modules = [
    {
      id: 1,
      title: 'What Is AI? Meet Your Robot Friend',
      emoji: '🤖',
      description: 'Explore what AI is, find it in apps you use, and meet your robot friend!',
      status: 'unlocked' as const,
      icon: Sparkles,
      color: 'primary',
      completedSessions: 1,
      totalSessions: 5,
      sessions: [
        {
          id: 1,
          title: 'What Is AI? Meet Your Robot Friend',
          shortTitle: 'Meet Your Robot Friend',
          emoji: '🤖',
          description: 'Find AI in apps you use every day!',
          funFact: 'Did you know? Your phone uses AI to recognize your face!',
          status: 'completed' as const
        },
        {
          id: 2,
          title: 'AI in Everyday Life',
          shortTitle: 'AI Around Us',
          emoji: '🌍',
          description: 'Discover AI in apps, filters, and recommendations!',
          funFact: 'YouTube and Netflix use AI to recommend videos you might like!',
          status: 'upcoming' as const
        },
        {
          id: 3,
          title: 'How AI Learns From Data',
          shortTitle: 'How AI Learns',
          emoji: '🧠',
          description: 'Train your very own "paper AI"!',
          funFact: 'AI learns just like you - by looking at lots of examples!',
          status: 'locked' as const
        },
        {
          id: 4,
          title: 'AI vs Humans: Who Does What Better?',
          shortTitle: 'AI vs Humans',
          emoji: '👥',
          description: 'Play the "AI or Human?" quiz game!',
          funFact: 'Can you tell if a poem was written by a human or AI?',
          status: 'locked' as const
        },
        {
          id: 5,
          title: 'AI Fact vs Fiction & Responsible Use',
          shortTitle: 'Fact vs Fiction',
          emoji: '🛡️',
          description: 'Separate AI facts from make-believe!',
          funFact: 'Create your own AI safety guide to share with friends!',
          status: 'locked' as const
        },
      ]
    },
    {
      id: 2,
      title: 'How AI Works — Under the Hood',
      emoji: '🔧',
      description: 'Go under the hood and discover how AI really works!',
      status: 'locked' as const,
      icon: Brain,
      color: 'secondary',
      completedSessions: 0,
      totalSessions: 4,
      sessions: [
        { id: 1, title: "What's Inside an AI?", shortTitle: 'Inside an AI', emoji: '🔍', description: 'Peek inside the "black box" of AI!', funFact: 'AI uses math to make decisions - just like a calculator!', status: 'locked' as const },
        { id: 2, title: 'Training Data & Patterns', shortTitle: 'Data & Patterns', emoji: '📊', description: 'Discover how AI finds patterns in data!', funFact: 'The more data AI sees, the smarter it gets!', status: 'locked' as const },
        { id: 3, title: 'Different Types of AI', shortTitle: 'Types of AI', emoji: '🤖', description: 'Learn about different AI "personalities"!', funFact: 'Not all AI is the same - some are great at talking, others at drawing!', status: 'locked' as const },
        { id: 4, title: 'Why AI Makes Mistakes', shortTitle: 'AI Mistakes', emoji: '😅', description: 'Understand why AI sometimes gets things wrong!', funFact: 'Even smart AI can make silly mistakes sometimes!', status: 'locked' as const },
      ]
    },
    {
      id: 3,
      title: 'Prompting & Talking to AI',
      emoji: '💬',
      description: 'Learn how to talk to AI and get amazing results!',
      status: 'locked' as const,
      icon: Wand2,
      color: 'accent',
      completedSessions: 0,
      totalSessions: 4,
      sessions: [
        { id: 1, title: 'How to Talk to AI', shortTitle: 'Talking to AI', emoji: '💬', description: 'Learn the secret language of AI prompts!', funFact: 'A good prompt is like a magic spell for AI!', status: 'locked' as const },
        { id: 2, title: 'Writing Great Prompts', shortTitle: 'Great Prompts', emoji: '✍️', description: 'Craft prompts that get amazing answers!', funFact: 'The more specific your prompt, the better the result!', status: 'locked' as const },
        { id: 3, title: 'Prompt Games & Challenges', shortTitle: 'Prompt Games', emoji: '🎮', description: 'Play fun prompt games with your classmates!', funFact: 'Can you get AI to tell a funny joke?', status: 'locked' as const },
        { id: 4, title: 'Building Your Prompt Library', shortTitle: 'Prompt Library', emoji: '📚', description: 'Create your own collection of awesome prompts!', funFact: 'Your prompt library will make you an AI expert!', status: 'locked' as const },
      ]
    },
    {
      id: 4,
      title: 'AI for Creativity & Learning',
      emoji: '🎨',
      description: 'Use AI to create art, music, stories, and more!',
      status: 'locked' as const,
      icon: Palette,
      color: 'primary',
      completedSessions: 0,
      totalSessions: 4,
      sessions: [
        { id: 1, title: 'AI Art & Drawing', shortTitle: 'AI Art', emoji: '🎨', description: 'Create amazing art with AI!', funFact: 'AI can paint like famous artists!', status: 'locked' as const },
        { id: 2, title: 'AI Music & Sound', shortTitle: 'AI Music', emoji: '🎵', description: 'Make music and sounds with AI!', funFact: 'AI can compose songs in any style!', status: 'locked' as const },
        { id: 3, title: 'AI Stories & Writing', shortTitle: 'AI Stories', emoji: '📖', description: 'Write amazing stories with AI help!', funFact: 'AI can write poetry, stories, and even jokes!', status: 'locked' as const },
        { id: 4, title: 'AI Study Helper', shortTitle: 'Study Helper', emoji: '📚', description: 'Use AI to study smarter, not harder!', funFact: 'AI can help you understand tricky subjects!', status: 'locked' as const },
      ]
    },
    {
      id: 5,
      title: 'Build Your AI Portfolio',
      emoji: '🏆',
      description: 'Show off everything you\'ve learned and created!',
      status: 'locked' as const,
      icon: Trophy,
      color: 'secondary',
      completedSessions: 0,
      totalSessions: 4,
      sessions: [
        { id: 1, title: 'What is a Portfolio?', shortTitle: "What's a Portfolio?", emoji: '📂', description: 'Learn why portfolios are important!', funFact: 'A portfolio shows the world what you can do!', status: 'locked' as const },
        { id: 2, title: 'Choosing Your Best Work', shortTitle: 'Choose Best Work', emoji: '⭐', description: 'Pick your strongest AI projects!', funFact: 'Quality is better than quantity in a portfolio!', status: 'locked' as const },
        { id: 3, title: 'Writing About Your Work', shortTitle: 'Write About It', emoji: '✍️', description: 'Tell the story behind your creations!', funFact: 'Explaining your work makes it even more impressive!', status: 'locked' as const },
        { id: 4, title: 'Portfolio Showcase!', shortTitle: 'Showcase!', emoji: '🎉', description: 'Present your portfolio to the world!', funFact: "You're now a certified AI Explorer!", status: 'locked' as const },
      ]
    },
  ];

  // Calculate total progress
  const totalSessions = modules.reduce((acc, m) => acc + m.totalSessions, 0);
  const totalCompleted = modules.reduce((acc, m) => acc + m.completedSessions, 0);
  const overallProgress = (totalCompleted / totalSessions) * 100;

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 via-white to-blue-50/40 overflow-y-auto overflow-x-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        
        {/* Header - Clean & Minimal with Robot Mascot */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="flex items-center gap-4 mb-3">
            {/* Robot Mascot - Smiling & Waving */}
            <motion.div 
              className="relative flex-shrink-0"
              animate={{ 
                y: [0, -6, 0],
                rotate: [0, 3, -3, 0]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <div className="text-5xl sm:text-6xl select-none">
                🤖
              </div>
              {/* Wave animation */}
              <motion.div 
                className="absolute -top-1 -right-1 text-2xl sm:text-3xl"
                animate={{ 
                  rotate: [0, 30, -10, 30, 0],
                  x: [0, 4, -2, 4, 0]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
              >
                👋
              </motion.div>
            </motion.div>
            
            <div>
              <h1 className="text-2xl font-bold text-foreground tracking-tight flex items-center gap-2">
                AI Explorers
                <span className="text-sm font-normal text-muted-foreground">✨</span>
              </h1>
              <p className="text-sm text-muted-foreground">Junior Explorers </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full">Module 1 of 5</span>
            <span className="bg-muted text-muted-foreground text-xs font-semibold px-3 py-1 rounded-full">{totalSessions} Lessons</span>
          </div>
        </motion.div>

        {/* Progress - Clean */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="bg-white rounded-xl p-4 mb-8 shadow-sm border border-slate-100"
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm font-medium text-foreground">Progress</span>
            <span className="text-sm font-semibold text-primary">{totalCompleted}/{totalSessions}</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${overallProgress}%` }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-full bg-gradient-to-r from-primary to-purple-500 rounded-full"
            />
          </div>
          <p className="text-right text-xs text-muted-foreground mt-1">{Math.round(overallProgress)}% complete</p>
        </motion.div>

        {/* Modules */}
        <div className="space-y-4">
          {modules.map((module, index) => {
            const isExpanded = expandedModule === module.id;
            const isLocked = module.status === 'locked';
            const isCompleted = module.completedSessions === module.totalSessions;
            const moduleProgress = (module.completedSessions / module.totalSessions) * 100;

            return (
              <motion.div
                key={module.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06, duration: 0.4 }}
                className="w-full"
              >
                {!isLocked ? (
                  // Unlocked Module
                  <div 
                    className="bg-white rounded-xl border border-slate-200/60 shadow-sm overflow-hidden transition-all hover:shadow-md"
                    onMouseEnter={() => setHoveredModule(module.id)}
                    onMouseLeave={() => setHoveredModule(null)}
                  >
                    {/* Module Header */}
                    <div 
                      onClick={() => setExpandedModule(isExpanded ? null : module.id)}
                      className="p-4 sm:p-5 cursor-pointer"
                    >
                      <div className="flex items-center gap-4">
                        <div className="text-3xl flex-shrink-0">{module.emoji}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-xs font-semibold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full">
                              Module {module.id}
                            </span>
                            <span className="text-xs text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                              Unlocked
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {module.completedSessions}/{module.totalSessions}
                            </span>
                          </div>
                          <h2 className="text-lg font-bold text-foreground mt-1">
                            {module.title}
                          </h2>
                          <p className="text-sm text-muted-foreground">{module.description}</p>
                          <div className="mt-2 w-32 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-primary to-purple-500 rounded-full"
                              style={{ width: `${moduleProgress}%` }}
                            />
                          </div>
                        </div>
                        <ChevronRight className={`w-5 h-5 text-muted-foreground transition-transform flex-shrink-0 ${isExpanded ? 'rotate-90' : ''}`} />
                      </div>
                    </div>

                    {/* Sessions */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          <div className="px-4 pb-4 sm:px-5 sm:pb-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 border-t border-slate-100 pt-4">
                            {module.sessions.map((session, sessionIndex) => {
                              const isSessionLocked = session.status === 'locked';
                              const isSessionCompleted = session.status === 'completed';
                              const isSessionUpcoming = session.status === 'upcoming';
                              
                              return (
                                <div
                                  key={session.id}
                                  onClick={() => !isSessionLocked && handleLessonClick(module.id, session.id)}
                                  onMouseEnter={() => setHoveredLesson(`${module.id}-${session.id}`)}
                                  onMouseLeave={() => setHoveredLesson(null)}
                                  className={`
                                    p-3.5 rounded-lg border transition-all cursor-pointer
                                    ${isSessionLocked ? 'border-slate-100 bg-slate-50/50 cursor-not-allowed opacity-60' : ''}
                                    ${isSessionCompleted ? 'border-emerald-200 bg-emerald-50/40 hover:border-emerald-300 hover:bg-emerald-50/60' : ''}
                                    ${isSessionUpcoming ? 'border-amber-200 bg-amber-50/40 hover:border-amber-300 hover:bg-amber-50/60' : ''}
                                  `}
                                >
                                  <div className="flex items-start gap-3">
                                    <span className="text-xl flex-shrink-0">{session.emoji}</span>
                                    <div className="flex-1 min-w-0">
                                      <div className="flex items-center gap-2">
                                        <span className="text-xs font-medium text-muted-foreground">
                                          Lesson {session.id}
                                        </span>
                                        {isSessionCompleted && (
                                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                                        )}
                                        {isSessionUpcoming && (
                                          <span className="text-amber-500 text-xs">⏳</span>
                                        )}
                                        {isSessionLocked && (
                                          <Lock className="w-3 h-3 text-muted-foreground" />
                                        )}
                                      </div>
                                      <h4 className={`font-semibold text-sm ${isSessionLocked ? 'text-muted-foreground' : 'text-foreground'}`}>
                                        {session.shortTitle}
                                      </h4>
                                      <p className={`text-xs ${isSessionLocked ? 'text-muted-foreground' : 'text-muted-foreground'}`}>
                                        {session.description}
                                      </p>
                                      {!isSessionLocked && (
                                        <p className={`text-xs mt-0.5 font-medium ${isSessionCompleted ? 'text-emerald-600' : 'text-amber-600'}`}>
                                          💡 {session.funFact}
                                        </p>
                                      )}
                                    </div>
                                    {!isSessionLocked && (
                                      <div className={`p-1.5 rounded-full flex-shrink-0 ${isSessionCompleted ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
                                        <Play className="w-3.5 h-3.5 fill-current" />
                                      </div>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  // Locked Module
                  <div className="bg-white/50 rounded-xl border border-slate-200/60 p-4 sm:p-5">
                    <div className="flex items-center gap-4">
                      <div className="text-3xl flex-shrink-0 opacity-50">{module.emoji}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-semibold text-muted-foreground bg-muted px-2.5 py-0.5 rounded-full">
                            Module {module.id}
                          </span>
                          <span className="text-xs text-muted-foreground bg-muted px-2.5 py-0.5 rounded-full flex items-center gap-1">
                            <Lock className="w-3 h-3" /> Locked
                          </span>
                        </div>
                        <h2 className="text-lg font-bold text-muted-foreground mt-1">
                          {module.title}
                        </h2>
                        <p className="text-sm text-muted-foreground/60">{module.description}</p>
                        <p className="text-xs text-muted-foreground/40 mt-1.5">
                          Complete Module {module.id - 1} to unlock • {module.totalSessions} lessons
                        </p>
                      </div>
                      <div className="bg-muted/50 text-muted-foreground px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5">
                        <Lock className="w-3.5 h-3.5" /> Coming Soon
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.4 }}
          className="text-center mt-10"
        >
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground/60">
            <span>🤖</span>
            <span>Complete all lessons to become an AI Explorer!</span>
            <span>🚀</span>
          </div>
          <p className="text-xs text-muted-foreground/40 mt-1">
            Remember: AI is your friend, not your replacement!
          </p>
        </motion.div>
      </div>
    </div>
  );
}