import DateTimePicker from '@react-native-community/datetimepicker';
import React, { useState } from 'react';
import { Platform, ScrollView, TouchableOpacity, View } from 'react-native';
import {
  Button,
  Chip,
  IconButton,
  Portal,
  Surface,
  Text,
  TextInput,
} from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { createTaskModalStyles } from '../styles/createTaskModalStyles';
import { CreateTaskModalProps, Priority, Task } from '../types';
import { formatDate, getDateSubText, getPriorityColor } from '../utils/taskUtils';

/**
 * CreateTaskModal component for creating new tasks
 * @param props - CreateTaskModal component props
 * @returns JSX element representing the task creation modal
 */
export const CreateTaskModal: React.FC<CreateTaskModalProps> = ({
  visible,
  onClose,
  onSubmit,
}) => {
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [selectedPriority, setSelectedPriority] = useState<Priority>('Medium');
  const [startTime, setStartTime] = useState(new Date());
  const [endTime, setEndTime] = useState(new Date());
  const [dueDate, setDueDate] = useState(new Date());
  const [showStartTimePicker, setShowStartTimePicker] = useState(false);
  const [showEndTimePicker, setShowEndTimePicker] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const resetForm = () => {
    setTaskTitle('');
    setTaskDescription('');
    setSelectedPriority('Medium');
    setStartTime(new Date());
    setEndTime(new Date());
    setDueDate(new Date());
  };

  const handleSubmit = () => {
    if (taskTitle.trim() === '') {
      return;
    }

    const taskData: Omit<Task, 'id' | 'createdAt'> = {
      title: taskTitle.trim(),
      description: taskDescription.trim(),
      completed: false,
      priority: selectedPriority,
      startTime,
      endTime,
      dueDate,
    };

    onSubmit(taskData);
    resetForm();
    onClose();
  };

  const onStartTimeChange = (event: any, selectedTime?: Date) => {
    setShowStartTimePicker(Platform.OS === 'ios');
    if (selectedTime) {
      setStartTime(selectedTime);
    }
  };

  const onEndTimeChange = (event: any, selectedTime?: Date) => {
    setShowEndTimePicker(Platform.OS === 'ios');
    if (selectedTime) {
      setEndTime(selectedTime);
    }
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setDueDate(selectedDate);
    }
  };

  if (!visible) return null;

  return (
    <Portal>
      <Surface style={createTaskModalStyles.container}>
        <View style={createTaskModalStyles.content}>
          <View style={createTaskModalStyles.header}>
            <Text variant="headlineSmall" style={createTaskModalStyles.title}>
              Create new task
            </Text>
            <IconButton icon="close" onPress={onClose} />
          </View>

          <ScrollView style={createTaskModalStyles.body}>
            <TextInput
              mode="outlined"
              label="Name"
              value={taskTitle}
              onChangeText={setTaskTitle}
              style={createTaskModalStyles.input}
              textColor="#000000"
              theme={{
                colors: {
                  onSurfaceVariant: '#000000',
                  outline: '#4e9674ff',
                  primary: '#4e9674ff',
                }
              }}
            />

            <TextInput
              mode="outlined"
              label="Description"
              value={taskDescription}
              onChangeText={setTaskDescription}
              multiline
              numberOfLines={3}
              style={createTaskModalStyles.input}
              textColor="#000000"
              theme={{
                colors: {
                  onSurfaceVariant: '#000000',
                  outline: '#4e9674ff',
                  primary: '#4e9674ff',
                }
              }}
            />

            <View style={createTaskModalStyles.datePickerSection}>
              <Text variant="bodyMedium" style={createTaskModalStyles.sectionLabel}>
                Due Date
              </Text>
              <TouchableOpacity
                style={createTaskModalStyles.datePickerCard}
                onPress={() => setShowDatePicker(true)}
                activeOpacity={0.7}
              >
                <View style={createTaskModalStyles.datePickerContent}>
                  <View style={createTaskModalStyles.dateIconContainer}>
                    <MaterialCommunityIcons 
                      name="calendar-month" 
                      size={24} 
                      color="#4e9674ff" 
                    />
                  </View>
                  <View style={createTaskModalStyles.dateTextContainer}>
                    <Text style={createTaskModalStyles.dateDisplayText}>
                      {formatDate(dueDate)}
                    </Text>
                    <Text style={createTaskModalStyles.dateSubText}>
                      {getDateSubText(dueDate)}
                    </Text>
                  </View>
                  <MaterialCommunityIcons 
                    name="chevron-right" 
                    size={20} 
                    color="#4e9674ff" 
                  />
                </View>
              </TouchableOpacity>
              {showDatePicker && (
                <DateTimePicker
                  value={dueDate}
                  mode="date"
                  display="default"
                  onChange={onDateChange}
                />
              )}
            </View>

            <View style={createTaskModalStyles.timeRow}>
              <View style={createTaskModalStyles.timeInputContainer}>
                <Text variant="bodyMedium" style={createTaskModalStyles.timeLabel}>
                  Start Time
                </Text>
                <Button
                  mode="outlined"
                  onPress={() => setShowStartTimePicker(true)}
                  style={createTaskModalStyles.timeButton}
                  textColor="#000000"
                >
                  {startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </Button>
                {showStartTimePicker && (
                  <DateTimePicker
                    value={startTime}
                    mode="time"
                    is24Hour={false}
                    display="default"
                    onChange={onStartTimeChange}
                  />
                )}
              </View>
              <View style={createTaskModalStyles.timeInputContainer}>
                <Text variant="bodyMedium" style={createTaskModalStyles.timeLabel}>
                  End Time
                </Text>
                <Button
                  mode="outlined"
                  onPress={() => setShowEndTimePicker(true)}
                  style={createTaskModalStyles.timeButton}
                  textColor="#000000"
                >
                  {endTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </Button>
                {showEndTimePicker && (
                  <DateTimePicker
                    value={endTime}
                    mode="time"
                    is24Hour={false}
                    display="default"
                    onChange={onEndTimeChange}
                  />
                )}
              </View>
            </View>

            <Text variant="bodyMedium" style={createTaskModalStyles.sectionLabel}>
              Priority
            </Text>
            <View style={createTaskModalStyles.priorityContainer}>
              {(['High', 'Medium', 'Low'] as const).map((priority) => (
                <Chip
                  key={priority}
                  mode={selectedPriority === priority ? 'flat' : 'outlined'}
                  selected={selectedPriority === priority}
                  onPress={() => setSelectedPriority(priority)}
                  style={[
                    createTaskModalStyles.priorityChip,
                    selectedPriority === priority && { 
                      backgroundColor: getPriorityColor(priority) 
                    }
                  ]}
                  textStyle={
                    selectedPriority === priority 
                      ? { color: 'white' } 
                      : { color: '#000000' }
                  }
                >
                  {priority}
                </Chip>
              ))}
            </View>

            <Button
              mode="contained"
              onPress={handleSubmit}
              style={createTaskModalStyles.createButton}
              disabled={!taskTitle.trim()}
            >
              Create Task
            </Button>
          </ScrollView>
        </View>
      </Surface>
    </Portal>
  );
};
