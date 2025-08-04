import React from 'react';
import { View, ViewStyle } from 'react-native';
import { useTheme } from '../../theme';
import { CardProps } from '../../types';

export const Card: React.FC<CardProps> = ({
  children,
  padding = 'medium',
  shadow = 'none',
  borderRadius = 'medium',
  testID,
  accessibilityLabel,
}) => {
  const { theme } = useTheme();

  const getPaddingStyle = (): ViewStyle => {
    const paddingStyles: Record<string, ViewStyle> = {
      none: {},
      small: {
        padding: theme.spacing.sm,
      },
      medium: {
        padding: theme.spacing.md,
      },
      large: {
        padding: theme.spacing.lg,
      },
    };
    return paddingStyles[padding];
  };

  const getShadowStyle = (): ViewStyle => {
    if (shadow === 'none') return {};
    const shadowMap = {
      'small': theme.shadows.sm,
      'medium': theme.shadows.md,
      'large': theme.shadows.lg,
    };
    return shadowMap[shadow] || {};
  };

  const getBorderRadiusStyle = (): ViewStyle => {
    const borderRadiusStyles: Record<string, ViewStyle> = {
      none: {},
      small: {
        borderRadius: theme.borderRadius.sm,
      },
      medium: {
        borderRadius: theme.borderRadius.md,
      },
      large: {
        borderRadius: theme.borderRadius.lg,
      },
    };
    return borderRadiusStyles[borderRadius];
  };

  const cardStyle: ViewStyle = {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
    ...getPaddingStyle(),
    ...getShadowStyle(),
    ...getBorderRadiusStyle(),
  };

  return (
    <View
      style={cardStyle}
      testID={testID}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="none"
    >
      {children}
    </View>
  );
}; 