import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import colors from '../theme/colors';

// Sample events data - replace with real data from your backend
const eventsData = [
  {
    id: '1',
    title: 'World Blood Donor Day',
    date: '2024-06-14',
    time: '9:00 AM - 5:00 PM',
    location: 'City Convention Center',
    // ,image: require('../assets/event.jpg')
    description: 'Join us for World Blood Donor Day. Your donation can save up to 3 lives!',
    participants: 120,
  },
  {
    id: '2',
    title: 'Emergency Blood Drive',
    date: '2024-04-01',
    time: '10:00 AM - 4:00 PM',
    location: 'Central Hospital',
    // image: require('../assets/event.jpg'),
    description: 'Urgent blood drive to replenish our blood bank supplies.',
    participants: 45,
  },
  {
    id: '3',
    title: 'Community Blood Camp',
    date: '2024-04-15',
    time: '8:00 AM - 6:00 PM',
    location: 'Community Center',
    // image: require('../assets/event.jpg'),
    description: 'Regular blood donation camp organized by the local community.',
    participants: 75,
  },
];

const EventsScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Blood Donation Events</Text>
        <Text style={styles.subtitle}>Join us in saving lives</Text>
      </View>

      <View style={styles.upcomingContainer}>
        <Text style={styles.sectionTitle}>Upcoming Events</Text>
        
        {eventsData.map((event) => (
          <TouchableOpacity key={event.id} style={styles.eventCard}>
            {/* <Image source={event.image} style={styles.eventImage} /> */}
            
            <View style={styles.eventContent}>
              <View style={styles.dateBox}>
                <Text style={styles.dateText}>
                  {new Date(event.date).toLocaleDateString('en-US', { 
                    month: 'short',
                    day: 'numeric'
                  })}
                </Text>
              </View>
              
              <Text style={styles.eventTitle}>{event.title}</Text>
              
              <View style={styles.eventDetails}>
                <Text style={styles.eventTime}>⏰ {event.time}</Text>
                <Text style={styles.eventLocation}>📍 {event.location}</Text>
              </View>
              
              <Text style={styles.eventDescription}>{event.description}</Text>
              
              <View style={styles.participantsContainer}>
                <Text style={styles.participantsText}>
                  {event.participants} people are participating
                </Text>
              </View>
              
              <TouchableOpacity style={styles.joinButton}>
                <Text style={styles.joinButtonText}>Join Event</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>15</Text>
          <Text style={styles.statLabel}>Active Events</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>500+</Text>
          <Text style={styles.statLabel}>Participants</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>1000+</Text>
          <Text style={styles.statLabel}>Lives Saved</Text>
        </View>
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
  upcomingContainer: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 20,
  },
  eventCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 15,
    marginBottom: 20,
    overflow: 'hidden',
  },
  eventImage: {
    width: '100%',
    height: 150,
    resizeMode: 'cover',
  },
  eventContent: {
    padding: 15,
  },
  dateBox: {
    position: 'absolute',
    top: -30,
    right: 15,
    backgroundColor: colors.primary,
    padding: 10,
    borderRadius: 10,
    elevation: 5,
  },
  dateText: {
    color: colors.text,
    fontWeight: 'bold',
    fontSize: 16,
  },
  eventTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 10,
  },
  eventDetails: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  eventTime: {
    color: '#888',
    marginRight: 15,
  },
  eventLocation: {
    color: '#888',
  },
  eventDescription: {
    color: '#888',
    marginBottom: 15,
    lineHeight: 20,
  },
  participantsContainer: {
    backgroundColor: '#2A2A2A',
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
  },
  participantsText: {
    color: '#888',
    textAlign: 'center',
  },
  joinButton: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  joinButtonText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    backgroundColor: '#1E1E1E',
    margin: 20,
    borderRadius: 15,
  },
  statBox: {
    alignItems: 'center',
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
});

export default EventsScreen;
