import React from 'react';
import { useTimer } from '../../contexts/TimerContext';

export const TimerControls: React.FC = () => {
  const { timerState, startTimer, pauseTimer, resetTimer, skipSession, resetProgress } = useTimer();

  const handleStartPause = () => {
    if (timerState === 'running') {
      pauseTimer();
    } else {
      startTimer();
    }
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      {/* Main Controls */}
      <div className="flex items-center space-x-4">
        <button
          onClick={handleStartPause}
          className={`px-8 py-3 rounded-lg font-semibold text-white transition-all duration-200 focus-outline ${
            timerState === 'running'
              ? 'bg-orange-500 hover:bg-orange-600 active:scale-95'
              : 'bg-accent-purple hover:bg-purple-600 active:scale-95'
          } ${timerState === 'finished' ? 'animate-pulse-glow' : ''}`}
        >
          {timerState === 'running' ? '⏸ Pause' : '▶ Start'}
        </button>

        <button
          onClick={resetTimer}
          className="px-6 py-3 rounded-lg font-semibold text-gray-700 dark:text-gray-200 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-200 active:scale-95 focus-outline"
        >
          🔄 Reset
        </button>

        <button
          onClick={skipSession}
          className="px-6 py-3 rounded-lg font-semibold text-gray-700 dark:text-gray-200 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-200 active:scale-95 focus-outline"
        >
          ⏭ Skip
        </button>
      </div>

      {/* Secondary Controls */}
      <div className="flex items-center space-x-3">
        <button
          onClick={resetProgress}
          className="px-4 py-2 text-sm rounded-md text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200 focus-outline"
          title="Reset all session progress"
        >
          Reset Progress
        </button>
      </div>

      {/* Status Messages */}
      {timerState === 'finished' && (
        <div className="text-center">
          <p className="text-lg font-medium text-green-600 dark:text-green-400">
            🎉 Session Complete!
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Starting next session automatically...
          </p>
        </div>
      )}

      {timerState === 'paused' && (
        <div className="text-center">
          <p className="text-sm text-yellow-600 dark:text-yellow-400">
            ⏸ Timer Paused
          </p>
        </div>
      )}
    </div>
  );
};
