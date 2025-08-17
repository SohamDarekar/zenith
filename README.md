# Deep Work Timer

A comprehensive productivity application built with React, TypeScript, and Tailwind CSS, designed to help you maintain focus during deep work sessions using the Pomodoro technique and beyond.

## ✨ Features

### 🎯 Core Timer Functionality
- **Large Digital Timer Display**: Clear, readable countdown timer with progress ring
- **Flexible Session Types**: Work sessions, short breaks, and long breaks
- **Quick Presets**: 25/5 minute and 50/10 minute Pomodoro configurations
- **Custom Durations**: Set custom work, short break, and long break durations (1-120 minutes)
- **Auto-Cycling**: Automatically transitions between work and break sessions
- **Smart Long Breaks**: Configurable long breaks after a set number of work sessions

### 🎨 Modern UI/UX
- **Dark/Light Theme**: Toggle between beautiful dark and light themes
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Clean Animations**: Smooth transitions and progress indicators
- **Accessibility**: Full keyboard support and screen reader friendly

### 🔊 Audio & Notifications
- **Ambient Sounds**: Choose from rain, fireplace, cafe, ocean waves, or silence
- **Volume Control**: Adjustable volume slider (0-100%)
- **Session Notifications**: Audio alerts when sessions complete
- **Auto Audio Management**: Ambient sounds play during work sessions only

### 📋 Task Management
- **Session Goals**: Add tasks/goals for each work session
- **Task Tracking**: Check off completed tasks during your session
- **Auto-Clear**: Tasks automatically clear when starting new work sessions
- **Progress Tracking**: Visual progress indicators for task completion

### 📊 Session Statistics
- **Progress Tracking**: See your progress through the current cycle
- **Session Counter**: Track completed vs remaining sessions
- **Visual Progress Bar**: Animated progress bar showing cycle completion
- **Achievement Messages**: Motivational messages when cycles complete

### ⌨️ Keyboard Shortcuts
- **Space**: Start/Pause timer
- **Ctrl/Cmd + R**: Reset current session

### 💾 Persistent Settings
- **Local Storage**: All preferences saved locally
- **Theme Persistence**: Your theme choice is remembered
- **Custom Settings**: Timer durations, audio preferences, and volume levels persist

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🏗️ Project Structure

```
src/
├── components/           # React components
│   ├── Audio/           # Audio-related components
│   ├── Settings/        # Settings panels
│   ├── Stats/           # Statistics and progress tracking
│   ├── Tasks/           # Task management
│   ├── Theme/           # Theme switching
│   └── Timer/           # Timer display and controls
├── contexts/            # React contexts for state management
├── hooks/               # Custom React hooks
├── utils/               # Utility functions
├── types.ts             # TypeScript type definitions
└── App.tsx              # Main application component
```

## 🛠️ Technical Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **React Context API** for state management
- **Web Audio API** for background sounds
- **LocalStorage API** for settings persistence

---

**Focus deeply. Work intentionally. Achieve more.**
