import type { AppSettings, Theme } from '../types';

const STORAGE_KEYS = {
  THEME: 'deepwork-theme',
  SETTINGS: 'deepwork-settings',
  TASKS: 'deepwork-tasks',
} as const;

export const DEFAULT_SETTINGS: AppSettings = {
  theme: 'dark' as Theme,
  timerSettings: {
    workDuration: 25,
    shortBreakDuration: 5,
    longBreakDuration: 15,
    sessionsUntilLongBreak: 4,
  },
  audioSettings: {
    selectedSoundId: 'none',
    volume: 50,
    enabled: true,
  },
};

export class StorageManager {
  static getTheme(): Theme {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.THEME);
      return (stored as Theme) || DEFAULT_SETTINGS.theme;
    } catch (error) {
      console.warn('Failed to get theme from localStorage:', error);
      return DEFAULT_SETTINGS.theme;
    }
  }

  static setTheme(theme: Theme): void {
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch (error) {
      console.warn('Failed to save theme to localStorage:', error);
    }
  }

  static getSettings(): AppSettings {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Merge with defaults to ensure all properties exist
        return {
          ...DEFAULT_SETTINGS,
          ...parsed,
          timerSettings: {
            ...DEFAULT_SETTINGS.timerSettings,
            ...parsed.timerSettings,
          },
          audioSettings: {
            ...DEFAULT_SETTINGS.audioSettings,
            ...parsed.audioSettings,
          },
        };
      }
      return DEFAULT_SETTINGS;
    } catch (error) {
      console.warn('Failed to get settings from localStorage:', error);
      return DEFAULT_SETTINGS;
    }
  }

  static setSettings(settings: AppSettings): void {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (error) {
      console.warn('Failed to save settings to localStorage:', error);
    }
  }

  static getTasks(): any[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.TASKS);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.warn('Failed to get tasks from localStorage:', error);
      return [];
    }
  }

  static setTasks(tasks: any[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
    } catch (error) {
      console.warn('Failed to save tasks to localStorage:', error);
    }
  }

  static clearAll(): void {
    try {
      Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
    } catch (error) {
      console.warn('Failed to clear localStorage:', error);
    }
  }
}
