import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'react-native';
import { useTheme } from '../theme';
import { ROUTES, ROUTE_TITLES } from './routes';
import { RootStackParamList } from '../types';

import DetailScreen from '../features/detail/';
import { TabNavigator } from './TabNavigator';
import { fontSize, fontWeight } from '../theme/typography';

const Stack = createStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
  const { theme, isDark } = useTheme();

  return (
    <NavigationContainer>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.background}
      />
      <Stack.Navigator
        initialRouteName={ROUTES.MAIN_TABS}
        screenOptions={{
          headerStyle: {
            backgroundColor: theme.colors.surface,
          },
          headerTintColor: theme.colors.text,
          headerTitleStyle: {
            fontSize: fontSize.xl,
            fontWeight: fontWeight.semibold,
            color: theme.colors.text,
          },
          cardStyle: {
            backgroundColor: theme.colors.background,
          },
        }}
      >
        <Stack.Screen
          name={ROUTES.MAIN_TABS}
          component={TabNavigator}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name={ROUTES.DETAIL}
          component={DetailScreen}
          options={({ route }) => ({
            title: route.params?.title || ROUTE_TITLES[ROUTES.DETAIL],
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}; 