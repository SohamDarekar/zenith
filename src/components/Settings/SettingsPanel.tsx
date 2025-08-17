import React, { useState } from 'react';
import { useTimer } from '../../contexts/TimerContext';
import type { AppSettings } from '../../types';

export const SettingsPanel: React.FC = () => {
  const { settings, updateSettings, timerState } = useTimer();
  const [isExpanded, setIsExpanded] = useState(false);

  const handlePresetClick = (workMinutes: number, breakMinutes: number) => {
    if (timerState === 'running') return; // Don't change during active session

    const newSettings: Partial<AppSettings> = {
      timerSettings: {
        ...settings.timerSettings,
        workDuration: workMinutes,
        shortBreakDuration: breakMinutes,
      },
    };
    updateSettings(newSettings);
  };

  const handleCustomTimeChange = (field: keyof AppSettings['timerSettings'], value: number) => {
    if (timerState === 'running') return; // Don't change during active session

    const newSettings: Partial<AppSettings> = {
      timerSettings: {
        ...settings.timerSettings,
        [field]: Math.max(1, Math.min(120, value)), // Limit between 1-120 minutes
      },
    };
    updateSettings(newSettings);
  };

  const isDisabled = timerState === 'running';

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
      <div 
        className="flex items-center justify-between cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Timer Settings
        </h3>
        <span className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}>
          ▼
        </span>
      </div>

      {isExpanded && (
        <div className="mt-4 space-y-6">
          {/* Preset Buttons */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Quick Presets
            </label>
            <div className="flex space-x-3">
              <button
                onClick={() => handlePresetClick(25, 5)}
                disabled={isDisabled}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 focus-outline ${
                  settings.timerSettings.workDuration === 25 && settings.timerSettings.shortBreakDuration === 5
                    ? 'bg-accent-purple text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                } ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                25/5 min
              </button>
              <button
                onClick={() => handlePresetClick(50, 10)}
                disabled={isDisabled}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 focus-outline ${
                  settings.timerSettings.workDuration === 50 && settings.timerSettings.shortBreakDuration === 10
                    ? 'bg-accent-purple text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                } ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                50/10 min
              </button>
            </div>
          </div>

          {/* Custom Duration Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Work Duration
              </label>
              <div className="flex items-center">
                <input
                  type="number"
                  min="1"
                  max="120"
                  value={settings.timerSettings.workDuration}
                  onChange={(e) => handleCustomTimeChange('workDuration', parseInt(e.target.value) || 1)}
                  disabled={isDisabled}
                  className={`w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-accent-purple focus:border-transparent transition-colors duration-200 ${
                    isDisabled ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                />
                <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">min</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Short Break
              </label>
              <div className="flex items-center">
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={settings.timerSettings.shortBreakDuration}
                  onChange={(e) => handleCustomTimeChange('shortBreakDuration', parseInt(e.target.value) || 1)}
                  disabled={isDisabled}
                  className={`w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-accent-purple focus:border-transparent transition-colors duration-200 ${
                    isDisabled ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                />
                <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">min</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Long Break
              </label>
              <div className="flex items-center">
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={settings.timerSettings.longBreakDuration}
                  onChange={(e) => handleCustomTimeChange('longBreakDuration', parseInt(e.target.value) || 1)}
                  disabled={isDisabled}
                  className={`w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-accent-purple focus:border-transparent transition-colors duration-200 ${
                    isDisabled ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                />
                <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">min</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Sessions until Long Break
              </label>
              <input
                type="number"
                min="2"
                max="10"
                value={settings.timerSettings.sessionsUntilLongBreak}
                onChange={(e) => handleCustomTimeChange('sessionsUntilLongBreak', parseInt(e.target.value) || 2)}
                disabled={isDisabled}
                className={`w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-accent-purple focus:border-transparent transition-colors duration-200 ${
                  isDisabled ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              />
            </div>
          </div>

          {isDisabled && (
            <div className="text-sm text-yellow-600 dark:text-yellow-400 italic">
              💡 Settings are locked during active session
            </div>
          )}
        </div>
      )}
    </div>
  );
};
