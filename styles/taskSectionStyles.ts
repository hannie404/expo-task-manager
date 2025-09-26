import { StyleSheet } from 'react-native';

export const taskSectionStyles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  title: {
    fontWeight: '600',
    marginLeft: 8,
  },
  count: {
    marginLeft: 8,
    color: '#666666',
    fontWeight: '500',
  },
});
