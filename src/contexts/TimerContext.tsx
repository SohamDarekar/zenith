import React, { createContext, useContext, useEffect, useReducer, useCallback } from 'react';
import type { 
  TimerContextType, 
  TimerState, 
  SessionType, 
  AppSettings, 
  SessionStats 
} from '../types';
import { StorageManager } from '../utils/storage';
import { audioManager } from '../utils/audioManager';
import { 
  getNextSessionType, 
  getSessionDuration, 
  minutesToSeconds, 
  updateDocumentTitle 
} from '../utils/timerUtils';

interface TimerStateType {
  timeLeft: number;
  timerState: TimerState;
  currentSessionType: SessionType;
  settings: AppSettings;
  sessionStats: SessionStats;
}

type TimerAction =
  | { type: 'START_TIMER' }
  | { type: 'PAUSE_TIMER' }
  | { type: 'RESET_TIMER' }
  | { type: 'TICK' }
  | { type: 'COMPLETE_SESSION' }
  | { type: 'SKIP_SESSION' }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<AppSettings> }
  | { type: 'RESET_PROGRESS' }
  | { type: 'INIT_STATE'; payload: AppSettings };

const initialState: TimerStateType = {
  timeLeft: 0,
  timerState: 'idle',
  currentSessionType: 'work',
  settings: StorageManager.getSettings(),
  sessionStats: {
    completedSessions: 0,
    totalSessions: 4,
    currentSessionType: 'work',
  },
};

const timerReducer = (state: TimerStateType, action: TimerAction): TimerStateType => {
  switch (action.type) {
    case 'INIT_STATE': {
      const settings = action.payload;
      const duration = getSessionDuration(
        'work',
        settings.timerSettings.workDuration,
        settings.timerSettings.shortBreakDuration,
        settings.timerSettings.longBreakDuration
      );
      return {
        ...state,
        settings,
        timeLeft: minutesToSeconds(duration),
        sessionStats: {
          ...state.sessionStats,
          totalSessions: settings.timerSettings.sessionsUntilLongBreak,
        },
      };
    }

    case 'START_TIMER':
      return {
        ...state,
        timerState: 'running',
      };

    case 'PAUSE_TIMER':
      return {
        ...state,
        timerState: 'paused',
      };

    case 'RESET_TIMER': {
      const duration = getSessionDuration(
        state.currentSessionType,
        state.settings.timerSettings.workDuration,
        state.settings.timerSettings.shortBreakDuration,
        state.settings.timerSettings.longBreakDuration
      );
      return {
        ...state,
        timeLeft: minutesToSeconds(duration),
        timerState: 'idle',
      };
    }

    case 'TICK':
      if (state.timeLeft <= 1) {
        return {
          ...state,
          timeLeft: 0,
          timerState: 'finished',
        };
      }
      return {
        ...state,
        timeLeft: state.timeLeft - 1,
      };

    case 'COMPLETE_SESSION': {
      const isWorkSession = state.currentSessionType === 'work';
      const newCompletedSessions = isWorkSession 
        ? state.sessionStats.completedSessions + 1 
        : state.sessionStats.completedSessions;

      const nextSessionType = getNextSessionType(
        state.currentSessionType,
        newCompletedSessions - 1,
        state.settings.timerSettings.sessionsUntilLongBreak
      );

      const nextDuration = getSessionDuration(
        nextSessionType,
        state.settings.timerSettings.workDuration,
        state.settings.timerSettings.shortBreakDuration,
        state.settings.timerSettings.longBreakDuration
      );

      return {
        ...state,
        currentSessionType: nextSessionType,
        timeLeft: minutesToSeconds(nextDuration),
        timerState: 'running',
        sessionStats: {
          ...state.sessionStats,
          completedSessions: newCompletedSessions,
          currentSessionType: nextSessionType,
        },
      };
    }

    case 'SKIP_SESSION': {
      const nextSessionType = getNextSessionType(
        state.currentSessionType,
        state.sessionStats.completedSessions,
        state.settings.timerSettings.sessionsUntilLongBreak
      );

      const nextDuration = getSessionDuration(
        nextSessionType,
        state.settings.timerSettings.workDuration,
        state.settings.timerSettings.shortBreakDuration,
        state.settings.timerSettings.longBreakDuration
      );

      return {
        ...state,
        currentSessionType: nextSessionType,
        timeLeft: minutesToSeconds(nextDuration),
        timerState: 'idle',
        sessionStats: {
          ...state.sessionStats,
          currentSessionType: nextSessionType,
        },
      };
    }

    case 'UPDATE_SETTINGS': {
      const newSettings = {
        ...state.settings,
        ...action.payload,
        timerSettings: {
          ...state.settings.timerSettings,
          ...action.payload.timerSettings,
        },
        audioSettings: {
          ...state.settings.audioSettings,
          ...action.payload.audioSettings,
        },
      };

      // If we're idle and timer settings changed, update the current timer
      let newTimeLeft = state.timeLeft;
      if (state.timerState === 'idle' && action.payload.timerSettings) {
        const duration = getSessionDuration(
          state.currentSessionType,
          newSettings.timerSettings.workDuration,
          newSettings.timerSettings.shortBreakDuration,
          newSettings.timerSettings.longBreakDuration
        );
        newTimeLeft = minutesToSeconds(duration);
      }

      return {
        ...state,
        settings: newSettings,
        timeLeft: newTimeLeft,
        sessionStats: {
          ...state.sessionStats,
          totalSessions: newSettings.timerSettings.sessionsUntilLongBreak,
        },
      };
    }

    case 'RESET_PROGRESS': {
      const duration = getSessionDuration(
        'work',
        state.settings.timerSettings.workDuration,
        state.settings.timerSettings.shortBreakDuration,
        state.settings.timerSettings.longBreakDuration
      );

      return {
        ...state,
        currentSessionType: 'work',
        timeLeft: minutesToSeconds(duration),
        timerState: 'idle',
        sessionStats: {
          completedSessions: 0,
          totalSessions: state.settings.timerSettings.sessionsUntilLongBreak,
          currentSessionType: 'work',
        },
      };
    }

    default:
      return state;
  }
};

