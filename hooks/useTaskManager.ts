import { useState } from 'react';
import { Alert } from 'react-native';
import { Task } from '../types';
import { generateTaskId, isOverdue, isSameDay, isUpcoming } from '../utils/taskUtils';

/**
 * Custom hook for managing task state and operations
 * @returns Object containing tasks, operations, and UI state
 */
export const useTaskManager = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  /**
   * Adds a new task to the task list
   * @param taskData - The task data without id and createdAt
   */
  const addTask = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: generateTaskId(),
      createdAt: new Date(),
    };
    setTasks(prevTasks => [newTask, ...prevTasks]);
  };

  /**
   * Toggles the completion status of a task
   * @param taskId - The ID of the task to toggle
   */
  const toggleTaskCompletion = (taskId: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  /**
   * Deletes a task with confirmation dialog
   * @param taskId - The ID of the task to delete
   */
  const deleteTask = (taskId: string) => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId)),
        },
      ]
    );
  };

  /**
   * Filters tasks based on search query
   */
  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    task.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  /** Completed tasks */
  const completedTasks = tasks.filter(task => task.completed);
  /** Incomplete tasks */
  const incompleteTasks = tasks.filter(task => !task.completed);

  /**
   * Date-based task filtering
   */
  const today = new Date();
  const dueTasks = filteredTasks.filter(task => isOverdue(task.dueDate));
  const todaysTasks = filteredTasks.filter(task => isSameDay(task.dueDate, today));
  const upcomingTasks = filteredTasks.filter(task => isUpcoming(task.dueDate));

  /** Progress percentage calculation */
  const progressPercentage = tasks.length > 0 ? Math.round((completedTasks.length / tasks.length) * 100) : 0;

  return {
    // State
    tasks,
    searchQuery,
    setSearchQuery,
    
    // Actions
    addTask,
    toggleTaskCompletion,
    deleteTask,
    
    // Computed values
    filteredTasks,
    completedTasks,
    incompleteTasks,
    dueTasks,
    todaysTasks,
    upcomingTasks,
    progressPercentage,
  };
};
