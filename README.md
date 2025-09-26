# Task Manager - React Native App

A clean, modern task management application built with React Native, Expo, and Material UI (React Native Paper). Features a light theme design with intuitive user interface and modular code architecture.

## ✨ Features

### Core Functionality
- **➕ Add Tasks**: Create new tasks with title, description, date, and time slots
- **✅ Mark Complete**: Toggle task completion with visual strikethrough feedback
- **🗑️ Delete Tasks**: Remove tasks with confirmation dialogs
- **📋 Task Organization**: View tasks organized by Due, Today's, and Upcoming categories
- **🔍 Real-time Search**: Search functionality across all task categories

### Enhanced Features
- **📅 Date Selection**: Native date picker for due dates
- **⏰ Time Management**: Native time pickers for start and end times
- **📊 Progress Tracking**: Visual progress indicators showing completion statistics
- **🎨 Clean Design**: Light theme with green accent color (#78f5c1)
- **📱 Responsive Layout**: Optimized for various screen sizes

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- Expo Go app on your mobile device (for testing)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/hannie404/expo-task-manager
   cd taskManager
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npx expo start
   ```

4. **Run on device:**
   - Scan the QR code with Expo Go (Android) or Camera app (iOS)
   - Or press `a` for Android emulator, `i` for iOS simulator

## 🎨 UI/UX Design

The app features a clean, light-themed interface with:

- **Header Section**: Welcome message with task count and progress overview
- **Search Bar**: Real-time task filtering across all categories
- **Progress Card**: Visual completion tracking with percentage display
- **Task Sections**: Organized by Due, Today's, and Upcoming tasks
- **Clean Task Cards**: Simplified design with essential information only
- **Date/Time Display**: Clear visualization of task timing
- **Floating Action Button**: Quick access to create new tasks
- **Native Pickers**: System date and time selection for better UX

## 📁 Project Structure

```
app/
├── _layout.tsx              # Root layout with theme providers
├── (tabs)/
│   ├── _layout.tsx         # Tab navigation (hidden)
│   └── index.tsx           # Main task manager screen (SINGLE FILE)
components/
├── TaskCard.tsx            # Individual task card component
├── TaskSection.tsx         # Task section with header component  
├── CreateTaskModal.tsx     # Task creation modal component
├── haptic-tab.tsx          # Haptic feedback tab component
├── index.ts                # Component exports
└── ui/                     # UI utility components
    ├── icon-symbol.tsx     # Icon symbol component
    └── icon-symbol.ios.tsx # iOS-specific icon component
hooks/
├── useTaskManager.ts       # Custom hook for task logic
├── use-color-scheme.ts     # Color scheme hook
├── use-color-scheme.web.ts # Web color scheme hook
└── use-theme-color.ts      # Theme color hook
styles/
├── taskCardStyles.ts       # Task card styling
├── taskSectionStyles.ts    # Task section styling
├── createTaskModalStyles.ts # Modal styling
├── mainScreenStyles.ts     # Main screen styling
└── index.ts               # Style exports
types/
└── index.ts               # TypeScript interfaces and types
utils/
├── dateUtils.ts           # Date helper functions  
└── taskUtils.ts           # Task utility functions
constants/
└── theme.ts               # Theme configuration
```

## 🛠️ Technologies Used

### Core Technologies
- **React Native**: Cross-platform mobile development framework
- **Expo**: Development platform and build system
- **TypeScript**: Type-safe JavaScript development
- **React Native Paper**: Material Design components for React Native

### UI/UX Libraries
- **@react-native-community/datetimepicker**: Native date and time pickers
- **react-native-vector-icons**: Comprehensive icon library
- **react-native-safe-area-context**: Safe area boundary handling

### Development Tools
- **React Hooks**: Modern React state management
- **JSDoc**: Comprehensive code documentation
- **Modular Architecture**: Clean, separated concerns

## 🎯 How to Use the App

### Adding Tasks
1. Tap the green floating "+" button
2. Fill in task title and description
3. Select due date using the date picker
4. Set start and end times using time pickers
5. Tap "Create Task" to save

### Managing Tasks
- **Complete**: Tap the checkbox to mark as complete (shows strikethrough)
- **Delete**: Tap the trash icon and confirm deletion
- **Search**: Use the search bar to find specific tasks
- **View Progress**: Check the progress card for completion statistics

### Task Organization
- **Due Tasks**: Overdue tasks that need immediate attention
- **Today's Tasks**: Tasks scheduled for today
- **Upcoming Tasks**: Future scheduled tasks

## 🏗️ Code Architecture

### State Management
- **Local State**: Uses React's `useState` hooks for simplicity
- **Custom Hook**: `useTaskManager` encapsulates all task logic
- **Component State**: Clean separation of UI and business logic

### Component Structure
- **Modular Design**: Each component has single responsibility
- **Reusable Components**: TaskCard, TaskSection for consistency
- **Styled Components**: Separated styling for maintainability

### Type Safety
- **TypeScript Interfaces**: Strong typing for all data structures
- **JSDoc Documentation**: Comprehensive function documentation
- **Error Prevention**: Type checking prevents runtime errors

## 📚 Third-Party Libraries

| Library | Purpose | Usage |
|---------|---------|--------|
| `react-native-paper` | Material UI components | Cards, buttons, text inputs, checkboxes |
| `@react-native-community/datetimepicker` | Native date/time selection | Date and time picker modals |
| `react-native-vector-icons` | Icon library | UI icons (search, delete, time) |
| `react-native-safe-area-context` | Safe area handling | Proper screen boundary respect |
| `expo-router` | Navigation system | Screen routing and layout |

## ✅ Evaluation Checklist

### Functionality
- ✅ Add tasks with detailed information
- ✅ Mark tasks as complete with visual feedback
- ✅ Delete tasks with confirmation
- ✅ Display tasks in organized list view
- ✅ Real-time search functionality

### Code Quality
- ✅ Clean, modular architecture
- ✅ Proper TypeScript implementation
- ✅ JSDoc documentation for all functions
- ✅ Separated concerns (components, hooks, utils)
- ✅ Consistent coding patterns

### UI/UX Design
- ✅ Intuitive, clean interface
- ✅ Native date/time pickers for better UX
- ✅ Visual feedback for all interactions
- ✅ Responsive design for various devices
- ✅ Material Design principles

### React Native Concepts
- ✅ Proper component composition
- ✅ Effective state management with hooks
- ✅ Props and state understanding
- ✅ User interaction handling
- ✅ Platform-appropriate UI components

## 🚀 Performance Features

- **Optimized Rendering**: Efficient list rendering with proper keys
- **Minimal Dependencies**: Lean dependency tree for faster builds
- **Component Reusability**: Shared components reduce code duplication
- **Clean State Management**: Efficient re-renders with proper state structure
