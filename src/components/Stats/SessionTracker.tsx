import React from 'react';
import { useTimer } from '../../contexts/TimerContext';
import { getSessionDisplayName } from '../../utils/timerUtils';

export const SessionTracker: React.FC = () => {
  const { sessionStats, currentSessionType } = useTimer();

  const progress = sessionStats.completedSessions / sessionStats.totalSessions;
  const progressPercentage = Math.round(progress * 100);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Session Progress
      </h3>

      {/* Current Session Info */}
      <div className="mb-4">
        <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
          Current Session
        </div>
        <div className="text-lg font-medium text-gray-900 dark:text-white">
          {getSessionDisplayName(currentSessionType)}
          {currentSessionType === 'work' && (
            <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">
              ({sessionStats.completedSessions + 1}/{sessionStats.totalSessions})
            </span>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
          <span>Completed Sessions</span>
          <span>{sessionStats.completedSessions}/{sessionStats.totalSessions}</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
          <div
            className="bg-accent-purple h-3 rounded-full transition-all duration-500 ease-out relative"
            style={{ width: `${progressPercentage}%` }}
          >
            {progressPercentage > 0 && (
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white opacity-30 rounded-full animate-pulse" />
            )}
          </div>
        </div>
        <div className="text-xs text-center mt-1 text-gray-500 dark:text-gray-400">
          {progressPercentage}% Complete
        </div>
      </div>

      {/* Session Statistics */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <div className="text-2xl font-bold text-accent-purple">
            {sessionStats.completedSessions}
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400">
            Completed
          </div>
        </div>
        <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <div className="text-2xl font-bold text-blue-500">
            {sessionStats.totalSessions - sessionStats.completedSessions}
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400">
            Remaining
          </div>
        </div>
      </div>

      {/* Next Long Break Indicator */}
      {currentSessionType === 'work' && (
        <div className="text-center">
          {sessionStats.completedSessions + 1 === sessionStats.totalSessions ? (
            <div className="text-sm text-green-600 dark:text-green-400 font-medium">
              🎯 Long break after this session!
            </div>
          ) : (
            <div className="text-xs text-gray-500 dark:text-gray-400">
              {sessionStats.totalSessions - (sessionStats.completedSessions + 1)} sessions until long break
            </div>
          )}
        </div>
      )}

      {/* Cycle Complete Message */}
      {sessionStats.completedSessions >= sessionStats.totalSessions && (
        <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
          <div className="text-center text-green-700 dark:text-green-300">
            <div className="text-lg font-semibold mb-1">🎉 Cycle Complete!</div>
            <div className="text-sm">
              Great work! You've completed {sessionStats.totalSessions} focused sessions.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
