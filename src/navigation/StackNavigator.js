import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DrawerNavigator from './DrawerNavigator';
import EventDetailsScreen from '../screens/EventDetailsScreen';
import { LoginScreen, SignupScreen, CodeScreen } from '../screens/AuthScreens';
import { SCREENS } from '../constants/screens';
import { COLORS } from '../constants/theme';

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTitleAlign: 'center',
        headerTintColor: COLORS.primary,
        headerStyle: { backgroundColor: COLORS.bg },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: COLORS.screen },
      }}
    >
      <Stack.Screen name={SCREENS.DRAWER_ROOT} component={DrawerNavigator} options={{ headerShown: false }} />
      <Stack.Screen name={SCREENS.EVENT_DETAILS} component={EventDetailsScreen} options={{ title: 'API event details' }} />
      <Stack.Screen name={SCREENS.LOGIN} component={LoginScreen} options={{ title: 'Login' }} />
      <Stack.Screen name={SCREENS.SIGNUP} component={SignupScreen} options={{ title: 'Sign up' }} />
      <Stack.Screen name={SCREENS.CODE} component={CodeScreen} options={{ title: 'Confirmation' }} />
    </Stack.Navigator>
  );
}
