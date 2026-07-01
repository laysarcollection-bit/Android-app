import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import colors from '../theme/colors';

const DonorScreen = () => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    bloodType: '',
    weight: '',
    lastDonation: '',
    phone: '',
  });

  const handleSubmit = () => {
    // Here you would typically send this to your backend
    Alert.alert('Success', 'Thank you for registering as a donor!');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Blood Donation</Text>
        <Text style={styles.subtitle}>
          "The gift of blood is a gift to someone's life"
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Requirements for Blood Donation:</Text>
        <Text style={styles.infoText}>• Must be between 18-65 years old</Text>
        <Text style={styles.infoText}>• Weight should be above 50kg</Text>
        <Text style={styles.infoText}>• Must be in good health condition</Text>
        <Text style={styles.infoText}>• No blood donation in last 3 months</Text>
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.formTitle}>Donor Registration</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Full Name"
          placeholderTextColor="#999"
          value={formData.name}
          onChangeText={(text) => setFormData({ ...formData, name: text })}
        />

        <TextInput
          style={styles.input}
          placeholder="Age"
          placeholderTextColor="#999"
          keyboardType="numeric"
          value={formData.age}
          onChangeText={(text) => setFormData({ ...formData, age: text })}
        />

        <TextInput
          style={styles.input}
          placeholder="Blood Type (e.g., A+, B-, O+)"
          placeholderTextColor="#999"
          value={formData.bloodType}
          onChangeText={(text) => setFormData({ ...formData, bloodType: text })}
        />

        <TextInput
          style={styles.input}
          placeholder="Weight (kg)"
          placeholderTextColor="#999"
          keyboardType="numeric"
          value={formData.weight}
          onChangeText={(text) => setFormData({ ...formData, weight: text })}
        />

        <TextInput
          style={styles.input}
          placeholder="Last Donation Date (if any)"
          placeholderTextColor="#999"
          value={formData.lastDonation}
          onChangeText={(text) => setFormData({ ...formData, lastDonation: text })}
        />

        <TextInput
          style={styles.input}
          placeholder="Phone Number"
          placeholderTextColor="#999"
          keyboardType="phone-pad"
          value={formData.phone}
          onChangeText={(text) => setFormData({ ...formData, phone: text })}
        />

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Register as Donor</Text>
        </TouchableOpacity>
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
  infoCard: {
    backgroundColor: '#1E1E1E',
    margin: 20,
    padding: 20,
    borderRadius: 15,
    elevation: 3,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 10,
  },
  infoText: {
    color: colors.text,
    fontSize: 14,
    marginBottom: 8,
  },
  formContainer: {
    padding: 20,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#1E1E1E',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    color: colors.text,
    fontSize: 16,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default DonorScreen;
