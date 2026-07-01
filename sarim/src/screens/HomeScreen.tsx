import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from 'react-native';
import auth from '@react-native-firebase/auth';
import colors from '../theme/colors';

const { width } = Dimensions.get('window');

const sampleData = [
  { id: '1', name: 'Ali', age: 20, gender: 'Male', blood: 'A+', status: 'Available' },
  { id: '2', name: 'Sara', age: 22, gender: 'Female', blood: 'O-', status: 'Accepted' },
  { id: '3', name: 'Usman', age: 28, gender: 'Male', blood: 'B+', status: 'Pending' },
];

const HomeScreen = ({ navigation }: any) => {
  const [activeTab, setActiveTab] = useState<'donors' | 'patients'>('donors');
  const [userName, setUserName] = useState('User');

  useEffect(() => {
    const currentUser = auth().currentUser;
    if (currentUser?.displayName) {
      setUserName(currentUser.displayName);
    } else if (currentUser?.email) {
      const nameFromEmail = currentUser.email.split('@')[0];
      setUserName(nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1));
    }
  }, []);


  return (
    <ScrollView style={styles.container}>
      {/* Top Greeting */}
      <View style={styles.topBar}>
        <View>
          <Text style={styles.greeting}>Hello, {userName} 👋</Text>
          <Text style={styles.subtitle}>Donate Blood, Save Lives</Text>
        </View>
        <Image
          source={require('../assets/avator.png')}
          style={styles.avatar}
        />
      </View>

      {/* Horizontal Slider */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.slider}>
        <Image source={require('../assets/slide1.png')} style={styles.sliderImage} />
        <Image source={require('../assets/slide2.jpg')} style={styles.sliderImage} />
      </ScrollView>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity onPress={() => setActiveTab('donors')}>
          <Text style={[styles.tab, activeTab === 'donors' && styles.activeTab]}>Donors</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setActiveTab('patients')}>
          <Text style={[styles.tab, activeTab === 'patients' && styles.activeTab]}>Patients</Text>
        </TouchableOpacity>
      </View>

      {/* Card List */}
      <FlatList
        data={sampleData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.age} years old {item.gender}</Text>
            <Text style={styles.cardText}>Blood Type: {item.blood}</Text>
            <Text style={styles.cardText}>Status: {item.status}</Text>
          </View>
        )}
        scrollEnabled={false}
      />

      {/* Feature Button Grid (like YouTube bottom) */}
      <View style={styles.featureGrid}>
        <TouchableOpacity style={styles.gridButton} onPress={() => navigation.navigate('Donor')}>
  <Image source={require('../assets/icons/accp.jpg')} style={styles.gridIcon} />
  <Text style={styles.gridText}>Donor</Text>
</TouchableOpacity>
<TouchableOpacity style={styles.gridButton} onPress={() => navigation.navigate('Acceptor')}>
  <Image source={require('../assets/icons/donor.jpg')} style={styles.gridIcon} />
  <Text style={styles.gridText}>Acceptor</Text>
</TouchableOpacity>
<TouchableOpacity style={styles.gridButton} onPress={() => navigation.navigate('Stock')}>
  <Image source={require('../assets/icons/stock.jpg')} style={styles.gridIcon} />
  <Text style={styles.gridText}>Stock</Text>
</TouchableOpacity>
<TouchableOpacity style={styles.gridButton} onPress={() => navigation.navigate('History')}>
  <Image source={require('../assets/icons/history.jpg')} style={styles.gridIcon} />
  <Text style={styles.gridText}>History</Text>
</TouchableOpacity>
<TouchableOpacity style={styles.gridButton} onPress={() => navigation.navigate('Events')}>
  <Image source={require('../assets/icons/event.jpg')} style={styles.gridIcon} />
  <Text style={styles.gridText}>Events</Text>
</TouchableOpacity>
<TouchableOpacity style={styles.gridButton} onPress={() => navigation.navigate('Profile')}>
  <Image source={require('../assets/avator.png')} style={styles.gridIcon} />
  <Text style={styles.gridText}>Profile</Text>
</TouchableOpacity>

      </View>
    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 20,
  },
  greeting: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
  },
  subtitle: {
    color: '#999',
    fontSize: 14,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 22,
  },
  slider: {
    marginBottom: 20,
  },
  sliderImage: {
    width: width * 0.8,
    height: 150,
    borderRadius: 12,
    marginRight: 10,
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  tab: {
    fontSize: 16,
    color: '#aaa',
  },
  activeTab: {
    color: colors.primary,
    fontWeight: 'bold',
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
  },
  card: {
    backgroundColor: '#1E1E1E',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },
  cardTitle: {
    color: colors.primary,
    fontSize: 18,
    marginBottom: 5,
  },
  cardText: {
    color: colors.text,
    fontSize: 14,
  },
  featureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginVertical: 30,
  },
  gridButton: {
    width: '30%',
    alignItems: 'center',
    marginBottom: 20,
  },
  gridIcon: {
    width: 50,
    height: 50,
    marginBottom: 8,
    resizeMode: 'contain',
  },
  gridText: {
    color: colors.text,
    fontSize: 14,
    textAlign: 'center',
  },
});
