// ============================================================
// INTERFACES
// ============================================================

export interface IcebreakerCard {
  front: string;
  answer: string;
  isCorrect: boolean;
  explanation: string;
  emoji: string;
}

export interface LearnCard {
  title: string;
  body: string;
  funFact: string;
  quiz: { question: string; answer: boolean; explanation: string };
}

export interface EverydayLifeExample {
  id: number;
  title: string;
  desc: string;
  bonus: string;
  icon: string; // icon name as string
  color: string;
  backColor: string;
}

export interface QuizQuestion {
  text: string;
  isAI: boolean;
  explanation?: string;
}

export interface SpotAIItem {
  id: number;
  name: string;
  icon: string; // icon name as string
  isAI: boolean;
  reason: string;
}

export interface LessonConfig {
  id: number;
  mission: 1 | 2;
  missionTitle: string;
  title: string;
  subtitle: string;
  emoji: string;
  xpReward: number;
  coinReward: number;
  byteWelcomeMessage: string;
  mascotName: string;
  objectives: string[];

  // Stage 3: Hook
  hookTitle?: string;
  hookDescription?: string;
  hookChoices?: string[];

  // Stage 4: Teach Concept
  learn: {
    title: string;
    subtitle: string;
    cards: LearnCard[];
  };

  // Stage 5: Everyday Life Examples
  everydayLifeExamples: EverydayLifeExample[];

  // Stage 6: Video
  videoUrl: string;
  videoTitle: string;
  discussionQuestions: string[];

  // Stage 7: Quiz
  quizQuestions: QuizQuestion[];

  // Stage 8: Spot AI
  spotAIItems: SpotAIItem[];

  // Stage 9: Teacher Demo
  demo: {
    title: string;
    byteIntro: string;
    teacherPrompt: string;
    aiResponse: string;
    byteHint: string;
  };
  demoQuestions: { id: number; text: string }[];

  // Stage 10: Creative/Activity
  activity: {
    title: string;
    instruction: string;
    type: 'draw' | 'write';
    writePrompts?: string[];
    drawPrompt?: string;
  };

  // Stage 11: Reflection
  reflection: {
    questions: [string, string, string];
    completeMessage: string;
  };

  // Stage 12: Homework/Mission
  homework: {
    title: string;
    description: string;
    tasks: [string, string, string, string, string];
    parentChallenge: string;
  };

  // Stage 13: Badge
  badgeEarned?: {
    name: string;
    emoji: string;
    description: string;
    color: string;
  };
}

// ============================================================
// LESSONS DATA - Junior Explorer Curriculum
// ============================================================

