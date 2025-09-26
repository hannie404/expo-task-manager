import { StyleSheet } from 'react-native';

export const mainScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#c8f5e7ff',
  },
  header: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  welcomeText: {
    color: '#000000',
    fontWeight: 'bold',
    fontSize: 24,
    lineHeight: 30,
  },
  welcomeSubtext: {
    color: '#000000',
    fontWeight: 'bold',
    fontSize: 24,
    lineHeight: 30,
  },
  searchInput: {
    backgroundColor: '#f5f5f5',
    marginBottom: 10,
    borderRadius: 16,
  },
  content: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
  },
  progressSection: {
    marginBottom: 30,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    color: '#000000',
    fontWeight: '600',
  },
  progressCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 16,
  },
  progressTitle: {
    color: '#000000',
    fontWeight: '600',
    marginBottom: 4,
  },
  progressSubtitle: {
    color: '#666666',
    marginBottom: 4,
  },
  progressDescription: {
    color: '#666666',
    marginBottom: 15,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#e5e5e5',
    marginBottom: 10,
  },
  progressPercentage: {
    color: '#358866ff',
    fontWeight: 'bold',
    fontSize: 18,
    textAlign: 'right',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyStateText: {
    color: '#000000',
    marginBottom: 8,
  },
  emptyStateSubtext: {
    color: '#666666',
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 20,
    backgroundColor: '#4e9674ff',
  },
});
