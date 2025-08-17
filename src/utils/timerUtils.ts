import type { SessionType } from '../types';

/**
 * Formats time in seconds to MM:SS format
 */
export const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

/**
 * Converts minutes to seconds
 */
export const minutesToSeconds = (minutes: number): number => {
  return minutes * 60;
};

/**
 * Gets the next session type in the cycle
 */
export const getNextSessionType = (
  currentType: SessionType,
  completedSessions: number,
  sessionsUntilLongBreak: number
): SessionType => {
  if (currentType === 'work') {
    // After work, decide between short break or long break
    const isLongBreakTime = (completedSessions + 1) % sessionsUntilLongBreak === 0;
    return isLongBreakTime ? 'longBreak' : 'shortBreak';
  } else {
    // After any break, go back to work
    return 'work';
  }
};

/**
 * Gets the display name for a session type
 */
export const getSessionDisplayName = (sessionType: SessionType): string => {
  switch (sessionType) {
    case 'work':
      return 'Work Session';
    case 'shortBreak':
      return 'Short Break';
    case 'longBreak':
      return 'Long Break';
    default:
      return 'Session';
  }
};

/**
 * Gets the duration in minutes for a session type
 */
export const getSessionDuration = (
  sessionType: SessionType,
  workDuration: number,
  shortBreakDuration: number,
  longBreakDuration: number
): number => {
  switch (sessionType) {
    case 'work':
      return workDuration;
    case 'shortBreak':
      return shortBreakDuration;
    case 'longBreak':
      return longBreakDuration;
    default:
      return workDuration;
  }
};

/**
 * Updates the document title with timer information
 */
export const updateDocumentTitle = (
  timeLeft: number,
  sessionType: SessionType,
  completedSessions: number,
  totalSessions: number
): void => {
  const timeString = formatTime(timeLeft);
  const sessionName = getSessionDisplayName(sessionType);
  const progressString = sessionType === 'work' 
    ? `${completedSessions + 1}/${totalSessions}`
    : `Break`;
  
  document.title = `${timeString} - ${sessionName} (${progressString}) - Deep Work Timer`;
};

/**
 * Calculates progress percentage for the current session
 */
export const calculateProgress = (timeLeft: number, totalDuration: number): number => {
  const elapsed = totalDuration - timeLeft;
  return Math.min(100, Math.max(0, (elapsed / totalDuration) * 100));
};

/**
 * Gets a motivational message based on session type and progress
 */
export const getMotivationalMessage = (
  sessionType: SessionType,
  progress: number
): string => {
  if (sessionType === 'work') {
    if (progress < 25) {
      return 'Focus on your deep work';
    } else if (progress < 50) {
      return 'You\'re in the flow';
    } else if (progress < 75) {
      return 'Keep going strong';
    } else {
      return 'Almost there!';
    }
  } else {
    if (progress < 50) {
      return 'Enjoy your break';
    } else {
      return 'Break ending soon';
    }
  }
};
