export const getPriorityColor = (priority: string): string => {
  switch (priority) {
    case 'High': return '#f57a7aff';
    case 'Medium': return '#f1c06aff';
    case 'Low': return '#46836eff';
    default: return '#6B7280';
  }
};

// Helper function to check if dates are the same day
export const isSameDay = (date1: Date, date2: Date): boolean => {
  return date1.getDate() === date2.getDate() &&
         date1.getMonth() === date2.getMonth() &&
         date1.getFullYear() === date2.getFullYear();
};

// Helper function to check if a date is before today
export const isOverdue = (date: Date): boolean => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const taskDate = new Date(date);
  taskDate.setHours(0, 0, 0, 0);
  return taskDate < today;
};

// Helper function to check if a date is after today
export const isUpcoming = (date: Date): boolean => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const taskDate = new Date(date);
  taskDate.setHours(0, 0, 0, 0);
  return taskDate > today;
};

export const generateTaskId = (): string => {
  return Date.now().toString();
};

export const formatTime = (date: Date): string => {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', { 
    weekday: 'short',
    month: 'short', 
    day: 'numeric',
    year: 'numeric'
  });
};

export const getDateSubText = (date: Date): string => {
  if (date.toLocaleDateString() === new Date().toLocaleDateString()) {
    return 'Today';
  } else if (date.getTime() > new Date().getTime()) {
    const days = Math.ceil((date.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    return `${days} days from now`;
  } else {
    return 'Overdue';
  }
};
