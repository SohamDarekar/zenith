import React from 'react';
import { useTimer } from '../../contexts/TimerContext';
import { SOUND_OPTIONS } from '../../utils/audioManager';
import type { AppSettings } from '../../types';

export const SoundPlayer: React.FC = () => {
  const { settings, updateSettings } = useTimer();

  const handleSoundChange = (soundId: string) => {
    const newSettings: Partial<AppSettings> = {
      audioSettings: {
        ...settings.audioSettings,
        selectedSoundId: soundId,
      },
    };
    updateSettings(newSettings);
  };

  const handleVolumeChange = (volume: number) => {
    const newSettings: Partial<AppSettings> = {
      audioSettings: {
        ...settings.audioSettings,
        volume: volume,
      },
    };
    updateSettings(newSettings);
  };

  const handleToggleEnabled = () => {
    const newSettings: Partial<AppSettings> = {
      audioSettings: {
        ...settings.audioSettings,
        enabled: !settings.audioSettings.enabled,
      },
    };
    updateSettings(newSettings);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Background Audio
        </h3>
        <button
          onClick={handleToggleEnabled}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus-outline ${
            settings.audioSettings.enabled
              ? 'bg-accent-purple'
              : 'bg-gray-200 dark:bg-gray-700'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              settings.audioSettings.enabled ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      {settings.audioSettings.enabled && (
        <div className="space-y-4">
          {/* Sound Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Ambient Sound
            </label>
            <select
              value={settings.audioSettings.selectedSoundId || 'none'}
              onChange={(e) => handleSoundChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-accent-purple focus:border-transparent transition-colors duration-200"
            >
              {SOUND_OPTIONS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.name}
                </option>
              ))}
            </select>
          </div>

          {/* Volume Control */}
          {settings.audioSettings.selectedSoundId !== 'none' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Volume: {settings.audioSettings.volume}%
              </label>
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-500 dark:text-gray-400">🔈</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={settings.audioSettings.volume}
                  onChange={(e) => handleVolumeChange(parseInt(e.target.value))}
                  className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                  style={{
                    background: `linear-gradient(to right, #8B5CF6 0%, #8B5CF6 ${settings.audioSettings.volume}%, #e5e7eb ${settings.audioSettings.volume}%, #e5e7eb 100%)`,
                  }}
                />
                <span className="text-sm text-gray-500 dark:text-gray-400">🔊</span>
              </div>
            </div>
          )}

          {/* Audio Indicator */}
          <div className="text-xs text-gray-500 dark:text-gray-400">
            💡 Audio plays only during active work sessions
          </div>
        </div>
      )}

      <style>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: #8B5CF6;
          cursor: pointer;
          border: 2px solid #ffffff;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
        
        .slider::-moz-range-thumb {
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: #8B5CF6;
          cursor: pointer;
          border: 2px solid #ffffff;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
      `}</style>
    </div>
  );
};
