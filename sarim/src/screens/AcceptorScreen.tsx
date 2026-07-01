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

const AcceptorScreen = () => {
  const [requestData, setRequestData] = useState({
    patientName: '',
    age: '',
    bloodType: '',
    units: '',
    hospital: '',
    urgency: '',
    contact: '',
  });

  const handleRequest = () => {
    Alert.alert('Request Submitted', 'We will contact you shortly.');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Blood Request</Text>
        <Text style={styles.subtitle}>
          Emergency blood requirement? We're here to help.
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Available Blood Types:</Text>
        <View style={styles.bloodTypesGrid}>
          {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((type) => (
            <View key={type} style={styles.bloodTypeBox}>
              <Text style={styles.bloodTypeText}>{type}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.formTitle}>Blood Request Form</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Patient Name"
          placeholderTextColor="#999"
          value={requestData.patientName}
          onChangeText={(text) => setRequestData({ ...requestData, patientName: text })}
        />

        <TextInput
          style={styles.input}
          placeholder="Age"
          placeholderTextColor="#999"
          keyboardType="numeric"
          value={requestData.age}
          onChangeText={(text) => setRequestData({ ...requestData, age: text })}
        />

        <TextInput
          style={styles.input}
          placeholder="Required Blood Type"
          placeholderTextColor="#999"
          value={requestData.bloodType}
          onChangeText={(text) => setRequestData({ ...requestData, bloodType: text })}
        />

        <TextInput
          style={styles.input}
          placeholder="Units Required"
          placeholderTextColor="#999"
          keyboardType="numeric"
          value={requestData.units}
          onChangeText={(text) => setRequestData({ ...requestData, units: text })}
        />

        <TextInput
          style={styles.input}
          placeholder="Hospital Name"
          placeholderTextColor="#999"
          value={requestData.hospital}
          onChangeText={(text) => setRequestData({ ...requestData, hospital: text })}
        />

        <TextInput
          style={styles.input}
          placeholder="Urgency (Emergency/Regular)"
          placeholderTextColor="#999"
          value={requestData.urgency}
          onChangeText={(text) => setRequestData({ ...requestData, urgency: text })}
        />

        <TextInput
          style={styles.input}
          placeholder="Contact Number"
          placeholderTextColor="#999"
          keyboardType="phone-pad"
          value={requestData.contact}
          onChangeText={(text) => setRequestData({ ...requestData, contact: text })}
        />

        <TouchableOpacity 
          style={[styles.button, styles.emergencyButton]} 
          onPress={handleRequest}
        >
          <Text style={styles.buttonText}>Submit Blood Request</Text>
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
    marginBottom: 15,
  },
  bloodTypesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  bloodTypeBox: {
    width: '23%',
    aspectRatio: 1,
    backgroundColor: colors.primary,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  bloodTypeText: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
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
  emergencyButton: {
    backgroundColor: '#FF4444',
  },
  buttonText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default AcceptorScreen;
