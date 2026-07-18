import { useState, useCallback } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';

import { HomeMenu } from '@/components/HomeMenu';
import { Session1App } from '@/components/Session1App';
import { Session2App } from '@/components/Session2App';

const queryClient = new QueryClient();

function App() {
  const [activeSession, setActiveSession] = useState<number | null>(null);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {activeSession === null && <HomeMenu onSelectSession={setActiveSession} />}
        {activeSession === 1 && (
          <Session1App 
            onHome={() => setActiveSession(null)} 
            onNextSession={() => setActiveSession(2)} 
          />
        )}
        {activeSession === 2 && (
          <Session2App 
            onHome={() => setActiveSession(null)} 
          />
        )}
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
