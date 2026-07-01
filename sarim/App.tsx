import React, { useEffect, useState } from 'react';
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AppNavigator from './src/navigation/AppNavigator';
import AuthNavigator from './src/navigation/AuthNavigator';
import SplashScreen from './src/screens/SplashScreen';

const Stack = createNativeStackNavigator();

const App = () => {
  const [user, setUser] = useState<FirebaseAuthTypes.User | null>(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    // Add a delay to show splash screen for at least 2 seconds
    const timer = setTimeout(() => {
      const unsubscribe = auth().onAuthStateChanged((user) => {
        setUser(user);
        setInitializing(false);
      });
      return unsubscribe;
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {initializing ? (
          // Show SplashScreen while initializing
          <Stack.Screen name="Splash" component={SplashScreen} />
        ) : (
          // Show either AppNavigator or AuthNavigator based on auth state
          <Stack.Screen name="Root" component={user ? AppNavigator : AuthNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