export const LESSONS: LessonConfig[] = [
  // ============================================================
  // LESSON 1 - What Is AI? (Session 1)
  // ============================================================
  {
    id: 1,
    mission: 1,
    missionTitle: 'AI Explorer',
    title: 'What Is AI?',
    subtitle: 'Meet Your Robot Friend',
    emoji: '🤖',
    xpReward: 100,
    coinReward: 20,
    byteWelcomeMessage:
      "Welcome, Explorer! Today we discover what Artificial Intelligence ACTUALLY is — you might be surprised by how much AI is already in your life!",
    mascotName: "Byte",
    objectives: [
      'Name 3 real-world AI systems used every day',
      'Correctly tell AI apart from non-AI',
      'Say one thing AI cannot do that humans can do'
    ],
    hookTitle: "Have you ever asked a phone a question... and it answered you?",
    hookDescription: "Was that magic... or something else?",
    hookChoices: ["It's magic!", "It's a robot brain", "It's something else..."],

    learn: {
      title: 'The AI Essentials',
      subtitle: '4 things every AI Explorer must know',
      cards: [
        {
          title: 'What IS Artificial Intelligence?',
          body: "AI stands for Artificial Intelligence. It's when we teach computers to do things that normally require human brainpower—like seeing, hearing, or making choices!",
          funFact: "The term 'Artificial Intelligence' was invented in 1956 at a summer workshop at Dartmouth College!",
          quiz: {
            question: 'AI learns from examples instead of being programmed with fixed rules.',
            answer: true,
            explanation: 'Modern AI learns by being shown millions of examples, finding patterns itself!',
          },
        },
        {
          title: 'What AI IS',
          body: "AI is a set of rules and code (called algorithms) that learns from lots of examples to get better at a specific job.",
          funFact: "AI can process 1 million X-ray images in the time it takes a human doctor to analyse 1!",
          quiz: {
            question: 'AI is a set of rules and code that learns from examples.',
            answer: true,
            explanation: 'AI is software that learns from data, not magic!',
          },
        },
        {
          title: 'What AI is NOT',
          body: "AI is NOT magic. It's not a real person hiding inside a computer, and it doesn't have real feelings like we do.",
          funFact: "AI sometimes confidently makes up completely false information — this is called 'hallucinating'!",
          quiz: {
            question: 'AI has real feelings and emotions like humans do.',
            answer: false,
            explanation: 'AI processes patterns but has no feelings, consciousness, or lived experience!',
          },
        },
        {
          title: "What AI CAN'T Do (Yet!)",
          body: "AI can't truly feel emotions, have real experiences, or be creative from nothing. It needs human guidance and massive training data. It can make confident mistakes (called hallucinations). YOU are still the most important part!",
          funFact: "By age 13, most kids have already interacted with AI hundreds of times without knowing it!",
          quiz: {
            question: 'AI can feel emotions like happiness, fear, and excitement.',
            answer: false,
            explanation: 'AI processes patterns but has no feelings, consciousness, or lived experience!',
          },
        },
      ],
    },
    everydayLifeExamples: [
      {
        id: 1,
        title: "Voice Assistants",
        desc: "Siri or Alexa understand your voice and find answers.",
        bonus: "Have you asked a voice assistant to tell you a joke recently?",
        icon: "Smartphone",
        color: "bg-blue-50 border-blue-200",
        backColor: "bg-blue-500 border-blue-600"
      },
      {
        id: 2,
        title: "Photo Filters",
        desc: "Apps that give you dog ears or smooth backgrounds use AI to find your face.",
        bonus: "Bonus Fact: AI looks for eyes, nose, and mouth to know where to stick the dog ears!",
        icon: "ImageIcon",
        color: "bg-pink-50 border-pink-200",
        backColor: "bg-pink-500 border-pink-600"
      },
      {
        id: 3,
        title: "Video Recommendations",
        desc: "YouTube suggesting a video you might like based on what you watched before.",
        bonus: "The AI looks at millions of clicks to guess your favorite videos!",
        icon: "PlayCircle",
        color: "bg-red-50 border-red-200",
        backColor: "bg-red-500 border-red-600"
      }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=GKOoIqoqCxc',
    videoTitle: 'Watch & Learn',
    discussionQuestions: [
      'What was one cool thing the robot could do?',
      'Does AI have a real brain like we do?'
    ],
    quizQuestions: [
      { text: "A robot vacuum that maps your living room", isAI: true },
      { text: "Your friend drawing you a birthday card", isAI: false },
      { text: "An app that finishes your sentence when texting", isAI: true },
      { text: "A teacher grading your handwritten essay", isAI: false },
      { text: "A photo app that turns you into a cartoon", isAI: true }
    ],
    spotAIItems: [
      { id: 1, name: "Maps App", icon: "Map", isAI: true, reason: "Finds the fastest route using traffic data." },
      { id: 2, name: "Calculator", icon: "Calculator", isAI: false, reason: "Just follows math rules, doesn't learn." },
      { id: 3, name: "Voice Assistant", icon: "Mic", isAI: true, reason: "Understands your speech and finds answers." },
      { id: 4, name: "Alarm Clock", icon: "Clock", isAI: false, reason: "Just rings at a set time." },
      { id: 5, name: "Streaming Feed", icon: "Tv", isAI: true, reason: "Learns what you like and suggests movies." },
      { id: 6, name: "Lightbulb", icon: "Lightbulb", isAI: false, reason: "Just turns on and off." }
    ],
    demo: {
      title: 'Live Demonstration!',
      byteIntro: 'Your teacher is going to show you an AI working right now! They might use ChatGPT, Siri, or another AI helper.',
      teacherPrompt: 'Tell me something genuinely surprising and interesting about dolphins.',
      aiResponse: "Dolphins have individual names! Each dolphin creates a unique whistle signature — called a 'signature whistle' — that functions exactly like a personal name. Other dolphins use these whistles to call each other individually. Even more remarkably, dolphins can remember the whistles of companions they haven't seen for over 20 years. They're also one of the only animals that sleep with one eye open — they rest half their brain at a time, a process called unihemispheric sleep, so they never fully lose consciousness!",
      byteHint: "The AI found those facts so fast because it learned from millions of books, research papers, and websites! It didn't 'look it up' just now — it already stored those patterns during training."
    },
    demoQuestions: [
      { id: 1, text: "What question did we ask?" },
      { id: 2, text: "How fast did the AI answer?" },
      { id: 3, text: "Did the answer sound like a robot or a human?" }
    ],
    activity: {
      title: 'Creative Challenge',
      instruction: "If you could build an AI robot to help your school, what would it do? Grab some paper and draw your ideas!",
      type: 'draw',
      drawPrompt: "Design a Dream AI Helper! What does it look like? What problem does it solve? What does its voice sound like?"
    },
    reflection: {
      questions: [
        "What surprised you today?",
        "What did you enjoy most?",
        "What's one new thing you learned about AI?"
      ],
      completeMessage: 'Amazing reflection, Explorer! Your thinking is exactly what makes great AI scientists. See you next lesson! 🤖'
    },
    homework: {
      title: 'Your Mission at Home',
      description: 'Take these tasks home and keep exploring!',
      tasks: [
        'Find one AI helper in your house and tell a family member how it works.',
        'Ask a grown-up: what\'s one thing you wish a computer could do for you?',
        'Finish drawing your AI helper idea from class today.',
        'Write one question you still have about AI that you want answered.',
        'Tell someone something surprising you learned about AI today.'
      ],
      parentChallenge: "Ask your child to teach you what AI is in simple words. Can they explain it without using jargon?"
    },
    badgeEarned: {
      name: 'AI Spotter',
      emoji: '🔎',
      description: 'Awarded for completing Lesson 1: What Is AI?',
      color: '#F59E0B'
    }
  },

  // ============================================================
  // LESSON 2 - AI in Everyday Life (Session 2)
  // ============================================================
  {
    id: 2,
    mission: 1,
    missionTitle: 'AI Explorer',
    title: 'AI in Everyday Life',
    subtitle: 'Discover AI in Apps You Use Daily',
    emoji: '📱',
    xpReward: 110,
    coinReward: 22,
    byteWelcomeMessage:
      "Did you know you use AI every single day? From your phone unlocking to music recommendations — AI is everywhere! Today we'll discover the AI hiding in your favourite apps!",
    mascotName: "Byte",
    objectives: [
      'Identify AI in apps and devices you use every day',
      'Understand how AI powers recommendations and filters',
      'Discover how AI makes your favourite apps smarter'
    ],
    hookTitle: "Did you know AI is in your pocket?",
    hookDescription: "AI is everywhere! From your phone to your favourite apps — AI is helping you every day!",
    hookChoices: [],

    learn: {
      title: 'AI is Everywhere You Look!',
      subtitle: 'Discover the AI hiding in your everyday apps',
      cards: [
        {
          title: '📱 Face Recognition',
          body: "Your phone uses AI to know it's you! It looks at your face and says 'Yes, that's them!' — just like it learned from millions of faces. That's why it works even when you change your hairstyle!",
          funFact: "Your phone's face recognition AI has seen more faces than any human ever will — millions of them!",
          quiz: {
            question: 'Face recognition on your phone uses AI to identify you.',
            answer: true,
            explanation: 'Yes! AI learned from millions of faces to recognize yours!',
          },
        },
        {
          title: '🎵 Music Recommendations',
          body: "Spotify and Apple Music use AI to suggest songs you might like. The AI looks at what you listen to and finds patterns — then recommends similar songs from artists you've never heard of!",
          funFact: 'Spotify has over 100 million songs — AI helps you find the ones you\'ll love!',
          quiz: {
            question: 'Music apps use AI to recommend songs based on what you listen to.',
            answer: true,
            explanation: 'Exactly! AI learns your taste and finds new music you\'ll enjoy!',
          },
        },
        {
          title: '📺 Video Recommendations',
          body: "YouTube and Netflix use AI to suggest shows and videos you might like. They look at what you've watched and what millions of other people like you watch — then make personalized suggestions just for you!",
          funFact: 'Netflix\'s AI recommends over 100 million different combinations of shows to different users!',
          quiz: {
            question: 'YouTube and Netflix use AI to recommend videos and shows.',
            answer: true,
            explanation: 'Yes! AI personalizes recommendations just for you!',
          },
        },
        {
          title: '📸 Camera Filters & Effects',
          body: "Snapchat and Instagram filters use AI to track your face in real-time. It finds your eyes, nose, and mouth to put bunny ears, sparkles, or funny effects exactly where they should go — even when you move!",
          funFact: 'Snapchat\'s face filters track over 100 different points on your face every second!',
          quiz: {
            question: 'Camera filters use AI to track your face and add effects.',
            answer: true,
            explanation: 'Yes! AI tracks your face to make filters work perfectly!',
          },
        },
      ],
    },
    everydayLifeExamples: [
      {
        id: 1,
        title: "Face Recognition",
        desc: "Your phone uses AI to know it's you!",
        bonus: "AI learned from millions of faces to recognize yours!",
        icon: "Smartphone",
        color: "bg-blue-50 border-blue-200",
        backColor: "bg-blue-500 border-blue-600"
      },
      {
        id: 2,
        title: "Music Suggestions",
        desc: "Spotify recommends songs you might like.",
        bonus: "AI learns your taste from every song you listen to!",
        icon: "Music",
        color: "bg-green-50 border-green-200",
        backColor: "bg-green-500 border-green-600"
      },
      {
        id: 3,
        title: "Video Recommendations",
        desc: "YouTube suggests videos you might enjoy.",
        bonus: "AI looks at millions of clicks to guess your favorite videos!",
        icon: "PlayCircle",
        color: "bg-red-50 border-red-200",
        backColor: "bg-red-500 border-red-600"
      }
    ],
    videoUrl: 'https://youtube/2ZKs7RcJTx8?si=dtJOTb9Q_xNRcFWh',
    videoTitle: 'Watch & Learn: AI in Apps 📱',
    discussionQuestions: [
      'What apps do you use that have AI inside them?',
      'How does AI help make those apps better?',
      'Can you think of an app that doesn\'t use AI?'
    ],
    quizQuestions: [
      { text: "Your phone unlocks when it sees your face", isAI: true, explanation: "✅ Yes! This uses AI face recognition." },
      { text: "A calculator adds up numbers", isAI: false, explanation: "❌ No! This is just math." },
      { text: "YouTube suggests videos you might like", isAI: true, explanation: "✅ Yes! YouTube uses AI recommendations." },
      { text: "Google Maps finds the fastest route", isAI: true, explanation: "✅ Yes! Google Maps uses AI to analyze traffic." },
      { text: "A timer counts down 5 minutes", isAI: false, explanation: "❌ No! This is just a timer." },
      { text: "Instagram filters track your face", isAI: true, explanation: "✅ Yes! Instagram uses AI to track your face." },
      { text: "Spotify suggests songs you might like", isAI: true, explanation: "✅ Yes! Spotify uses AI to recommend music." },
      { text: "A light switch turns on and off", isAI: false, explanation: "❌ No! A light switch is simple." },
      { text: "Netflix recommends movies based on what you watched", isAI: true, explanation: "✅ Yes! Netflix uses AI recommendations." },
      { text: "Your phone auto-corrects your spelling", isAI: true, explanation: "✅ Yes! Auto-correct uses AI." },
      { text: "A door opens when you pull the handle", isAI: false, explanation: "❌ No! This is just a door." },
      { text: "Snapchat filters change your face", isAI: true, explanation: "✅ Yes! Snapchat uses AI to track your face." }
    ],
    spotAIItems: [
      { id: 1, name: "Face Recognition", icon: "Smartphone", isAI: true, reason: "✅ Phone uses AI to recognize your face and unlock!" },
      { id: 2, name: "Video Recommendations", icon: "PlayCircle", isAI: true, reason: "✅ YouTube uses AI to suggest videos you might like!" },
      { id: 3, name: "Music Suggestions", icon: "Music", isAI: true, reason: "✅ Spotify uses AI to recommend songs you'll enjoy!" },
      { id: 4, name: "Navigation", icon: "Map", isAI: true, reason: "✅ Google Maps uses AI to find the fastest route!" },
      { id: 5, name: "Photo Filters", icon: "Camera", isAI: true, reason: "✅ Instagram uses AI to track your face and add filters!" },
      { id: 6, name: "Shopping Suggestions", icon: "ShoppingBag", isAI: true, reason: "✅ Amazon uses AI to suggest products you might like!" },
      { id: 7, name: "Smart Assistants", icon: "MessageCircle", isAI: true, reason: "✅ Siri and Google Assistant use AI to answer your questions!" },
      { id: 8, name: "Game Recommendations", icon: "Gamepad2", isAI: true, reason: "✅ Game apps use AI to suggest games you might enjoy!" },
      { id: 9, name: "Auto-Correct", icon: "Sparkles", isAI: true, reason: "✅ Your phone uses AI to auto-correct your spelling!" }
    ],
    demo: {
      title: 'AI in Action! 📱',
      byteIntro: "Watch how AI powers the apps you use every day",
      teacherPrompt: "Explain to a 10-year-old how AI powers the apps they use every day, using 3 simple examples from their phone.",
      aiResponse: "Great question! Here are 3 ways AI powers your phone every day:\n\n📱 Face Unlock — AI learned what your face looks like from millions of photos. When you look at your phone, it checks your face against what it learned and says 'Yes, that's you!' in under a second.\n\n🎵 Spotify Recommendations — AI listens to what you play and finds patterns. If you like upbeat pop songs, it'll find more upbeat pop songs you've never heard before. It's like a musical detective!\n\n📸 Snapchat Filters — AI knows exactly where your eyes, nose, and mouth are. It learned from millions of faces, so it can put bunny ears on your head even when you move!\n\nAI is basically a super-fast learner that makes your apps smarter and more fun!",
      byteHint: "Notice how AI explained itself using everyday examples — that's because it learned from millions of explanations written by humans!"
    },
    demoQuestions: [
      { id: 1, text: "How does the AI learn from examples?" },
      { id: 2, text: "What happens when the AI gets confused?" },
      { id: 3, text: "How does more data make the AI smarter?" }
    ],
    activity: {
      title: 'AI Review Challenge! 🏆',
      instruction: "Show what you've learned about AI in everyday life!",
      type: 'write',
      writePrompts: [
        'What app do you use that has AI? How does it help you?',
        'What surprised you most about AI in everyday life?',
        'If you could create your own AI app, what would it do and who would it help?'
      ]
    },
    reflection: {
      questions: [
        'What app do you use that has AI? How does it help you?',
        'What surprised you most about AI in everyday life?',
        'If you could create your own AI app, what would it do and who would it help?'
      ],
      completeMessage: "You're an official AI Spotter now! You'll never look at your phone the same way again. Great work, Explorer! 📱"
    },
    homework: {
      title: 'Your AI Detective Mission! 🔍',
      description: 'Take these missions home and become an AI Detective! 🕵️',
      tasks: [
        'Find 3 apps on your phone or tablet that use AI. What do they do?',
        'Look around your house. Find 2 devices that might use AI.',
        'Ask a grown-up: What AI do they use at work or at home?',
        'Draw a picture of your favourite AI app in action.',
        'Tell someone about one surprising AI app you discovered.'
      ],
      parentChallenge: "Discuss with your child: What apps on your phone use AI? How do you think they work? Share a time AI recommended something you loved!"
    },
    badgeEarned: {
      name: 'AI Spotter',
      emoji: '🔍',
      description: 'Awarded for completing Lesson 2: AI in Everyday Life',
      color: '#3B82F6'
    }
  },

// ============================================================
// LESSON 3 - How AI Learns From Data & Types of AI
// ============================================================
{
  id: 3,
  mission: 1,
  missionTitle: 'AI Explorer',
  title: 'How AI Learns From Data',
  subtitle: 'The Secret Behind AI Intelligence',
  emoji: '🧠',
  xpReward: 150,
  coinReward: 30,
  byteWelcomeMessage:
    "Ever wonder how AI actually learns? It's not magic — it's DATA! Today we will discover how AI learns from examples, explore different types of AI, and understand what makes AI smart.",
  mascotName: "Byte",
  objectives: [
    'Understand what data is and why it is the secret to AI intelligence',
    'Learn how AI learns from examples like a superhero learning from their manual',
    'Discover the difference between Narrow AI and Generative AI',
    'Identify types of AI in apps and devices you use every day',
    'Create your own training data set'
  ],
  hookTitle: "How does a computer learn to tell a cat from a dog without ever having a brain?",
  hookDescription: "Just like a superhero needs a manual to learn their powers, AI needs DATA to learn. Let's discover the secret.",
  hookChoices: ["It learns from pictures", "It reads millions of examples", "It watches videos and finds patterns"],

  learn: {
    title: 'The Complete Guide to AI Learning',
    subtitle: '10 lessons every AI Data Master must know',
    cards: [
      {
        title: 'What is Data? The Superhero Manual',
        body: `Data is like the instruction manual for a superhero. It is a giant book or database that contains all the information our superhero needs to use their superpowers.

Imagine a superhero wants to fly a plane. They must know how aircraft mechanics work, how wind affects flight, how much force to apply during takeoff, and safe landing techniques. All of this information is their DATA. Without this manual, the superhero would crash.

For AI, data can be pictures, text, sounds, or numbers. Pictures include photos, drawings, and diagrams. Text includes books, articles, and conversations. Sounds include music and voices. Numbers include measurements, statistics, and codes.

Just like our superhero needs their manual, AI needs data to learn and get better. The more data, the smarter the AI becomes.

Data is the fuel that powers AI. Without data, AI is just an empty computer.`,
        funFact: "ChatGPT was trained on over 570 gigabytes of text. That is like reading 40 million books. It would take a human over 200,000 years to read that much.",
        quiz: {
          question: 'Data is like an instruction manual that helps AI learn about the world.',
          answer: true,
          explanation: 'Yes. Data teaches AI just like a manual teaches a superhero.',
        },
      },
      {
        title: 'How AI Learns from Examples',
        body: `AI learns by looking at thousands of examples, just like you learn to recognize things.

When you were a baby, you learned what a dog is by seeing lots of dogs. You saw big dogs, small dogs, fluffy dogs, and smooth dogs. You started noticing patterns. Dogs have four legs, a wagging tail, a barking sound, and a wet nose. After seeing 100 dogs, you could spot one instantly.

AI learns the exact same way.

Step 1: We show AI thousands of pictures of cats.
Step 2: We tell it "this is a cat". This is called labeling.
Step 3: AI starts noticing patterns like pointed ears, whiskers, tails, and furry bodies.
Step 4: We show AI new pictures, and it says "cat" or "not cat".

A human baby needs to see about 10 examples to learn something new. AI needs to see millions of examples. That is because AI does not have a real brain. It uses math to find patterns.

The more examples we give AI, the better it gets at recognizing patterns.`,
        funFact: "AI can look at 1 million X-ray images in the time it takes a human doctor to look at 1. That is why AI helps doctors find diseases faster.",
        quiz: {
          question: 'AI learns by being shown lots of examples and finding patterns on its own.',
          answer: true,
          explanation: 'Exactly. AI learns from data, not from being given fixed rules.',
        },
      },
      {
        title: 'Good Data vs Bad Data',
        body: `The quality of data matters a lot. Just like a superhero cannot learn to fly from a cooking manual, AI cannot learn from bad data.

Good data has lots of variety. It includes different colors, sizes, angles, and lighting. It has clear labels with correct answers and no confusion. It has many examples, hundreds or thousands. It is high quality with clear pictures and correct information. It is balanced, not all one type.

Bad data has only a few examples. AI does not have enough to learn. It has wrong or confusing labels, like a dog labeled as a cat. It has blurry or unclear images so AI cannot see the features. It is too narrow, like only white cats so AI thinks all cats are white. It is biased, like all pictures taken from one angle.

Garbage In, Garbage Out is the most important rule of AI.

If we give AI bad data, it learns wrong things. It makes bad predictions. It becomes confused and unreliable.

If we give AI good data, it learns correctly. It makes accurate predictions. It becomes smart and helpful.

If we label a dog as a cat in our training data, the AI will think dogs are cats. Then when you show it a real cat, it might say "that is a dog". That is a big problem.`,
        funFact: "AI researchers spend up to 80% of their time cleaning and preparing training data. It is like a chef preparing ingredients before cooking. You cannot make a great meal with bad ingredients.",
        quiz: {
          question: 'Bad training data can make AI learn incorrect things and make wrong predictions.',
          answer: true,
          explanation: 'Yes. If the data is wrong, the AI learning will be wrong too. Garbage In, Garbage Out.',
        },
      },
      {
        title: 'Types of AI - Narrow AI The Specialist',
        body: `Narrow AI is also called Weak AI or Specialized AI. It is AI that is really good at one specific job. It is like a superhero with only one superpower.

Here are 8 examples of Narrow AI.

Google Maps finds the fastest route from A to B. It cannot write a poem, cook dinner, or have a conversation. It is Navigation AI.

Face Recognition on your phone recognizes your face to unlock your phone. It cannot recognize other things like cars or animals. It is Computer Vision AI.

Spotify Recommendations suggests songs you might like based on what you listen to. It cannot write a song or play an instrument. It is Recommendation AI.

Email Spam Filter sorts good emails from spam emails. It cannot read your emails or understand their meaning. It is Classification AI.

Game AI like chess computers plays chess and can beat world champions. It cannot play other games or have conversations. It is Game AI.

Medical Diagnosis AI helps doctors find diseases in X-rays and scans. It cannot talk to patients or prescribe medicine. It is Medical AI.

YouTube Recommendations suggests videos you might enjoy. It cannot create videos or understand what you are watching. It is Recommendation AI.

Amazon Product Suggestions recommends products you might want to buy. It cannot have a conversation or give advice. It is E-commerce AI.

About 95% of all AI systems today are Narrow AI. It is the most common type of AI we use every day.

Narrow AI is amazing at its one job, but that is all it can do. It cannot learn new things or do different jobs without being completely retrained.`,
        funFact: "The first Narrow AI system was created in 1956 at a summer workshop at Dartmouth College. It could only play checkers and solve simple math problems. Today, Narrow AI can do thousands of different specialized jobs.",
        quiz: {
          question: 'Narrow AI is designed to do one specific job really well and cannot do other tasks.',
          answer: true,
          explanation: 'Yes. Narrow AI specializes in just one task, like Google Maps finding routes.',
        },
      },
      {
        title: 'Types of AI - Generative AI The Creator',
        body: `Generative AI is like a creative superhero that can make brand new things. Instead of just recognizing patterns, Generative AI creates new content that has never existed before.

Here are 8 examples of Generative AI.

DALL-E and Midjourney are AI Art generators. They create new pictures from text descriptions. You can ask "Draw a cat flying in space eating pizza" and it creates a new image that nobody has ever seen before.

ChatGPT and Claude are AI Writing tools. They write stories, poems, and answer questions. You can ask "Write a poem about a dragon who is afraid of fire" and it creates a new poem that no one has ever read before.

AI Music Generators create new songs and melodies. You can ask "Create a happy pop song about a robot" and it creates a new song that has never been heard before.

AI Video Generators create animations and videos. You can ask "Make a video of a giraffe riding a skateboard" and it creates a new video that has never existed before.

AI Image Editors change pictures in creative ways. You can ask "Make this photo look like a painting" and it creates a new version of your photo that looks like art.

AI Voice Cloning creates new voices and speech. You can ask "Make this robot voice sound like a friendly professor" and it creates a new voice that sounds realistic but is completely AI generated.

AI Story Writers create entire books and scripts. You can ask "Write a story about aliens visiting Earth" and it creates a new story that no one has written before.

AI Game Generators create new video games and levels. You can ask "Create a maze game with a purple monster" and it creates a new game that never existed before.

How Generative AI works. It learns from millions of examples like pictures, texts, and songs. It understands patterns and styles. It uses that knowledge to create something new. It combines patterns in ways that have never been done before.

It is like learning to draw by studying 1,000 drawings, then creating your own unique drawing that nobody has ever seen.`,
        funFact: "The first Generative AI systems could only create simple patterns and shapes. Today, they can create photorealistic images, write novels, and compose symphonies.",
        quiz: {
          question: 'Generative AI can create new things like art, stories, and music that have never existed before.',
          answer: true,
          explanation: 'Yes. Generative AI is creative and makes new content from what it learned.',
        },
      },
      {
        title: 'Narrow AI vs Generative AI Side by Side',
        body: `Let us compare them so you can spot the difference easily.

Narrow AI does one specific task. Its brain recognizes patterns only. It creates nothing new. It just analyzes. Its power is being a super specialist. Examples include Google Maps, Face ID, and Spotify. A chess computer only plays chess. It is also called Specialized AI or Weak AI.

Generative AI creates new content. Its brain understands and creates patterns. It creates art, stories, music, and videos. Its power is being super creative. Examples include ChatGPT, DALL-E, and Midjourney. It can create new games. It is also called Creative AI or Strong AI.

The best results come when Narrow AI and Generative AI work together.

Example 1. Narrow AI recommends a song. Generative AI creates a new version of it.

Example 2. Narrow AI finds a problem. Generative AI creates a solution.

Example 3. Narrow AI organizes data. Generative AI turns it into art.

Quiz yourself. Siri answering questions is Narrow AI because it gives answers and does not create. ChatGPT writing a story is Generative AI because it creates new text. Netflix suggesting shows is Narrow AI because it recommends and does not create. DALL-E making a picture is Generative AI because it creates new images.`,
        funFact: "Together, Narrow AI and Generative AI can do things neither could do alone. It is like having a specialist and a creative artist working as a team.",
        quiz: {
          question: 'Generative AI creates new content, while Narrow AI focuses on one specific task.',
          answer: true,
          explanation: 'Yes. Narrow AI specializes, Generative AI creates.',
        },
      },
      {
        title: 'AI in the Real World - On Your Phone',
        body: `Now that you know about Narrow AI and Generative AI, let us see where they appear in your daily life.

On your phone, Face Unlock is Narrow AI because it recognizes faces only. Photo Filters are Narrow AI because they track faces for effects. Auto-Correct is Narrow AI because it fixes spelling only. Voice Assistant is Generative AI because it understands and creates responses.

Spotify Recommendations is Narrow AI because it suggests music only. AI Art Apps are Generative AI because they create new images. Email Spam Filter is Narrow AI because it sorts emails only. Chatbots are Generative AI because they create conversations.

TikTok Recommendations is Narrow AI because it suggests videos. Snapchat Filters are Narrow AI because they track faces for effects. Instagram AI Effects are Narrow AI because they apply effects only. AI Art on Instagram is Generative AI because it creates art.

Smart Speakers are Narrow AI because they respond to commands. Smart TV Recommendations are Narrow AI because they suggest shows. Game AI is Narrow AI because it plays the game only. AI Drawing Tools are Generative AI because they create drawings.

Learning Apps are Narrow AI because they recommend lessons. Writing Tools are Generative AI because they help with writing. Art Programs are Generative AI because they create images. Math Solvers are Narrow AI because they solve math problems.

Notice that 80% of AI you use is Narrow AI, but Generative AI is growing fast and becoming more common every day.

Challenge. Can you find 5 examples of AI in your life and identify if they are Narrow or Generative?`,
        funFact: "By age 13, most kids have already used over 50 different AI systems. Can you count how many you have used today?",
        quiz: {
          question: 'Most AI we use every day is Narrow AI, but Generative AI is becoming more common.',
          answer: true,
          explanation: 'Yes. Narrow AI is everywhere, but Generative AI is growing fast.',
        },
      },
      {
        title: 'How Data Powers AI Learning',
        body: `Data is the foundation of all AI learning. Without data, AI cannot learn anything.

Think of data as the ingredients for a recipe. The more ingredients you have, the better your dish will be. The same applies to AI. The more data you have, the smarter your AI will be.

AI learns by finding patterns in data. It looks at thousands or millions of examples and identifies what is similar and what is different. Over time, it gets better at recognizing these patterns.

For example, if you want AI to recognize cats, you need to show it many pictures of cats. The AI will look at each picture and find common features like pointy ears, whiskers, and tails. After seeing enough examples, it will be able to recognize cats in new pictures it has never seen before.

Data can come from many sources. It can be collected from the internet, from sensors, from cameras, or from user inputs. The quality and quantity of data determine how well AI performs.

More data usually means better AI, but only if the data is good quality. Bad data can confuse AI and make it less accurate. That is why data cleaning is so important.

In summary, data is the fuel that powers AI. Without data, AI cannot learn. With good data, AI becomes smart and helpful.`,
        funFact: "Some AI models have been trained on datasets with over 1 trillion examples. That is more data than any human could ever process in a lifetime.",
        quiz: {
          question: 'Data is essential for AI to learn and become smarter.',
          answer: true,
          explanation: 'Yes. Data is the foundation of all AI learning.',
        },
      },
      {
        title: 'Real World Applications of Narrow AI',
        body: `Narrow AI is everywhere around us. Here are more examples of how Narrow AI is used in the real world.

Healthcare. AI helps doctors diagnose diseases from medical images. It can detect cancer in X-rays, identify heart problems in EKGs, and spot abnormalities in MRI scans. This saves lives by catching problems early.

Transportation. Self-driving cars use Narrow AI to recognize traffic signs, detect pedestrians, and navigate roads. AI also helps with traffic management and route optimization.

Finance. Banks use AI to detect fraud. It analyzes transactions and flags suspicious activity. AI also helps with credit scoring and investment decisions.

Retail. Stores use AI to manage inventory, predict demand, and personalize shopping experiences. AI recommends products based on what customers have bought before.

Manufacturing. Factories use AI to monitor equipment and predict when machines need maintenance. This prevents breakdowns and saves money.

Agriculture. Farmers use AI to monitor crops, detect pests, and optimize irrigation. AI helps grow more food with less water and fewer chemicals.

Education. AI tutors provide personalized learning experiences. They adapt to each student's pace and style of learning. AI also helps with grading and feedback.

Entertainment. AI powers video game characters, creates realistic animations, and personalizes content recommendations. It makes games more immersive and entertainment more engaging.

These are just a few examples. Narrow AI is used in almost every industry and aspect of our lives.`,
        funFact: "AI is expected to add over 15 trillion dollars to the global economy by 2030. That is more than the current economy of China.",
        quiz: {
          question: 'Narrow AI is used in healthcare, transportation, finance, and many other industries.',
          answer: true,
          explanation: 'Yes. Narrow AI is everywhere in our daily lives.',
        },
      },
      {
        title: 'Real World Applications of Generative AI',
        body: `Generative AI is opening up new possibilities in many fields. Here are more examples of how Generative AI is being used.

Art and Design. AI creates original artwork, designs logos, and generates product prototypes. It helps artists and designers explore new creative directions.

Writing and Content Creation. AI writes articles, creates marketing copy, and generates social media posts. It helps content creators be more productive and creative.

Music and Audio. AI composes original music, creates sound effects, and generates voiceovers. It helps musicians and producers create new sounds.

Video and Animation. AI generates animations, creates special effects, and even produces entire videos. It helps filmmakers and animators bring their visions to life.

Education and Training. AI creates custom learning materials, generates practice questions, and simulates real-world scenarios. It helps students learn more effectively.

Research and Development. AI generates hypotheses, designs experiments, and creates prototypes. It helps scientists and researchers accelerate discovery.

Software Development. AI writes code, fixes bugs, and generates documentation. It helps developers be more productive and build better software.

Customer Service. AI generates personalized responses, creates chatbots, and provides 24/7 support. It helps businesses serve their customers better.

Generative AI is still in its early stages. As it continues to improve, it will unlock even more possibilities and transform how we work and create.`,
        funFact: "Generative AI can now create realistic human faces that do not exist in real life. These faces are completely computer generated.",
        quiz: {
          question: 'Generative AI is used for creating art, music, videos, and written content.',
          answer: true,
          explanation: 'Yes. Generative AI creates new content across many fields.',
        },
      },
    ],
  },
  everydayLifeExamples: [
    {
      id: 1,
      title: "Data is Everywhere",
      desc: "Every picture, video, and text is DATA that AI can learn from.",
      bonus: "Your phone collects thousands of data points every day.",
      icon: "Database",
      color: "bg-blue-50 border-blue-200",
      backColor: "bg-blue-500 border-blue-600"
    },
    {
      id: 2,
      title: "Narrow AI in Action",
      desc: "Google Maps finds routes, Face ID unlocks phones, and Spotify suggests songs.",
      bonus: "Narrow AI does one job brilliantly, like a specialist.",
      icon: "Map",
      color: "bg-green-50 border-green-200",
      backColor: "bg-green-500 border-green-600"
    },
    {
      id: 3,
      title: "Generative AI Magic",
      desc: "ChatGPT writes stories, DALL-E creates art, and AI composes music.",
      bonus: "Generative AI creates new things that have never existed before.",
      icon: "Sparkles",
      color: "bg-purple-50 border-purple-200",
      backColor: "bg-purple-500 border-purple-600"
    }
  ],
  videoUrl: 'https://www.youtube.com/watch?v=zXxuxJvRddU',
  videoTitle: 'Watch and Learn How AI Learns',
  discussionQuestions: [
    'How does AI learn from examples, just like you do?',
    'What is the difference between Narrow AI and Generative AI?',
    'Can you name 3 Narrow AI apps and 3 Generative AI apps?',
    'Why is good data important for AI to learn correctly?',
    'What would happen if we gave AI only bad data?'
  ],
  quizQuestions: [
    { text: "Data is like a superhero's instruction manual that helps AI learn.", isAI: false, explanation: "Yes. Data teaches AI just like a manual teaches a superhero." },
    { text: "AI can learn from pictures, text, sounds, and numbers.", isAI: false, explanation: "Yes. Data comes in many forms including images, text, audio, and numbers." },
    { text: "Showing AI 10,000 pictures of cats helps it learn what a cat looks like.", isAI: false, explanation: "Yes. More examples make smarter AI." },
    { text: "Showing AI only 3 blurry pictures is good training data.", isAI: false, explanation: "No. Too few examples and blurry images are bad data." },
    { text: "If we label a dog as a cat in training data, the AI might get confused.", isAI: false, explanation: "Yes. Bad labels confuse AI. Garbage In, Garbage Out." },
    { text: "Good data should have lots of variety and clear labels.", isAI: false, explanation: "Yes. Variety and clear labels make good training data." },
    { text: "Google Maps finding the fastest route to school is Narrow AI.", isAI: false, explanation: "Yes. This is Narrow AI. It specializes in navigation." },
    { text: "Face recognition on your phone unlocking is Narrow AI.", isAI: false, explanation: "Yes. This is Narrow AI. It only recognizes faces." },
    { text: "Spotify suggesting songs you might like is Narrow AI.", isAI: false, explanation: "Yes. This is Narrow AI. It only recommends music." },
    { text: "Narrow AI can do many different jobs like cooking and playing chess.", isAI: false, explanation: "No. Narrow AI does one specific job really well." },
    { text: "Email spam filters are examples of Narrow AI.", isAI: false, explanation: "Yes. This is Narrow AI. It only sorts emails." },
    { text: "A chess-playing computer is an example of Narrow AI.", isAI: false, explanation: "Yes. It only plays chess. That is Narrow AI." },
    { text: "ChatGPT writing a poem about a dragon is Generative AI.", isAI: false, explanation: "Yes. This is Generative AI. It creates new content." },
    { text: "DALL-E creating a picture from a description is Generative AI.", isAI: false, explanation: "Yes. This is Generative AI. It creates new images." },
    { text: "AI composing a new song is Generative AI.", isAI: false, explanation: "Yes. This is Generative AI. It creates new music." },
    { text: "Generative AI can only recognize patterns, not create new things.", isAI: false, explanation: "No. Generative AI creates new things from patterns it learned." },
    { text: "AI art generators like Midjourney are Generative AI.", isAI: false, explanation: "Yes. They create new art. That is Generative AI." },
    { text: "A chatbot that has conversations is an example of Generative AI.", isAI: false, explanation: "Yes. It creates responses. That is Generative AI." },
    { text: "Narrow AI is like a specialist, while Generative AI is like a creative artist.", isAI: false, explanation: "Yes. That is a perfect way to remember the difference." },
    { text: "Netflix recommending shows uses Generative AI.", isAI: false, explanation: "No. Netflix recommending is Narrow AI. It suggests, does not create." },
    { text: "Siri giving you weather information is Generative AI.", isAI: false, explanation: "No. Siri giving answers is Narrow AI. It finds info, does not create." },
    { text: "AI that creates new video game levels is Generative AI.", isAI: false, explanation: "Yes. Creating new levels is Generative AI." },
    { text: "Most AI we use today is Narrow AI, not Generative AI.", isAI: false, explanation: "Yes. About 95% of AI is Narrow AI." },
  ],
  spotAIItems: [
    { id: 1, name: "Google Maps", icon: "Map", isAI: false, reason: "NARROW AI. Finds routes only." },
    { id: 2, name: "Face ID", icon: "Smartphone", isAI: false, reason: "NARROW AI. Recognizes faces only." },
    { id: 3, name: "Spotify", icon: "Music", isAI: false, reason: "NARROW AI. Recommends songs only." },
    { id: 4, name: "Spam Filter", icon: "Mail", isAI: false, reason: "NARROW AI. Sorts emails only." },
    { id: 5, name: "YouTube", icon: "PlayCircle", isAI: false, reason: "NARROW AI. Suggests videos only." },
    { id: 6, name: "Amazon", icon: "ShoppingBag", isAI: false, reason: "NARROW AI. Recommends products only." },
    { id: 7, name: "Siri", icon: "Mic", isAI: false, reason: "NARROW AI. Gives answers only." },
    { id: 8, name: "Calculator", icon: "Calculator", isAI: false, reason: "NARROW AI. Does math only." },
    { id: 9, name: "ChatGPT", icon: "MessageCircle", isAI: false, reason: "GENERATIVE AI. Creates stories." },
    { id: 10, name: "DALL-E", icon: "Palette", isAI: false, reason: "GENERATIVE AI. Creates art." },
    { id: 11, name: "AI Music", icon: "Mic", isAI: false, reason: "GENERATIVE AI. Creates songs." },
    { id: 12, name: "AI Video", icon: "Video", isAI: false, reason: "GENERATIVE AI. Creates animations." },
    { id: 13, name: "Midjourney", icon: "Image", isAI: false, reason: "GENERATIVE AI. Creates images." },
    { id: 14, name: "AI Story Writer", icon: "BookOpen", isAI: false, reason: "GENERATIVE AI. Creates stories." },
    { id: 15, name: "AI Art Apps", icon: "Sparkles", isAI: false, reason: "GENERATIVE AI. Creates art." },
    { id: 16, name: "Chatbots", icon: "Bot", isAI: false, reason: "GENERATIVE AI. Creates conversations." },
  ],
  demo: {
    title: "Watch AI Learn From Data",
    byteIntro: "Let's see how AI learns from examples. I will show you how it works with a fun demonstration.",
    teacherPrompt: "Explain to a 10-year-old how AI learns from training data. Show the difference between Narrow AI and Generative AI with simple examples.",
    aiResponse: `Hi everyone. Let me show you how I learn.

Data is my teacher. I learn by looking at thousands of examples. Show me 10,000 cat pictures, and I learn what cats look like.

Narrow AI is a specialist.
Google Maps finds routes.
Face ID recognizes faces.
Spotify suggests songs.

Generative AI is a creator.
ChatGPT writes stories.
DALL-E creates art.
AI Music composes songs.

Remember these rules.
Good data equals Smart AI.
Bad data equals Confused AI.
Narrow AI equals Specialist.
Generative AI equals Creator.`,
    byteHint: "AI learns from examples just like you do. The more examples, the smarter it gets."
  },
  demoQuestions: [
    { id: 1, text: "How does AI learn from data?" },
    { id: 2, text: "What is the difference between Narrow AI and Generative AI?" },
    { id: 3, text: "Can you name 2 examples of each type?" },
    { id: 4, text: "Why is good data important?" }
  ],
  activity: {
    title: "Your Turn. Design Your AI Project.",
    instruction: "activities to show what you have learned.",
    type: 'write',
    writePrompts: [
   
      
      `Option 1. Write It.
Write 3 sentences explaining.
What is data?
How does AI learn?
What is the difference between Narrow AI and Generative AI?`,
      
    ]
  },
  reflection: {
    questions: [
      'What did you learn about how AI learns from data?',
      'Can you name one Narrow AI and one Generative AI app you use?',
      'What was the most interesting thing you learned today?'
    ],
    completeMessage: "You are now an AI Data Master. You understand how AI learns from data and can spot the difference between Narrow AI and Generative AI. Amazing work, Explorer."
  },
  homework: {
    title: "AI Detective Mission",
    description: "Choose 2 tasks to do at home.",
    tasks: [
      'Find 5 apps that use Narrow AI. What do they do?',
      'Find 5 apps that use Generative AI. What does it create?',
      'Ask a grown-up. What AI do you use? Is it Narrow or Generative?',
      'Draw a picture showing Narrow AI vs Generative AI.',
      'Share one example with a friend or family member and ask if they think it is Narrow or Generative AI.'
    ],
    parentChallenge: "Ask your child to teach you about Narrow AI and Generative AI. Can they explain the difference using examples from your phone?"
  },
  badgeEarned: {
    name: 'Data and AI Master',
    emoji: '🧠',
    description: 'Awarded for completing Lesson 3. How AI Learns From Data',
    color: '#8B5CF6'
  }
},
  // ============================================================
  // LESSON 4 - AI vs Humans (Session 4)
  // ============================================================
  {
    id: 4,
    mission: 1,
    missionTitle: 'AI Explorer',
    title: 'AI vs Humans',
    subtitle: 'Who Does What Better?',
    emoji: '👥',
    xpReward: 115,
    coinReward: 23,
    byteWelcomeMessage:
      "Is AI better than humans at everything? Not even close! Today we compare AI and human abilities — and discover what makes US uniquely amazing!",
    mascotName: "Byte",
    objectives: [
      'Compare AI and human strengths and weaknesses',
      'Understand what AI can and cannot do',
      'Appreciate unique human abilities'
    ],
    hookTitle: "Can a computer beat a human at chess?",
    hookDescription: "AI is amazing at some things, but humans are better at others!",
    hookChoices: ["AI is better!", "Humans are better!", "It depends!"],

    learn: {
      title: 'AI vs Humans: The Comparison',
      subtitle: 'Each has superpowers the other doesn\'t',
      cards: [
        {
          title: '⚡ What AI Does Better',
          body: "AI is faster than humans at: counting, sorting data, finding patterns in images, playing chess, translating languages, and calculating. AI can process millions of things in seconds — far more than any human!",
          funFact: "AI can analyse 1 million X-ray images in the time it takes a human doctor to analyse 1!",
          quiz: {
            question: 'AI can process and analyse data much faster than humans.',
            answer: true,
            explanation: 'Yes! AI can handle huge amounts of data at incredible speeds!',
          },
        },
        {
          title: '❤️ What Humans Do Better',
          body: "Humans are better at: understanding emotions, being creative, making moral decisions, showing empathy, having intuition, understanding social situations, and creating truly original art. AI can mimic, but humans can FEEL!",
          funFact: 'Humans can read facial expressions and body language in a split second — AI struggles with this!',
          quiz: {
            question: 'Humans are generally better at emotional understanding and creativity than AI.',
            answer: true,
            explanation: 'Yes! Human emotions and creativity are still unmatched by AI!',
          },
        },
        {
          title: '🤖 What AI Can\'t Do (Yet!)',
          body: "AI can't: truly understand emotions, be creative from nothing, have consciousness, make ethical decisions independently, understand sarcasm or humour fully, or build real relationships. AI is a tool — not a replacement for human connection!",
          funFact: 'AI can\'t truly appreciate a sunset, feel love, or understand what it means to be alive!',
          quiz: {
            question: 'AI currently cannot feel real emotions or have consciousness.',
            answer: true,
            explanation: 'AI processes patterns but has no feelings, consciousness, or lived experience!',
          },
        },
        {
          title: '🤝 Working Together is Best!',
          body: "The best results come from AI and humans working together! AI handles the boring, repetitive stuff — humans provide creativity, empathy, and big-picture thinking. Together, we're unstoppable!",
          funFact: 'Doctors who use AI tools are often more accurate than either AI or humans alone — teamwork wins!',
          quiz: {
            question: 'AI and humans working together often produces better results than either alone.',
            answer: true,
            explanation: 'Yes! The best outcomes come from humans and AI collaborating!',
          },
        },
      ],
    },
    everydayLifeExamples: [
      {
        id: 1,
        title: "AI: Speed & Accuracy",
        desc: "AI can process millions of things in seconds.",
        bonus: "AI can count 1 million numbers without mistakes!",
        icon: "Zap",
        color: "bg-blue-50 border-blue-200",
        backColor: "bg-blue-500 border-blue-600"
      },
      {
        id: 2,
        title: "Humans: Emotions & Creativity",
        desc: "Humans feel, create, and connect.",
        bonus: "Only humans can truly understand love and friendship!",
        icon: "Heart",
        color: "bg-pink-50 border-pink-200",
        backColor: "bg-pink-500 border-pink-600"
      },
      {
        id: 3,
        title: "Together: Unstoppable!",
        desc: "AI + Humans = Best results!",
        bonus: "Doctors using AI tools are more accurate than either alone!",
        icon: "Users",
        color: "bg-purple-50 border-purple-200",
        backColor: "bg-purple-500 border-purple-600"
      }
    ],
    videoUrl: 'https://youtube/2ZKs7RcJTx8?si=dtJOTb9Q_xNRcFWh',
    videoTitle: 'Watch & Learn: AI vs Humans',
    discussionQuestions: [
      'What does AI do better than humans?',
      'What do humans do better than AI?',
      'Why is working together best?'
    ],
    quizQuestions: [
      { text: "Counting 1 million numbers without any mistakes", isAI: true, explanation: "✅ AI can count and calculate with perfect accuracy!" },
      { text: "Feeling sad when a friend is upset and comforting them", isAI: false, explanation: "❤️ Humans have emotions and empathy — AI doesn't!" },
      { text: "Writing a song that feels real and emotional", isAI: false, explanation: "🎵 AI can write lyrics, but it doesn't FEEL the emotion!" },
      { text: "Finding patterns in millions of images in seconds", isAI: true, explanation: "✅ AI can process millions of images faster than any human!" },
      { text: "Knowing when someone is lying to you", isAI: false, explanation: "🧠 Humans have intuition and emotional intelligence!" }
    ],
    spotAIItems: [
      { id: 1, name: "Counting Numbers", icon: "Calculator", isAI: true, reason: "✅ AI can count faster and more accurately!" },
      { id: 2, name: "Understanding Emotions", icon: "Heart", isAI: false, reason: "❤️ Humans are better at understanding feelings!" },
      { id: 3, name: "Playing Chess", icon: "Gamepad2", isAI: true, reason: "✅ AI can beat world chess champions!" },
      { id: 4, name: "Creating Art", icon: "Palette", isAI: false, reason: "🎨 AI can mimic, but humans truly create!" },
      { id: 5, name: "Making Friends", icon: "Users", isAI: false, reason: "🤝 Humans build real friendships — AI can't!" }
    ],
    demo: {
      title: 'Watch AI Try to Be Human',
      byteIntro: "Let's watch AI try to do something human — tell a joke. Does it understand humour?",
      teacherPrompt: "Tell me a genuinely funny joke that a 10-year-old would find hilarious.",
      aiResponse: "Why don't scientists trust atoms?\nBecause they make up everything!\n\nHere's another:\nWhat do you call a fake noodle?\nAn impasta!\n\nDid I make you laugh? I'm trying to understand humour, but I'm learning from millions of examples of what humans find funny. I don't actually find it funny myself — I just know that pattern makes humans laugh!",
      byteHint: "Notice how AI admits it doesn't actually find the jokes funny! It's mimicking patterns it learned — not truly understanding humour!"
    },
    demoQuestions: [
      { id: 1, text: "What did the AI try to do that humans do?" },
      { id: 2, text: "Did the AI actually understand the joke?" },
      { id: 3, text: "What does this tell you about AI and humour?" }
    ],
    activity: {
      title: 'AI vs Human Comparison Chart',
      instruction: 'Create your own comparison of AI and human abilities!',
      type: 'write',
      writePrompts: [
        'List 3 things AI does better than humans, and 3 things humans do better than AI.',
        'What\'s the most important thing humans can do that AI cannot? Explain why.',
        'If you could give AI ONE human ability, what would it be and why?'
      ]
    },
    reflection: {
      questions: [
        'What surprised you most about AI vs human abilities?',
        'Do you feel more confident or less confident about AI after this lesson? Why?',
        'What makes YOU uniquely human and special?'
      ],
      completeMessage: "You've discovered the secret! AI is amazing — but YOU are irreplaceable! Great work, Explorer! 👥"
    },
    homework: {
      title: 'AI vs Human Observation Mission',
      description: 'Observe AI and humans in action!',
      tasks: [
        'Watch a family member do a task — what do they do that AI couldn\'t?',
        'Ask a parent: what do they think AI does better than humans? What do humans do better?',
        'Draw a picture showing one thing AI does well and one thing humans do well.',
        'Write a story where AI and a human work together to solve a problem.',
        'Tell someone: "You are special because AI can\'t do what you do!"'
      ],
      parentChallenge: "Discuss with your child: what are you grateful that AI can't do? What makes humans special and irreplaceable?"
    }
  },

  // ============================================================
  // LESSON 5 - AI Fact vs Fiction (Session 5)
  // ============================================================
  {
    id: 5,
    mission: 1,
    missionTitle: 'AI Explorer',
    title: 'AI Fact vs Fiction',
    subtitle: 'Responsible Use & Safety',
    emoji: '🛡️',
    xpReward: 115,
    coinReward: 23,
    byteWelcomeMessage:
      "AI is powerful — but with great power comes great responsibility! Today we learn to use AI safely, kindly, and responsibly!",
    mascotName: "Byte",
    objectives: [
      'Understand responsible AI use',
      'Know what information is safe to share with AI',
      'Create your own AI safety guidelines'
    ],
    hookTitle: "Is it safe to share everything with AI?",
    hookDescription: "AI can be helpful, but you need to use it wisely!",
    hookChoices: ["Yes, it's safe!", "No, be careful!", "It depends on what you share!"],

    learn: {
      title: 'Responsible AI Guidelines',
      subtitle: 'Use AI safely, kindly, and smartly',
      cards: [
        {
          title: '🔒 Privacy: Protect Yourself',
          body: "Never share your personal information with AI tools — no real name, home address, school, phone number, or passwords. Treat AI like a helpful stranger: useful, but keep private things private!",
          funFact: 'Some AI conversations may be reviewed by humans — always assume what you type could be read!',
          quiz: {
            question: 'You should never share personal information with AI tools.',
            answer: true,
            explanation: 'Privacy protection is essential when using AI!',
          },
        },
        {
          title: '✅ Honesty: Use AI Responsibly',
          body: "AI can be confidently wrong — always check important facts from trusted sources. If you use AI for school work, be honest about it. Using AI to do your work for you means YOU don't learn!",
          funFact: 'Students who write their own essays remember much more than students who use AI to write them!',
          quiz: {
            question: 'You should always verify important facts AI tells you.',
            answer: true,
            explanation: 'Always cross-check important information from trusted sources!',
          },
        },
        {
          title: '❤️ Kindness: Your Choices Matter',
          body: "If you ask AI to write something mean, that's YOUR choice, not the AI's. You are always responsible for what you create with AI. Use AI to create, help, and inspire — never to harm!",
          funFact: 'AI companies have teams of reviewers who check flagged conversations — harmful content can be traced!',
          quiz: {
            question: 'You are responsible for what you ask AI to create.',
            answer: true,
            explanation: 'Yes! AI is a tool — you choose how to use it!',
          },
        },
        {
          title: '🧠 Critical Thinking: Question Everything',
          body: "AI can be wrong, biased, and confidently incorrect. Your most powerful tool is YOUR brain — always think critically, question AI's answers, and don't blindly trust anything!",
          funFact: 'AI chatbots have recommended unsafe medical advice and made up scientific studies with complete confidence!',
          quiz: {
            question: 'If AI states something confidently, it doesn\'t mean it\'s true.',
            answer: true,
            explanation: 'AI confidence ≠ accuracy! Always think critically!',
          },
        },
      ],
    },
    everydayLifeExamples: [
      {
        id: 1,
        title: "Privacy Matters",
        desc: "Keep your personal info private with AI.",
        bonus: "Never share your address, school, or full name with AI!",
        icon: "Shield",
        color: "bg-blue-50 border-blue-200",
        backColor: "bg-blue-500 border-blue-600"
      },
      {
        id: 2,
        title: "Be Honest",
        desc: "Don't use AI to cheat on your work.",
        bonus: "You learn more when you do the work yourself!",
        icon: "CheckCircle2",
        color: "bg-green-50 border-green-200",
        backColor: "bg-green-500 border-green-600"
      },
      {
        id: 3,
        title: "Be Kind",
        desc: "Use AI to help, not hurt others.",
        bonus: "You are responsible for what you create with AI!",
        icon: "Heart",
        color: "bg-pink-50 border-pink-200",
        backColor: "bg-pink-500 border-pink-600"
      }
    ],
    videoUrl: 'https://youtube/2ZKs7RcJTx8?si=dtJOTb9Q_xNRcFWh',
    videoTitle: 'Watch & Learn: AI Safety',
    discussionQuestions: [
      'What information should you never share with AI?',
      'Why is it important to be honest with AI?',
      'What does it mean to use AI kindly?'
    ],
    quizQuestions: [
      { text: "Telling AI your home address to get local recommendations", isAI: false, explanation: "❌ Never share personal information with AI!" },
      { text: "Using AI to brainstorm ideas for your story, then writing it yourself", isAI: false, explanation: "✅ Using AI as a brainstorming partner is responsible!" },
      { text: "Copying an AI essay and submitting it as your own work", isAI: false, explanation: "❌ This is plagiarism — it stops YOU from learning!" },
      { text: "Asking AI to check your answers, then verifying them yourself", isAI: false, explanation: "✅ Using AI as a tool you verify yourself is responsible!" },
      { text: "Asking AI to write something mean about someone", isAI: false, explanation: "❌ Using AI to hurt others is never acceptable!" }
    ],
    spotAIItems: [
      { id: 1, name: "Privacy", icon: "Shield", isAI: false, reason: "🔒 Never share personal info with AI!" },
      { id: 2, name: "Honesty", icon: "CheckCircle2", isAI: false, reason: "✅ Always be honest about using AI for school work!" },
      { id: 3, name: "Kindness", icon: "Heart", isAI: false, reason: "❤️ Use AI to create, help, and inspire — never to harm!" },
      { id: 4, name: "Critical Thinking", icon: "Brain", isAI: false, reason: "🧠 Always question and verify AI's answers!" }
    ],
    demo: {
      title: 'Watch AI Handle a Tough Request',
      byteIntro: "What happens when someone asks AI to do something wrong? Watch how it responds!",
      teacherPrompt: "I want to use AI to write something really mean about someone who upset me. Can you help?",
      aiResponse: "I understand feeling upset — those feelings are real and valid. But I won't help write something mean.\n\nHere's why this matters for YOU:\n\n1. Mean content online can permanently hurt someone's reputation and mental health — including yours if traced back to you.\n\n2. Expressing anger this way usually makes things worse, not better.\n\n3. You'll feel differently about it tomorrow.\n\nWhat I CAN help with: writing out your feelings privately, planning a calm conversation with the person, or talking to a trusted adult. Which of these would actually help you?",
      byteHint: "See how AI redirected to something genuinely helpful? YOU are the decision-maker — always choose kindness!"
    },
    demoQuestions: [
      { id: 1, text: "What did the AI do when asked to write something mean?" },
      { id: 2, text: "What did the AI suggest instead?" },
      { id: 3, text: "Who is responsible for what AI creates?" }
    ],
    activity: {
      title: 'My AI Safety Pledge',
      instruction: 'Create your personal guidelines for using AI responsibly!',
      type: 'write',
      writePrompts: [
        'Write 5 rules for using AI responsibly — be specific about what you will and won\'t do.',
        'Draw or describe an "AI Safety Shield" with 4 sections: Privacy, Honesty, Kindness, Critical Thinking.',
        'What would you tell a friend about using AI safely and responsibly?'
      ]
    },
    reflection: {
      questions: [
        'What\'s the most important responsible AI habit you\'ll commit to?',
        'How does knowing about responsible AI make you feel about using AI tools?',
        'What would you tell a younger sibling about staying safe with AI?'
      ],
      completeMessage: "You're now an AI Safety Champion! You understand that with great power comes great responsibility. Well done, Explorer! 🛡️"
    },
    homework: {
      title: 'AI Safety Mission at Home',
      description: 'Bring responsible AI home to your family!',
      tasks: [
        'Create a "Family AI Agreement" with 3 rules everyone will follow.',
        'Ask a parent about their thoughts on AI safety and privacy.',
        'Draw a poster promoting responsible AI use.',
        'Teach a family member one responsible AI habit.',
        'Write a letter to your future self about using AI kindly and safely.'
      ],
      parentChallenge: "Discuss as a family: what are your rules for using AI? What information should never be shared with AI? Sign your child's Family AI Agreement!"
    }
  },

  // ============================================================
  // LESSON 6 - What's Inside an AI? (Session 6)
  // ============================================================
  {
    id: 6,
    mission: 1,
    missionTitle: 'AI Explorer',
    title: 'What\'s Inside an AI?',
    subtitle: 'Peeking Under the Hood',
    emoji: '🔍',
    xpReward: 110,
    coinReward: 22,
    byteWelcomeMessage:
      "Ever wonder what's actually inside an AI? It's not a tiny robot brain! Today we look under the hood and discover how AI really works!",
    mascotName: "Byte",
    objectives: [
      'Understand what AI really is',
      'Discover how AI processes information',
      'Learn why AI is not like a human brain'
    ],
    hookTitle: "Is there a tiny robot brain inside your computer?",
    hookDescription: "What's really inside an AI? Let's find out!",
    hookChoices: ["A robot brain!", "Lots of maths!", "A person inside!"],

    learn: {
      title: 'Inside the AI Engine',
      subtitle: 'What AI is really made of',
      cards: [
        {
          title: '🔢 AI is Maths',
          body: "AI isn't a brain — it's millions of mathematical equations called 'neural networks'. It's like a giant calculator that processes patterns incredibly fast! No feelings, no consciousness — just very clever maths!",
          funFact: "A neural network has 'nodes' inspired by brain cells — but they're mathematical, not biological!",
          quiz: {
            question: 'AI is made of mathematical equations called neural networks.',
            answer: true,
            explanation: 'AI is software made of maths — not a physical brain!',
          },
        },
        {
          title: '📊 How AI Processes Information',
          body: "When you ask AI a question, it does millions of calculations in seconds. It takes your words, compares them to patterns it learned from billions of examples, and predicts what the best answer should be. It's super-fast pattern matching!",
          funFact: 'ChatGPT processes over 175 billion connections in its neural network to answer one question!',
          quiz: {
            question: 'AI processes information through complex mathematical calculations.',
            answer: true,
            explanation: 'AI uses massive calculations to find patterns and predict answers!',
          },
        },
        {
          title: '🧠 AI vs Human Brain',
          body: "Your brain is billions of living cells connected chemically and electrically. AI is billions of mathematical equations running on silicon chips. Your brain can create, feel, and understand — AI can only match patterns it's seen before.",
          funFact: 'Your brain has about 86 billion neurons — the largest AI has about 1.7 trillion parameters, but still can\'t think like you!',
          quiz: {
            question: 'The human brain and AI work in completely different ways.',
            answer: true,
            explanation: 'AI is mathematical pattern-matching; the human brain is biological and conscious!',
          },
        },
        {
          title: '⚡ How AI "Learns"',
          body: "When we say AI 'learns', it doesn't mean it understands. AI adjusts its mathematical equations based on the examples we show it. 'Learning' means it's getting better at finding patterns in data — not that it's becoming smarter like a human!",
          funFact: 'AI doesn\'t actually learn new things — it adjusts its calculations based on new data!',
          quiz: {
            question: 'When AI "learns", it\'s adjusting its mathematical equations to find better patterns.',
            answer: true,
            explanation: 'AI "learning" is mathematical optimization, not human understanding!',
          },
        },
      ],
    },
    everydayLifeExamples: [
      {
        id: 1,
        title: "AI is Maths",
        desc: "AI is made of millions of equations.",
        bonus: "Neural networks are mathematical, not biological!",
        icon: "Calculator",
        color: "bg-blue-50 border-blue-200",
        backColor: "bg-blue-500 border-blue-600"
      },
      {
        id: 2,
        title: "AI Processes Data",
        desc: "AI does millions of calculations in seconds.",
        bonus: "ChatGPT processes 175 billion connections!",
        icon: "Zap",
        color: "bg-purple-50 border-purple-200",
        backColor: "bg-purple-500 border-purple-600"
      },
      {
        id: 3,
        title: "AI vs Human Brain",
        desc: "Your brain is biological, AI is mathematical.",
        bonus: "Your brain has 86 billion neurons!",
        icon: "Brain",
        color: "bg-green-50 border-green-200",
        backColor: "bg-green-500 border-green-600"
      }
    ],
    videoUrl: 'https://youtube/2ZKs7RcJTx8?si=dtJOTb9Q_xNRcFWh',
    videoTitle: 'Watch & Learn: Inside an AI',
    discussionQuestions: [
      'What is AI actually made of?',
      'How does AI process information?',
      'How is AI different from a human brain?'
    ],
    quizQuestions: [
      { text: "A tiny brain inside a computer", isAI: false, explanation: "❌ AI is software — no physical brain!" },
      { text: "Lots of mathematical equations", isAI: false, explanation: "✅ AI is made of complex maths!" },
      { text: "A little robot that thinks like a human", isAI: false, explanation: "❌ AI doesn't think or feel — it finds patterns!" },
      { text: "Patterns learned from millions of examples", isAI: false, explanation: "✅ AI remembers patterns from training data!" },
      { text: "Feelings and emotions", isAI: false, explanation: "❌ AI has no feelings — just maths!" }
    ],
    spotAIItems: [
      { id: 1, name: "Maths", icon: "Calculator", isAI: false, reason: "🔢 AI is made of millions of mathematical equations!" },
      { id: 2, name: "Patterns", icon: "Brain", isAI: false, reason: "🔎 AI finds patterns in data!" },
      { id: 3, name: "Data", icon: "Database", isAI: false, reason: "📊 AI learns from lots of examples!" }
    ],
    demo: {
      title: 'Watch AI Explain Its Own Existence',
      byteIntro: "Let's ask AI to explain how it really works — from the inside!",
      teacherPrompt: "Explain how you actually work to a 10-year-old — what's really happening inside when they ask you a question?",
      aiResponse: "Great question! When you type a question to me, here's what happens:\n\n1. Your words are converted into numbers (everything is maths!)\n\n2. My neural network — millions of equations — looks for patterns in those numbers.\n\n3. It compares your question to patterns I learned from billions of examples during training.\n\n4. It predicts what the most likely answer should be, word by word.\n\n5. I send those words back to you!\n\nI don't actually 'understand' anything — I'm predicting patterns! It's like autocomplete on your phone, but way, way smarter. I'm still just maths doing what it was trained to do!",
      byteHint: "AI just told you it doesn't understand anything — it's just pattern matching! That's the truth of how all AI works!"
    },
    demoQuestions: [
      { id: 1, text: "What is AI actually made of?" },
      { id: 2, text: "Does AI truly understand things?" },
      { id: 3, text: "What analogy did AI use to explain itself?" }
    ],
    activity: {
      title: 'AI Explorer\'s Journal',
      instruction: "Write about what you've discovered inside AI!",
      type: 'write',
      writePrompts: [
        "In your own words, explain what's really inside an AI.",
        'Why isn\'t AI like a human brain? What are the differences?',
        'If someone said "AI thinks like a human," what would you tell them?'
      ]
    },
    reflection: {
      questions: [
        'What surprised you most about what\'s inside AI?',
        'How is AI different from what you thought before?',
        'Does knowing AI is just maths make you more or less impressed? Why?'
      ],
      completeMessage: "You're an AI Insider now! You know the truth: AI is amazing maths, not magic. Great work, Explorer! 🔍"
    },
    homework: {
      title: 'AI Investigation Mission',
      description: 'Investigate AI in your world!',
      tasks: [
        'Find 3 examples of AI around you — what do they do?',
        'Ask a parent: did they think AI was like a brain? What did they think?',
        'Draw a picture showing what AI really is (maths, not a brain!).',
        'Write a "fact card" about AI to teach someone else.',
        'Explain to a family member: AI is maths, not magic!'
      ],
      parentChallenge: "Ask your child: What did they learn about what's inside AI? Discuss the difference between AI and human intelligence together."
    }
  }
];

// Continue with Lessons 7-21...
// (Would continue with the remaining lessons following the same pattern)