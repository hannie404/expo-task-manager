import { StyleSheet } from 'react-native';

export const createTaskModalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  content: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  title: {
    color: '#000000',
    fontWeight: 'bold',
  },
  body: {
    padding: 20,
  },
  input: {
    backgroundColor: '#f5f5f5',
    marginBottom: 16,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  timeInputContainer: {
    flex: 0.48,
  },
  timeLabel: {
    color: '#000000',
    marginBottom: 8,
    fontWeight: '500',
  },
  timeButton: {
    backgroundColor: '#f5f5f5',
    borderColor: '#cccccc',
  },
  sectionLabel: {
    color: '#000000',
    marginBottom: 12,
    fontWeight: '500',
  },
  priorityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  priorityChip: {
    flex: 0.3,
    borderRadius: 8,
  },
  createButton: {
    backgroundColor: '#4e9674ff',
    borderRadius: 12,
    paddingVertical: 8,
  },
  // Enhanced Date Picker Styles
  datePickerSection: {
    marginBottom: 20,
  },
  datePickerCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  datePickerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dateIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(120, 245, 193, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  dateTextContainer: {
    flex: 1,
  },
  dateDisplayText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  dateSubText: {
    fontSize: 12,
    color: '#4e9674ff',
    fontWeight: '500',
  },
});
