import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import FriendsScreen from '../screens/FriendsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { SCREENS } from '../constants/screens';
import { COLORS } from '../constants/theme';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.muted,
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          minHeight: 72,
          paddingBottom: 12,
          paddingTop: 8,
          borderTopColor: COLORS.border,
          backgroundColor: COLORS.bg,
        },
        tabBarLabelStyle: {
          fontWeight: '800',
        },
        tabBarIcon: ({ color, size }) => {
          const icons = {
            [SCREENS.HOME]: 'home-outline',
            [SCREENS.FRIENDS]: 'people-outline',
            [SCREENS.SETTINGS]: 'settings-outline',
          };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name={SCREENS.HOME} component={HomeScreen} options={{ title: 'Home' }} />
      <Tab.Screen name={SCREENS.FRIENDS} component={FriendsScreen} />
      <Tab.Screen name={SCREENS.SETTINGS} component={SettingsScreen} />
    </Tab.Navigator>
  );
}
