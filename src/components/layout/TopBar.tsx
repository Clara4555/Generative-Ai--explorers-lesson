import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function TopBar({ 
  currentStage, 
  stageName, 
  trackName, 
  moduleName, 
  totalStages = 13, 
  onHome 
}: { 
  currentStage: number, 
  stageName: string, 
  trackName: string, 
  moduleName: string, 
  totalStages?: number, 
  onHome?: () => void 
}) {
  const progress = (currentStage / totalStages) * 100;
  
  return (
    <header className="h-16 flex items-center px-4 sm:px-6 justify-between bg-white/80 backdrop-blur-md border-b border-border z-50 relative shrink-0">
      <div className="flex items-center gap-2 sm:gap-4">
        {onHome && (
          <Button variant="ghost" size="icon" onClick={onHome} className="rounded-full flex-shrink-0 text-muted-foreground hover:text-primary">
            <Home className="w-5 h-5" />
          </Button>
        )}
        <div className="font-display font-bold text-primary text-lg sm:text-xl hidden md:block">
          {trackName}
        </div>
        <div className="w-px h-6 bg-border hidden md:block" />
        <div className="text-muted-foreground font-semibold text-sm sm:text-base truncate max-w-[200px] sm:max-w-[300px]">
          {moduleName}
        </div>
      </div>
      
      <div className="flex items-center gap-2 sm:gap-6">
        <span className="font-display font-medium text-foreground text-xs sm:text-base truncate max-w-[120px] sm:max-w-[200px]">
          {currentStage} / {totalStages}: {stageName}
        </span>
        <div className="w-16 sm:w-48 h-2 sm:h-3 rounded-full bg-muted overflow-hidden relative hidden sm:block">
          <motion.div 
            className="absolute top-0 left-0 bottom-0 bg-secondary"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", bounce: 0, duration: 0.8 }}
          />
        </div>
      </div>
    </header>
  );
}
