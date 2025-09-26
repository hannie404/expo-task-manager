import { StyleSheet } from 'react-native';

export const taskCardStyles = StyleSheet.create({
  card: {
    backgroundColor: '#fafafa',
    borderRadius: 16,
    marginBottom: 12,
    borderColor: '#e5e5e5',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  completedCard: {
    opacity: 0.7,
    borderColor: '#4e9674ff',
    borderWidth: 1,
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  priorityIndicator: {
    width: 4,
    height: 20,
    borderRadius: 2,
    marginRight: 12,
  },
  taskInfo: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    color: '#000000',
    fontWeight: '600',
  },
  description: {
    color: '#666666',
    fontSize: 14,
    lineHeight: 18,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginLeft: 16,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  timeText: {
    color: '#666666',
    marginLeft: 6,
  },
  dueDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
  dueDateText: {
    marginLeft: 4,
    color: '#666666',
    fontSize: 12,
  },
  deleteButton: {
    margin: 0,
  },
  completedText: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },
});
