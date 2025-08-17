import React, { useState } from 'react';
import { useTask } from '../../contexts/TaskContext';
import { useTimer } from '../../contexts/TimerContext';

export const TaskList: React.FC = () => {
  const { tasks, addTask, toggleTask, removeTask, clearTasks } = useTask();
  const { currentSessionType } = useTimer();
  const [newTaskText, setNewTaskText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTaskText.trim()) {
      addTask(newTaskText.trim());
      setNewTaskText('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  const completedTasks = tasks.filter(task => task.completed);
  const pendingTasks = tasks.filter(task => !task.completed);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Session Goals
        </h3>
        {tasks.length > 0 && (
          <button
            onClick={clearTasks}
            className="text-sm text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 transition-colors duration-200"
            title="Clear all tasks"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Add Task Form */}
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="flex space-x-2">
          <input
            type="text"
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Add a goal for this session..."
            className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-accent-purple focus:border-transparent transition-colors duration-200"
            maxLength={100}
          />
          <button
            type="submit"
            disabled={!newTaskText.trim()}
            className="px-4 py-2 bg-accent-purple text-white rounded-md hover:bg-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 focus-outline"
          >
            Add
          </button>
        </div>
      </form>

      {/* Task List */}
      <div className="space-y-2 max-h-60 overflow-y-auto">
        {tasks.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <p className="text-sm">No goals set for this session</p>
            <p className="text-xs mt-1">Add some tasks to stay focused!</p>
          </div>
        ) : (
          <>
            {/* Pending Tasks */}
            {pendingTasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center space-x-3 p-2 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
              >
                <button
                  onClick={() => toggleTask(task.id)}
                  className="flex-shrink-0 w-4 h-4 rounded border-2 border-gray-300 dark:border-gray-600 hover:border-accent-purple focus-outline transition-colors duration-200"
                />
                <span className="flex-1 text-sm text-gray-900 dark:text-white">
                  {task.text}
                </span>
                <button
                  onClick={() => removeTask(task.id)}
                  className="flex-shrink-0 text-red-500 hover:text-red-700 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  title="Remove task"
                >
                  ✕
                </button>
              </div>
            ))}

            {/* Completed Tasks */}
            {completedTasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center space-x-3 p-2 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 opacity-60"
              >
                <button
                  onClick={() => toggleTask(task.id)}
                  className="flex-shrink-0 w-4 h-4 rounded bg-green-500 border-2 border-green-500 flex items-center justify-center focus-outline"
                >
                  <span className="text-white text-xs">✓</span>
                </button>
                <span className="flex-1 text-sm text-gray-900 dark:text-white line-through">
                  {task.text}
                </span>
                <button
                  onClick={() => removeTask(task.id)}
                  className="flex-shrink-0 text-red-500 hover:text-red-700 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  title="Remove task"
                >
                  ✕
                </button>
              </div>
            ))}
          </>
        )}
      </div>

      {/* Task Summary */}
      {tasks.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Progress: {completedTasks.length} of {tasks.length} completed
            {completedTasks.length === tasks.length && tasks.length > 0 && (
              <span className="ml-2 text-green-600 dark:text-green-400">🎉</span>
            )}
          </div>
        </div>
      )}

      {/* Auto-clear Notice */}
      {currentSessionType === 'work' && tasks.length > 0 && (
        <div className="mt-3 text-xs text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 p-2 rounded-md">
          💡 Tasks will automatically clear when starting a new work session
        </div>
      )}
    </div>
  );
};
