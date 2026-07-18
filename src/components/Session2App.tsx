import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';

import { TopBar } from '@/components/layout/TopBar';
import { BottomBar } from '@/components/layout/BottomBar';
import { StageWrapper } from '@/components/layout/StageWrapper';
import { session2Data } from '@/lib/lesson-data';

import Stage1WelcomeS2 from '@/session2-stages/Stage1WelcomeS2';
import Stage2MeetGuideS2 from '@/session2-stages/Stage2MeetGuideS2';
import Stage3HookS2 from '@/session2-stages/Stage3HookS2';
import Stage4TeachConceptS2 from '@/session2-stages/Stage4TeachConceptS2';
import Stage5DataQualityS2 from '@/session2-stages/Stage5DataQualityS2';
import Stage6VideoS2 from '@/session2-stages/Stage6VideoS2';
import Stage7QuizS2 from '@/session2-stages/Stage7QuizS2';
import Stage8ActivityS2 from '@/session2-stages/Stage8ActivityS2';
import Stage9TeacherDemoS2 from '@/session2-stages/Stage9TeacherDemoS2';
import Stage10CreativeS2 from '@/session2-stages/Stage10CreativeS2';
import Stage11ReflectionS2 from '@/session2-stages/Stage11ReflectionS2';
import Stage12MissionS2 from '@/session2-stages/Stage12MissionS2';
import Stage13CelebrationS2 from '@/session2-stages/Stage13CelebrationS2';

const stageNamesS2 = [
  "Welcome",
  "Meet Your Guide",
  "Brainless Learning?",
  "How AI Learns",
  "Good Data, Bad Data",
  "Watch & Learn",
  "Good or Bad Data?",
  "Train the Robot",
  "Teacher Demo",
  "Build a Training Set",
  "Reflection",
  "Mission at Home",
  "Celebration!"
];

// Hardcode total stages for Session 2
const TOTAL_STAGES = 13;

export function Session2App({ onHome }: { onHome: () => void }) {
  const [currentStage, setCurrentStage] = useState(1);
  const [direction, setDirection] = useState(1);
  const [quizScore, setQuizScore] = useState(0);

  const goNext = useCallback(() => {
    if (currentStage < TOTAL_STAGES) {
      setDirection(1);
      setCurrentStage(p => p + 1);
    }
  }, [currentStage]);

  const goPrev = useCallback(() => {
    if (currentStage > 1) {
      setDirection(-1);
      setCurrentStage(p => p - 1);
    }
  }, [currentStage]);

  const goTo = useCallback((s: number) => {
    setDirection(s > currentStage ? 1 : -1);
    setCurrentStage(s);
  }, [currentStage]);

  const renderStage = () => {
    switch (currentStage) {
      case 1: return <Stage1WelcomeS2 />;
      case 2: return <Stage2MeetGuideS2 />;
      case 3: return <Stage3HookS2 />;
      case 4: return <Stage4TeachConceptS2 />;
      case 5: return <Stage5DataQualityS2 />;
      case 6: return <Stage6VideoS2 />;
      case 7: return <Stage7QuizS2 onScoreUpdate={setQuizScore} />;
      case 8: return <Stage8ActivityS2 />;
      case 9: return <Stage9TeacherDemoS2 />;
      case 10: return <Stage10CreativeS2 />;
      case 11: return <Stage11ReflectionS2 />;
      case 12: return <Stage12MissionS2 />;
      case 13: return <Stage13CelebrationS2 score={quizScore} onHome={onHome} />;
      default: return null;
    }
  };

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-background overflow-hidden relative">
      <div className="bg-blob bg-secondary/20 w-[600px] h-[600px] top-[-200px] left-[-200px] absolute pointer-events-none" />
      <div className="bg-blob bg-primary/20 w-[400px] h-[400px] bottom-[-100px] right-[-100px] absolute pointer-events-none animation-delay-2000" />
      
      <TopBar 
        currentStage={currentStage} 
        stageName={stageNamesS2[currentStage - 1]} 
        trackName={session2Data?.trackName || "AI Explorers"}
        moduleName={session2Data?.moduleName || "Module 1"}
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
        currentStage={currentStage} 
        totalStages={TOTAL_STAGES}
        onNext={goNext} 
        onPrev={goPrev} 
        onGoTo={goTo}
      />
    </div>
  );
}