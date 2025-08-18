import { ThemeProvider } from './contexts/ThemeContext';
import { TimerProvider } from './contexts/TimerContext';
import { TaskProvider } from './contexts/TaskContext';
import { TimerDisplay } from './components/Timer/TimerDisplay';
import { TimerControls } from './components/Timer/TimerControls';
import { SettingsPanel } from './components/Settings/SettingsPanel';
import { SoundPlayer } from './components/Audio/SoundPlayer';
import { TaskList } from './components/Tasks/TaskList';
import { SessionTracker } from './components/Stats/SessionTracker';
import Header from './components/Header/Header';
import ClickSpark from './components/ClickSpark';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { useTheme } from './contexts/ThemeContext';

function AppContent() {
  useKeyboardShortcuts();
  const { theme } = useTheme();

  return (
    <ClickSpark
      sparkColor={theme === 'dark' ? '#8B5CF6' : '#6366F1'}
      sparkSize={12}
      sparkRadius={20}
      sparkCount={6}
      duration={500}
      easing="ease-out"
      extraScale={1.2}
    >
      <div className="min-h-screen bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text transition-colors duration-300">
        {/* Header */}
        <Header />

        {/* Content wrapper with top padding for fixed header */}
        <div className="pt-20">
          {/* Subtitle */}
          <div className="text-center py-6">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Focus deeply, work intentionally
            </p>
          </div>

          {/* Main Content */}
          <main className="container mx-auto px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Timer */}
            <div className="lg:col-span-2">
              <div className="flex flex-col items-center space-y-8">
                {/* Timer Display */}
                <TimerDisplay />
                
                {/* Timer Controls */}
                <TimerControls />
                
                {/* Settings and Audio Controls */}
                <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6">
                  <SettingsPanel />
                  <SoundPlayer />
                </div>
              </div>
            </div>

            {/* Right Column - Tasks and Stats */}
            <div className="space-y-6">
              <TaskList />
              <SessionTracker />
            </div>
          </div>

          {/* Footer */}
          {/* Footer */}
          <footer className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
            <div className="text-center text-sm text-gray-500 dark:text-gray-400">
              <p>Built for focused productivity and deep work sessions</p>
              <p className="mt-1">
                Press <kbd className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-xs">Space</kbd> to start/pause
              </p>
            </div>
          </footer>
        </main>
      </div>
    </div>
  </ClickSpark>
);
}

function App() {
  return (
    <ThemeProvider>
      <TimerProvider>
        <TaskProvider>
          <AppContent />
        </TaskProvider>
      </TimerProvider>
    </ThemeProvider>
  );
}

export default App;
