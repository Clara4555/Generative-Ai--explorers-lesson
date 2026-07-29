import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { HomeMenu } from './components/HomeMenu';
import { Toaster } from './components/ui/toaster';
import { TooltipProvider } from './components/ui/tooltip';
import { LessonProvider } from './context/LessonContext';
import SessionApp from './components/SessionApp';
import { LESSONS } from './lib/lesson-data';

const queryClient = new QueryClient();

function App() {
  const [activeSession, setActiveSession] = useState<number | null>(null);

  const handleNextSession = () => {
    if (activeSession !== null && activeSession < LESSONS.length) {
      setActiveSession(activeSession + 1);
    } else {
      // If we're at the last lesson, go back to home
      setActiveSession(null);
    }
  };

  const handleHome = () => {
    setActiveSession(null);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LessonProvider>
          {activeSession === null && <HomeMenu onSelectSession={setActiveSession} />}
          {activeSession !== null && (
            <SessionApp 
              sessionId={activeSession}
              onHome={handleHome} 
              onNextSession={activeSession < LESSONS.length ? handleNextSession : undefined}
            />
          )}
          <Toaster />
        </LessonProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;