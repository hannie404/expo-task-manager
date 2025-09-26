/**
 * Utility functions for date operations
 */

/**
 * Checks if a date is today
 * @param date - The date to check
 * @returns True if the date is today
 */
export const isToday = (date: Date): boolean => {
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

/**
 * Checks if a date is in the past (before today)
 * @param date - The date to check
 * @returns True if the date is before today
 */
export const isPast = (date: Date): boolean => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const compareDate = new Date(date);
  compareDate.setHours(0, 0, 0, 0);
  return compareDate < today;
};

/**
 * Checks if a date is in the future (after today)
 * @param date - The date to check
 * @returns True if the date is after today
 */
export const isFuture = (date: Date): boolean => {
  const today = new Date();
  today.setHours(23, 59, 59, 999);
  return date > today;
};

/**
 * Formats a time to display string
 * @param date - The date object containing time
 * @returns Formatted time string (e.g., "2:30 PM")
 */
export const formatTime = (date: Date): string => {
  return date.toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: true 
  });
};

/**
 * Formats a date to display string
 * @param date - The date to format
 * @returns Formatted date string (e.g., "9/22/2025")
 */
export const formatDate = (date: Date): string => {
  return date.toLocaleDateString();
};

/**
 * Checks if two dates are the same day
 * @param date1 - First date to compare
 * @param date2 - Second date to compare  
 * @returns True if dates are on the same day
 */
export const isSameDay = (date1: Date, date2: Date): boolean => {
  return date1.getDate() === date2.getDate() &&
         date1.getMonth() === date2.getMonth() &&
         date1.getFullYear() === date2.getFullYear();
};

/**
 * Checks if a date is overdue (before today)
 * @param date - The date to check
 * @returns True if the date is overdue
 */
export const isOverdue = (date: Date): boolean => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const taskDate = new Date(date);
  taskDate.setHours(0, 0, 0, 0);
  return taskDate < today;
};

/**
 * Checks if a date is upcoming (after today)
 * @param date - The date to check
 * @returns True if the date is upcoming
 */
export const isUpcoming = (date: Date): boolean => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const taskDate = new Date(date);
  taskDate.setHours(0, 0, 0, 0);
  return taskDate > today;
};
