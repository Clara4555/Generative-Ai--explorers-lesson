import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';

import { TopBar } from '@/components/layout/TopBar';
import { BottomBar } from '@/components/layout/BottomBar';
import { StageWrapper } from '@/components/layout/StageWrapper';
import { lessonData } from '@/lib/lesson-data';

import Stage1Welcome from '@/stages/Stage1Welcome';
import Stage2MeetGuide from '@/stages/Stage2MeetGuide';
import Stage3Hook from '@/stages/Stage3Hook';
import Stage4TeachConcept from '@/stages/Stage4TeachConcept';
import Stage5EverydayLife from '@/stages/Stage5EverydayLife';
import Stage6Video from '@/stages/Stage6Video';
import Stage7Quiz from '@/stages/Stage7Quiz';
import Stage8SpotAI from '@/stages/Stage8SpotAI';
import Stage9TeacherDemo from '@/stages/Stage9TeacherDemo';
import Stage10Creative from '@/stages/Stage10Creative';
import Stage11Reflection from '@/stages/Stage11Reflection';
import Stage12Mission from '@/stages/Stage12Mission';
import Stage13Celebration from '@/stages/Stage13Celebration';

const stageNames = [
  "Welcome",
  "Meet Your Guide",
  "Magic or Something Else?",
  "What is AI?",
  "AI in Everyday Life",
  "Watch & Learn",
  "AI or Human?",
  "Spot the AI",
  "Live Demonstration",
  "Design a Dream Helper",
  "Reflection",
  "Mission at Home",
  "Celebration!"
];

export function Session1App({ onHome, onNextSession }: { onHome: () => void, onNextSession: () => void }) {
  const [currentStage, setCurrentStage] = useState(1);
  const [direction, setDirection] = useState(1);
  const [quizScore, setQuizScore] = useState(0);

  const goNext = useCallback(() => {
    if (currentStage < lessonData.totalStages) {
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
      case 1: return <Stage1Welcome />;
      case 2: return <Stage2MeetGuide />;
      case 3: return <Stage3Hook />;
      case 4: return <Stage4TeachConcept />;
      case 5: return <Stage5EverydayLife />;
      case 6: return <Stage6Video />;
      case 7: return <Stage7Quiz onScoreUpdate={setQuizScore} />;
      case 8: return <Stage8SpotAI />;
      case 9: return <Stage9TeacherDemo />;
      case 10: return <Stage10Creative />;
      case 11: return <Stage11Reflection />;
      case 12: return <Stage12Mission />;
      case 13: return <Stage13Celebration score={quizScore} onNextSession={onNextSession} />;
      default: return null;
    }
  };

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-background overflow-hidden relative">
      <div className="bg-blob bg-primary/20 w-[600px] h-[600px] top-[-200px] left-[-200px]" />
      <div className="bg-blob bg-secondary/20 w-[400px] h-[400px] bottom-[-100px] right-[-100px] animation-delay-2000" />
      
      <TopBar 
        currentStage={currentStage} 
        stageName={stageNames[currentStage - 1]} 
        trackName={lessonData.trackName}
        moduleName={lessonData.moduleName}
        totalStages={lessonData.totalStages}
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
        totalStages={lessonData.totalStages}
        onNext={goNext} 
        onPrev={goPrev} 
        onGoTo={goTo}
      />
    </div>
  );
}
