import React from 'react';

export interface BaseComponentProps {
  testID?: string;
  accessibilityLabel?: string;
}

export interface ButtonProps extends BaseComponentProps {
  title?: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'default' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
}

export interface CardProps extends BaseComponentProps {
  children: React.ReactNode;
  padding?: 'none' | 'small' | 'medium' | 'large';
  shadow?: 'none' | 'small' | 'medium' | 'large';
  borderRadius?: 'none' | 'small' | 'medium' | 'large';
} 