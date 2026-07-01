import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import colors from '../theme/colors';

// Sample data - replace with real data from your backend
const historyData = [
  {
    id: '1',
    type: 'donation',
    date: '2024-03-15',
    bloodType: 'A+',
    location: 'City Hospital',
    status: 'Completed',
  },
  {
    id: '2',
    type: 'request',
    date: '2024-03-10',
    bloodType: 'B-',
    location: 'Medical Center',
    status: 'Fulfilled',
  },
  {
    id: '3',
    type: 'donation',
    date: '2024-02-28',
    bloodType: 'O+',
    location: 'Blood Bank',
    status: 'Completed',
  },
  {
    id: '4',
    type: 'request',
    date: '2024-02-15',
    bloodType: 'AB+',
    location: 'General Hospital',
    status: 'Cancelled',
  },
];

const HistoryScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>History</Text>
        <Text style={styles.subtitle}>Your blood donation journey</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>8</Text>
          <Text style={styles.statLabel}>Total Donations</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>3</Text>
          <Text style={styles.statLabel}>Lives Saved</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>2L</Text>
          <Text style={styles.statLabel}>Blood Given</Text>
        </View>
      </View>

      <View style={styles.timeline}>
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        
        {historyData.map((item) => (
          <TouchableOpacity key={item.id} style={styles.timelineItem}>
            <View style={[
              styles.timelineDot,
              { backgroundColor: item.type === 'donation' ? '#4CAF50' : '#FF9800' }
            ]} />
            <View style={styles.timelineContent}>
              <Text style={styles.timelineDate}>{item.date}</Text>
              <Text style={styles.timelineTitle}>
                {item.type === 'donation' ? 'Blood Donation' : 'Blood Request'}
              </Text>
              <Text style={styles.timelineDetails}>
                Blood Type: {item.bloodType} • {item.location}
              </Text>
              <View style={[
                styles.statusBadge,
                { backgroundColor: item.status === 'Completed' || item.status === 'Fulfilled' 
                  ? '#4CAF50' : item.status === 'Cancelled' ? '#F44336' : '#FF9800' }
              ]}>
                <Text style={styles.statusText}>{item.status}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: 20,
    paddingTop: 40,
    backgroundColor: colors.primary,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: colors.text,
    textAlign: 'center',
    marginTop: 10,
    fontStyle: 'italic',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    marginTop: 10,
  },
  statBox: {
    backgroundColor: '#1E1E1E',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    width: '30%',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
  },
  statLabel: {
    fontSize: 12,
    color: colors.text,
    marginTop: 5,
  },
  timeline: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 20,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 25,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginTop: 5,
    marginRight: 15,
  },
  timelineContent: {
    flex: 1,
    backgroundColor: '#1E1E1E',
    padding: 15,
    borderRadius: 10,
  },
  timelineDate: {
    fontSize: 14,
    color: '#888',
    marginBottom: 5,
  },
  timelineTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 5,
  },
  timelineDetails: {
    fontSize: 14,
    color: '#888',
    marginBottom: 10,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  statusText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default HistoryScreen;
