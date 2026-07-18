import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Button } from '../ui/button';

export function BottomBar({ 
  currentStage, 
  onNext, 
  onPrev,
  onGoTo,
  totalStages = 13
}: { 
  currentStage: number, 
  onNext: () => void, 
  onPrev: () => void,
  onGoTo: (s: number) => void,
  totalStages?: number
}) {
  return (
    <footer className="h-20 bg-white/80 backdrop-blur-md border-t border-border flex items-center justify-between px-4 sm:px-8 z-50 relative shrink-0">
      <Button 
        variant="outline" 
        size="lg" 
        onClick={onPrev}
        disabled={currentStage === 1}
        className={cn("rounded-full font-display font-bold text-base sm:text-lg gap-1 sm:gap-2", currentStage === 1 ? "opacity-0 pointer-events-none" : "")}
      >
        <ChevronLeft className="w-5 h-5" /> <span className="hidden sm:inline">Previous</span>
      </Button>
      
      <div className="flex items-center gap-1 sm:gap-2">
        {Array.from({ length: totalStages }).map((_, i) => {
          const s = i + 1;
          const isActive = s === currentStage;
          const isPast = s < currentStage;
          return (
            <button
              key={s}
              onClick={() => onGoTo(s)}
              className={cn(
                "w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300",
                isActive ? "bg-primary scale-150" : isPast ? "bg-primary/50" : "bg-muted hover:bg-muted-foreground/30"
              )}
            />
          );
        })}
      </div>
      
      <Button 
        variant="default" 
        size="lg" 
        onClick={onNext}
        disabled={currentStage === totalStages}
        className={cn(
          "rounded-full font-display font-bold text-base sm:text-lg gap-1 sm:gap-2 min-w-[100px] sm:min-w-[140px] transition-all",
          currentStage === totalStages ? "opacity-0 pointer-events-none" : "hover:scale-105 active:scale-95"
        )}
      >
        Next <ChevronRight className="w-5 h-5" />
      </Button>
    </footer>
  );
}