const TimerContext = createContext<TimerContextType | undefined>(undefined);

export const useTimer = () => {
  const context = useContext(TimerContext);
  if (!context) {
    throw new Error('useTimer must be used within a TimerProvider');
  }
  return context;
};

interface TimerProviderProps {
  children: React.ReactNode;
}

export const TimerProvider: React.FC<TimerProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(timerReducer, initialState);

  // Initialize state on mount
  useEffect(() => {
    const settings = StorageManager.getSettings();
    dispatch({ type: 'INIT_STATE', payload: settings });
  }, []);

  // Timer tick effect
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (state.timerState === 'running') {
      interval = setInterval(() => {
        dispatch({ type: 'TICK' });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [state.timerState]);

  // Handle timer completion
  useEffect(() => {
    if (state.timerState === 'finished') {
      audioManager.stopAmbientSound();
      audioManager.playNotification();
      
      // Auto-start next session after a short delay
      const timeout = setTimeout(() => {
        dispatch({ type: 'COMPLETE_SESSION' });
      }, 2000);

      return () => clearTimeout(timeout);
    }
  }, [state.timerState]);

  // Update document title
  useEffect(() => {
    updateDocumentTitle(
      state.timeLeft,
      state.currentSessionType,
      state.sessionStats.completedSessions,
      state.sessionStats.totalSessions
    );
  }, [state.timeLeft, state.currentSessionType, state.sessionStats]);

  // Handle audio settings changes
  useEffect(() => {
    const { audioSettings } = state.settings;
    if (state.timerState === 'running' && audioSettings.enabled) {
      audioManager.playAmbientSound(audioSettings.selectedSoundId || 'none', audioSettings.volume);
    } else {
      audioManager.stopAmbientSound();
    }
  }, [state.timerState, state.settings.audioSettings]);

  // Save settings to localStorage
  useEffect(() => {
    StorageManager.setSettings(state.settings);
  }, [state.settings]);

  const startTimer = useCallback(() => {
    dispatch({ type: 'START_TIMER' });
  }, []);

  const pauseTimer = useCallback(() => {
    dispatch({ type: 'PAUSE_TIMER' });
  }, []);

  const resetTimer = useCallback(() => {
    dispatch({ type: 'RESET_TIMER' });
  }, []);

  const skipSession = useCallback(() => {
    dispatch({ type: 'SKIP_SESSION' });
  }, []);

  const updateSettings = useCallback((newSettings: Partial<AppSettings>) => {
    dispatch({ type: 'UPDATE_SETTINGS', payload: newSettings });
  }, []);

  const resetProgress = useCallback(() => {
    dispatch({ type: 'RESET_PROGRESS' });
  }, []);

  const value: TimerContextType = {
    timeLeft: state.timeLeft,
    timerState: state.timerState,
    currentSessionType: state.currentSessionType,
    settings: state.settings,
    sessionStats: state.sessionStats,
    startTimer,
    pauseTimer,
    resetTimer,
    skipSession,
    updateSettings,
    resetProgress,
  };

  return (
    <TimerContext.Provider value={value}>
      {children}
    </TimerContext.Provider>
  );
};
