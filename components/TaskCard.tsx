import React from 'react';
import { View } from 'react-native';
import { Card, Checkbox, IconButton, Text } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { taskCardStyles } from '../styles/taskCardStyles';
import { Task } from '../types';
import { formatTime, getPriorityColor } from '../utils/taskUtils';

interface TaskCardProps {
  task: Task;
  onToggle: (taskId: string) => void;
  onDelete: (taskId: string) => void;
}

/**
 * TaskCard component for displaying individual task information
 * @param props - TaskCard component props
 * @returns JSX element representing a task card
 */
export const TaskCard: React.FC<TaskCardProps> = ({ task, onToggle, onDelete }) => {
  return (
    <Card style={[taskCardStyles.card, task.completed && taskCardStyles.completedCard]} mode="outlined">
      <Card.Content style={taskCardStyles.content}>
        <View style={taskCardStyles.header}>
          <View style={[taskCardStyles.priorityIndicator, { backgroundColor: getPriorityColor(task.priority) }]} />
          <View style={taskCardStyles.taskInfo}>
            <Text variant="titleMedium" style={[taskCardStyles.title, task.completed && taskCardStyles.completedText]}>
              {task.title}
            </Text>
            <Text variant="bodySmall" style={[taskCardStyles.description, task.completed && taskCardStyles.completedText]}>
              {task.description}
            </Text>
          </View>
          <Checkbox
            status={task.completed ? 'checked' : 'unchecked'}
            onPress={() => onToggle(task.id)}
            theme={{
              colors: {
                primary: '#4e9674ff',
                onSurface: '#4e9674ff',
              }
            }}
          />
        </View>
        
        <View style={taskCardStyles.footer}>
          <View style={taskCardStyles.timeContainer}>
            <MaterialCommunityIcons name="clock-outline" size={16} color="#666" />
            <Text variant="bodySmall" style={taskCardStyles.timeText}>
              {formatTime(task.startTime)} - {formatTime(task.endTime)}
            </Text>
          </View>
          
          <View style={taskCardStyles.dueDateContainer}>
            <MaterialCommunityIcons name="calendar-outline" size={16} color="#666" />
            <Text variant="bodySmall" style={taskCardStyles.dueDateText}>
              Due: {task.dueDate.toLocaleDateString()}
            </Text>
          </View>
          
          <IconButton
            icon="delete"
            size={18}
            onPress={() => onDelete(task.id)}
            style={taskCardStyles.deleteButton}
          />
        </View>
      </Card.Content>
    </Card>
  );
};
