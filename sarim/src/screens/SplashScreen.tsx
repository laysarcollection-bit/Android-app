import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import * as Animatable from 'react-native-animatable';
import colors from '../theme/colors';

const SplashScreen = () => {
  return (
    <View style={styles.container}>
      {/* Header with small logo + app name */}
      <View style={styles.header}>
        <Image
          source={require('../assets/logo1.png')}
          style={styles.smallLogo}
        />
        <Text style={styles.appName}>Blood Bond</Text>
      </View>

      {/* Centered animated content */}
      <View style={styles.content}>
        <Animatable.View animation="fadeInDown" delay={300} style={styles.imageWrapper}>
          <Image
            source={require('../assets/donate.jpg')}
            style={styles.image}
          />
        </Animatable.View>

        <Animatable.Text animation="fadeInUp" delay={700} style={styles.title}>
          Donate Blood Save Life!
        </Animatable.Text>

        <Animatable.Text animation="fadeInUp" delay={900} style={styles.subtitle}>
          An award-winning digital design. Be a hero, donate and build a beautiful difference.
        </Animatable.Text>

        <Animatable.View animation="fadeInUp" delay={1100}>
          <View style={styles.loadingText}>
            <Text style={styles.loadingDots}>Loading...</Text>
          </View>
        </Animatable.View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  header: {
    position: 'absolute',
    top: 30,
    left: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallLogo: {
    position: 'absolute',
    left: 0,
    top: 8,
    width: 70,
    height: 70,
    resizeMode: 'contain',
  },
  appName: {
    color: colors.primary,
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    top: 25,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 80,
    paddingBottom: 40,
  },
  imageWrapper: {
    backgroundColor: 'white',
    borderRadius: 100,
    padding: 10,
    marginBottom: 30,
  },
  image: {
    width: 180,
    height: 180,
    borderRadius: 90,
    resizeMode: 'cover',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    marginBottom: 30,
    paddingHorizontal: 10,
  },
  loadingText: {
    alignItems: 'center',
    marginTop: 20,
  },
  loadingDots: {
    color: colors.primary,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default SplashScreen;
