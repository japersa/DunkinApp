import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import { ThemeProvider } from '../theme';
import { AppNavigator } from '../navigation/AppNavigator';

export const AppWrapper: React.FC = () => {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <AppNavigator />
      </ThemeProvider>
    </Provider>
  );
}; 