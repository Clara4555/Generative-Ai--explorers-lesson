import { useState, useCallback, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

import { TopBar } from './layout/TopBar';
import { BottomBar } from './layout/BottomBar';
import { StageWrapper } from './layout/StageWrapper';
import { LESSONS } from '../lib/lesson-data';
import { useLesson } from '../context/LessonContext';

// Generic stage imports - they work for ALL lessons
import Stage1Welcome from '../stages/Stage1Welcome';
import Stage2MeetGuide from '../stages/Stage2MeetGuide';
import Stage3Hook from '../stages/Stage3Hook';
import Stage4TeachConcept from '../stages/Stage4TeachConcept';
import Stage5EverydayLife from '../stages/Stage5EverydayLife';
import Stage6Video from '../stages/Stage6Video';
import Stage7Quiz from '../stages/Stage7Quiz';
import Stage8SpotAI from '../stages/Stage8SpotAI';
import Stage9TeacherDemo from '../stages/Stage9TeacherDemo';
import Stage10Creative from '../stages/Stage10Creative';
import Stage11Reflection from '../stages/Stage11Reflection';
import Stage12Mission from '../stages/Stage12Mission';
import Stage13Celebration from '../stages/Stage13Celebration';

const stageNames = [
  "Welcome",
  "Meet Your Guide",
  "Hook",
  "Teach Concept",
  "Everyday Life",
  "Watch & Learn",
  "Quiz",
  "Spot the AI",
  "Teacher Demo",
  "Creative Challenge",
  "Reflection",
  "Mission at Home",
  "Celebration!"
];

interface SessionAppProps {
  sessionId: number;
  onHome: () => void;
  onNextSession?: () => void;
}

export default function SessionApp({ sessionId, onHome, onNextSession }: SessionAppProps) {
  const [currentStage, setCurrentStage] = useState(0);
  const [direction, setDirection] = useState(1);
  const [quizScore, setQuizScore] = useState(0);
  const { setCurrentLesson, markLessonComplete } = useLesson();

  const TOTAL_STAGES = 13;
  const lesson = LESSONS[sessionId - 1];

  useEffect(() => {
    setCurrentLesson(sessionId);
  }, [sessionId, setCurrentLesson]);

  const goNext = useCallback(() => {
    if (currentStage < TOTAL_STAGES - 1) {
      setDirection(1);
      setCurrentStage(prev => prev + 1);
    }
  }, [currentStage]);

  const goPrev = useCallback(() => {
    if (currentStage > 0) {
      setDirection(-1);
      setCurrentStage(prev => prev - 1);
    }
  }, [currentStage]);

  const goTo = useCallback((stage: number) => {
    if (stage >= 0 && stage < TOTAL_STAGES) {
      setDirection(stage > currentStage ? 1 : -1);
      setCurrentStage(stage);
    }
  }, [currentStage]);

  const handleCelebrationComplete = () => {
    if (lesson) {
      markLessonComplete(lesson.id);
    }
    if (onNextSession) {
      onNextSession();
    }
  };

  const renderStage = () => {
    switch (currentStage) {
      case 0: return <Stage1Welcome />;
      case 1: return <Stage2MeetGuide />;
      case 2: return <Stage3Hook />;
      case 3: return <Stage4TeachConcept />;
      case 4: return <Stage5EverydayLife />;
      case 5: return <Stage6Video />;
      case 6: return <Stage7Quiz onScoreUpdate={setQuizScore} />;
      case 7: return <Stage8SpotAI />;
      case 8: return <Stage9TeacherDemo />;
      case 9: return <Stage10Creative />;
      case 10: return <Stage11Reflection />;
      case 11: return <Stage12Mission />;
      case 12: return <Stage13Celebration 
        score={quizScore} 
        onNextSession={onNextSession ? handleCelebrationComplete : undefined} 
      />;
      default: return null;
    }
  };

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-background overflow-hidden relative">
      {/* Background blobs */}
      <div className="bg-blob bg-secondary/20 w-[600px] h-[600px] top-[-200px] left-[-200px] absolute pointer-events-none" />
      <div className="bg-blob bg-primary/20 w-[400px] h-[400px] bottom-[-100px] right-[-100px] absolute pointer-events-none animation-delay-2000" />
      
      <TopBar 
        currentStage={currentStage + 1} 
        stageName={stageNames[currentStage]} 
        trackName={lesson?.missionTitle || "AI Explorer"}
        moduleName={lesson?.title || "Lesson"}
        totalStages={TOTAL_STAGES}
        onHome={onHome}
      />
      
      <main className="flex-1 relative overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <StageWrapper key={currentStage} direction={direction} id={currentStage}>
            {renderStage()}
          </StageWrapper>
        </AnimatePresence>
      </main>

      <BottomBar 
        currentStage={currentStage + 1} 
        totalStages={TOTAL_STAGES}
        onNext={goNext} 
        onPrev={goPrev} 
        onGoTo={goTo}
      />
    </div>
  );
}