import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { useTheme } from '../theme';
import { ROUTES, ROUTE_TITLES } from './routes';
import { RootStackParamList } from '../types';

import HomeScreen from '../features/home/';
import { ComponentsShowcase } from '../features/components/ComponentsShowcase';

const Tab = createBottomTabNavigator<RootStackParamList>();

const HomeTabBarIcon = ({ color, size }: { color: string; size: number }) => (
  <Text style={{ color, fontSize: size }}>🏠</Text>
);

const ComponentsShowcaseTabBarIcon = ({ color, size }: { color: string; size: number }) => (
  <Text style={{ color, fontSize: size }}>🎨</Text>
);

export const TabNavigator: React.FC = () => {
  const { theme } = useTheme();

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
          tabBarIcon: HomeTabBarIcon,
        }}
      />
      <Tab.Screen
        name={ROUTES.COMPONENTS_SHOWCASE}
        component={ComponentsShowcase}
        options={{
          title: ROUTE_TITLES[ROUTES.COMPONENTS_SHOWCASE],
          tabBarLabel: 'Componentes',
          tabBarIcon: ComponentsShowcaseTabBarIcon,
        }}
      />
    </Tab.Navigator>
  );
}; 