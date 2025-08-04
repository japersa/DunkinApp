import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { useTheme } from '../theme';
import { ROUTES, ROUTE_TITLES } from './routes';
import { RootStackParamList } from '../types';

import HomeScreen from '../features/home/';
import DetailScreen from '../features/detail/';
import { ComponentsShowcase } from '../features/components/ComponentsShowcase';

const Tab = createBottomTabNavigator<RootStackParamList>();

export const TabNavigator: React.FC = () => {
  const { theme, isDark } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.borderLight,
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        headerStyle: {
          backgroundColor: theme.colors.surface,
        },
        headerTintColor: theme.colors.text,

      }}
    >
      <Tab.Screen
        name={ROUTES.HOME}
        component={HomeScreen}
        options={{
          title: ROUTE_TITLES[ROUTES.HOME],
          tabBarLabel: 'Inicio',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ color, fontSize: size }}>🏠</Text>
          ),
        }}
      />
      <Tab.Screen
        name={ROUTES.COMPONENTS_SHOWCASE}
        component={ComponentsShowcase}
        options={{
          title: ROUTE_TITLES[ROUTES.COMPONENTS_SHOWCASE],
          tabBarLabel: 'Componentes',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ color, fontSize: size }}>🎨</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}; 