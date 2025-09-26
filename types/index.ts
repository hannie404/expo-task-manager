/**
 * Task priority levels
 */
export type Priority = 'High' | 'Medium' | 'Low';

/**
 * Task interface definition
 */
export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: Priority;
  startTime: Date;
  endTime: Date;
  dueDate: Date;
  createdAt: Date;
}

/**
 * Props interface for TaskSection component
 */
export interface TaskSectionProps {
  title: string;
  tasks: Task[];
  iconName: string;
  color: string;
  onTaskToggle: (taskId: string) => void;
  onTaskDelete: (taskId: string) => void;
}

/**
 * Props interface for CreateTaskModal component
 */
export interface CreateTaskModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (task: Omit<Task, 'id' | 'createdAt'>) => void;
}
