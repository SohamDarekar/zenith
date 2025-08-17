import { useEffect } from 'react';
import { useTimer } from '../contexts/TimerContext';

export const useKeyboardShortcuts = () => {
  const { timerState, startTimer, pauseTimer, resetTimer } = useTimer();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Only handle shortcuts when not typing in an input
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement ||
        event.target instanceof HTMLSelectElement
      ) {
        return;
      }

      switch (event.code) {
        case 'Space':
          event.preventDefault();
          if (timerState === 'running') {
            pauseTimer();
          } else {
            startTimer();
          }
          break;
        
        case 'KeyR':
          if (event.ctrlKey || event.metaKey) {
            event.preventDefault();
            resetTimer();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [timerState, startTimer, pauseTimer, resetTimer]);
};
