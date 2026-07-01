import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import DonorScreen from '../screens/DonorScreen';
import AcceptorScreen from '../screens/AcceptorScreen';
import StockScreen from '../screens/StockScreen';
import HistoryScreen from '../screens/HistoryScreen';
import EventsScreen from '../screens/EventsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import Ionicons from 'react-native-vector-icons/Ionicons';
import colors from '../theme/colors';

const Tab = createBottomTabNavigator();

const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarStyle: { backgroundColor: colors.background },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: '#888',
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName = 'home';
          switch (route.name) {
            case 'Donor':
              iconName = 'water';
              break;
            case 'Acceptor':
              iconName = 'person-add';
              break;
            case 'Stock':
              iconName = 'albums';
              break;
            case 'History':
              iconName = 'time';
              break;
            case 'Events':
              iconName = 'calendar';
              break;
            case 'Profile':
              iconName = 'person-circle';
              break;
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Donor" component={DonorScreen} />
      <Tab.Screen name="Acceptor" component={AcceptorScreen} />
      <Tab.Screen name="Stock" component={StockScreen} />
      <Tab.Screen name="History" component={HistoryScreen} />
      <Tab.Screen name="Events" component={EventsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default MainTabs;
