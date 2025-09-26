import React from 'react';
import { FlatList, View } from 'react-native';
import { Text } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { taskSectionStyles } from '../styles/taskSectionStyles';
import { TaskSectionProps } from '../types';
import { TaskCard } from './TaskCard';

/**
 * TaskSection component for displaying a group of tasks with a title
 * @param props - TaskSection component props
 * @returns JSX element representing a task section or null if no tasks
 */
export const TaskSection: React.FC<TaskSectionProps> = ({
  title,
  tasks,
  iconName,
  color,
  onTaskToggle,
  onTaskDelete,
}) => {
  if (tasks.length === 0) return null;
  
  return (
    <View style={taskSectionStyles.container}>
      <View style={taskSectionStyles.header}>
        <MaterialCommunityIcons name={iconName} size={24} color={color} />
        <Text variant="titleLarge" style={[taskSectionStyles.title, { color }]}>
          {title}
        </Text>
        <Text variant="bodyMedium" style={taskSectionStyles.count}>
          ({tasks.length})
        </Text>
      </View>
      <FlatList
        data={tasks}
        renderItem={({ item }) => (
          <TaskCard 
            task={item} 
            onToggle={onTaskToggle} 
            onDelete={onTaskDelete} 
          />
        )}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false}
      />
    </View>
  );
};
