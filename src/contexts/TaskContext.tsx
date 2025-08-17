import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Task, TaskContextType } from '../types';
import { StorageManager } from '../utils/storage';
import { useTimer } from './TimerContext';

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within a TaskProvider');
  }
  return context;
};

interface TaskProviderProps {
  children: React.ReactNode;
}

export const TaskProvider: React.FC<TaskProviderProps> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const { currentSessionType, timerState } = useTimer();

  // Load tasks from localStorage on mount
  useEffect(() => {
    const storedTasks = StorageManager.getTasks();
    setTasks(storedTasks.map(task => ({
      ...task,
      createdAt: new Date(task.createdAt),
    })));
  }, []);

  // Save tasks to localStorage when they change
  useEffect(() => {
    StorageManager.setTasks(tasks);
  }, [tasks]);

  // Clear tasks when starting a new work session
  useEffect(() => {
    if (currentSessionType === 'work' && timerState === 'running') {
      const shouldClearTasks = tasks.length > 0;
      if (shouldClearTasks) {
        setTasks([]);
      }
    }
  }, [currentSessionType, timerState]);

  const addTask = (text: string) => {
    if (text.trim()) {
      const newTask: Task = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        text: text.trim(),
        completed: false,
        createdAt: new Date(),
      };
      setTasks(prev => [...prev, newTask]);
    }
  };

  const toggleTask = (id: string) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const removeTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const clearTasks = () => {
    setTasks([]);
  };

  const value: TaskContextType = {
    tasks,
    addTask,
    toggleTask,
    removeTask,
    clearTasks,
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};
