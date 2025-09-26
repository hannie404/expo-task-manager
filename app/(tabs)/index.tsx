import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Card, FAB, ProgressBar, Text, TextInput } from 'react-native-paper';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { CreateTaskModal } from '../../components/CreateTaskModal';
import { TaskSection } from '../../components/TaskSection';
import { useTaskManager } from '../../hooks/useTaskManager';
import { mainScreenStyles } from '../../styles/mainScreenStyles';

/**
 * Main Task Manager Screen Component
 * Provides comprehensive task management functionality using modular architecture
 */
export default function TaskManagerScreen() {
  const [showCreateTask, setShowCreateTask] = useState(false);
  
  const {
    tasks,
    searchQuery,
    setSearchQuery,
    addTask,
    toggleTaskCompletion,
    deleteTask,
    filteredTasks,
    completedTasks,
    incompleteTasks,
    dueTasks,
    todaysTasks,
    upcomingTasks,
    progressPercentage,
  } = useTaskManager();

  /**
   * Renders the progress tracking card
   */
  const renderProgressCard = () => (
    <Card style={mainScreenStyles.progressCard}>
      <Card.Content>
        <Text variant="titleMedium" style={mainScreenStyles.progressTitle}>
          Daily Task
        </Text>
        <Text variant="bodyMedium" style={mainScreenStyles.progressSubtitle}>
          {completedTasks.length}/{tasks.length} Task Completed
        </Text>
        <Text variant="bodySmall" style={mainScreenStyles.progressDescription}>
          {tasks.length === 0 ? 'Create your first task!' : 'You are almost done go ahead'}
        </Text>
        <ProgressBar
          progress={tasks.length > 0 ? completedTasks.length / tasks.length : 0}
          color="#4e9674ff"
          style={mainScreenStyles.progressBar}
        />
        <Text style={mainScreenStyles.progressPercentage}>
          {progressPercentage}%
        </Text>
      </Card.Content>
    </Card>
  );

  /**
   * Renders empty state message
   */
  const renderEmptyState = () => (
    <View style={mainScreenStyles.emptyState}>
      <Text variant="titleMedium" style={mainScreenStyles.emptyStateText}>
        {searchQuery ? 'No tasks found' : 'No tasks yet'}
      </Text>
      <Text variant="bodyMedium" style={mainScreenStyles.emptyStateSubtext}>
        {searchQuery ? 'Try searching with different keywords' : 'Create your first task to get started'}
      </Text>
    </View>
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={mainScreenStyles.container}>
        {/* Header */}
        <View style={mainScreenStyles.header}>
          <View style={mainScreenStyles.headerTop}>
            <View>
              <Text variant="headlineMedium" style={mainScreenStyles.welcomeText}>
                You have got {incompleteTasks.length} tasks
              </Text>
              <Text variant="headlineMedium" style={mainScreenStyles.welcomeSubtext}>
                today to complete ⚡
              </Text>
            </View>
          </View>

          {/* Search Bar */}
          <TextInput
            mode="outlined"
            placeholder="Search Task Here"
            value={searchQuery}
            onChangeText={setSearchQuery}
            left={<TextInput.Icon icon="magnify" />}
            style={mainScreenStyles.searchInput}
            textColor="#000000"
            theme={{
              colors: {
                onSurfaceVariant: '#666666',
                outline: '#cccccc',
                primary: '#4e9674ff',
              }
            }}
          />
        </View>

        <ScrollView style={mainScreenStyles.content} showsVerticalScrollIndicator={false}>
          {/* Progress Section */}
          <View style={mainScreenStyles.progressSection}>
            <View style={mainScreenStyles.progressHeader}>
              <Text variant="titleLarge" style={mainScreenStyles.sectionTitle}>
                Progress
              </Text>
            </View>
            {renderProgressCard()}
          </View>

          {/* Date-based Task Sections */}
          <TaskSection
            title="Overdue Tasks"
            tasks={dueTasks}
            iconName="alert-circle-outline"
            color="#ff6b6b"
            onTaskToggle={toggleTaskCompletion}
            onTaskDelete={deleteTask}
          />
          
          <TaskSection
            title="Today's Tasks"
            tasks={todaysTasks}
            iconName="calendar-today"
            color="#4e9674ff"
            onTaskToggle={toggleTaskCompletion}
            onTaskDelete={deleteTask}
          />
          
          <TaskSection
            title="Upcoming Tasks"
            tasks={upcomingTasks}
            iconName="calendar-clock"
            color="#666666"
            onTaskToggle={toggleTaskCompletion}
            onTaskDelete={deleteTask}
          />

          {/* Empty State */}
          {(tasks.length === 0 || (filteredTasks.length === 0 && searchQuery)) && renderEmptyState()}
        </ScrollView>

        {/* Create Task Modal */}
        <CreateTaskModal
          visible={showCreateTask}
          onClose={() => setShowCreateTask(false)}
          onSubmit={addTask}
        />

        {/* Floating Action Button */}
        <FAB
          icon="plus"
          style={mainScreenStyles.fab}
          onPress={() => setShowCreateTask(true)}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
