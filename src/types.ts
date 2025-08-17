export type Theme = 'light' | 'dark';

export type SessionType = 'work' | 'shortBreak' | 'longBreak';

export type TimerState = 'idle' | 'running' | 'paused' | 'finished';

export interface TimerSettings {
  workDuration: number; // in minutes
  shortBreakDuration: number; // in minutes  
  longBreakDuration: number; // in minutes
  sessionsUntilLongBreak: number;
}

export interface SessionStats {
  completedSessions: number;
  totalSessions: number;
  currentSessionType: SessionType;
}

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

export interface SoundOption {
  id: string;
  name: string;
  url: string;
}

export interface AudioSettings {
  selectedSoundId: string | null;
  volume: number; // 0-100
  enabled: boolean;
}

export interface AppSettings {
  theme: Theme;
  timerSettings: TimerSettings;
  audioSettings: AudioSettings;
}

export interface TimerContextType {
  // Timer state
  timeLeft: number; // in seconds
  timerState: TimerState;
  currentSessionType: SessionType;
  
  // Settings
  settings: AppSettings;
  
  // Session tracking
  sessionStats: SessionStats;
  
  // Actions
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  skipSession: () => void;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
  resetProgress: () => void;
}

export interface TaskContextType {
  tasks: Task[];
  addTask: (text: string) => void;
  toggleTask: (id: string) => void;
  removeTask: (id: string) => void;
  clearTasks: () => void;
}
