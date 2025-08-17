import React from 'react';
import { useTimer } from '../../contexts/TimerContext';
import { formatTime, getSessionDisplayName, calculateProgress, getSessionDuration } from '../../utils/timerUtils';

export const TimerDisplay: React.FC = () => {
  const { timeLeft, currentSessionType, settings, sessionStats } = useTimer();

  const totalDuration = getSessionDuration(
    currentSessionType,
    settings.timerSettings.workDuration,
    settings.timerSettings.shortBreakDuration,
    settings.timerSettings.longBreakDuration
  ) * 60; // Convert to seconds

  const progress = calculateProgress(timeLeft, totalDuration);
  const circumference = 2 * Math.PI * 120; // radius of 120
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center space-y-6">
      {/* Progress Ring */}
      <div className="relative">
        <svg
          className="w-80 h-80 transform -rotate-90"
          viewBox="0 0 250 250"
        >
          {/* Background circle */}
          <circle
            cx="125"
            cy="125"
            r="120"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            className="text-gray-200 dark:text-gray-700"
          />
          {/* Progress circle */}
          <circle
            cx="125"
            cy="125"
            r="120"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            className={`transition-all duration-1000 ease-in-out ${
              currentSessionType === 'work'
                ? 'text-accent-purple'
                : currentSessionType === 'longBreak'
                ? 'text-green-500'
                : 'text-blue-500'
            }`}
            style={{
              strokeDasharray: circumference,
              strokeDashoffset: strokeDashoffset,
            }}
          />
        </svg>

        {/* Timer text in center */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <div className="text-6xl font-bold text-gray-900 dark:text-white font-mono">
            {formatTime(timeLeft)}
          </div>
          <div className="text-lg text-gray-600 dark:text-gray-300 mt-2">
            {getSessionDisplayName(currentSessionType)}
          </div>
          {currentSessionType === 'work' && (
            <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Session {sessionStats.completedSessions + 1} of {sessionStats.totalSessions}
            </div>
          )}
        </div>
      </div>

      {/* Session Progress Indicators */}
      <div className="flex items-center space-x-2">
        {Array.from({ length: sessionStats.totalSessions }, (_, index) => (
          <div
            key={index}
            className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
              index < sessionStats.completedSessions
                ? 'bg-accent-purple border-accent-purple'
                : index === sessionStats.completedSessions && currentSessionType === 'work'
                ? 'border-accent-purple bg-transparent animate-pulse'
                : 'border-gray-300 dark:border-gray-600 bg-transparent'
            }`}
          />
        ))}
      </div>

      {/* Progress percentage */}
      <div className="text-sm text-gray-500 dark:text-gray-400">
        {Math.round(progress)}% complete
      </div>
    </div>
  );
};
