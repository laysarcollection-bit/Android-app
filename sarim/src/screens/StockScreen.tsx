import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import colors from '../theme/colors';

const StockScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Blood Stock</Text>
      <Text style={styles.text}>Check availability of blood types in your stock.</Text>
    </ScrollView>
  );
};

export default StockScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 10,
  },
  text: {
    color: colors.text,
    fontSize: 16,
  },
});
