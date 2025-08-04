import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  View,
} from 'react-native';
import { useTheme } from '../../theme';
import { ButtonProps } from '../../types';

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  icon,
  testID,
  accessibilityLabel,
}) => {
  const { theme } = useTheme();

  const getButtonStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
    };

    const borderRadius = variant === 'ghost' ? theme.borderRadius.full : theme.borderRadius.lg;
    baseStyle.borderRadius = borderRadius;

    const sizeStyles: Record<string, ViewStyle> = {
      small: {
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.sm,
        minHeight: 36,
        ...(icon && !title ? { width: 36 } : {}),
      },
      medium: {
        paddingHorizontal: theme.spacing.lg,
        paddingVertical: theme.spacing.md,
        minHeight: 48,
        ...(icon && !title ? { width: 44 } : {}),
      },
      large: {
        paddingHorizontal: theme.spacing.xl,
        paddingVertical: theme.spacing.lg,
        minHeight: 56,
        ...(icon && !title ? { width: 56 } : {}),
      },
    };

    const variantStyles: Record<string, ViewStyle> = {
      primary: {
        backgroundColor: disabled ? theme.colors.textTertiary : theme.colors.primary,
        shadowColor: theme.colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: disabled ? 0 : 0.3,
        shadowRadius: 8,
        elevation: disabled ? 0 : 4,
      },
      secondary: {
        backgroundColor: disabled ? theme.colors.textTertiary : theme.colors.secondary,
        borderWidth: 1,
        borderColor: disabled ? theme.colors.textTertiary : theme.colors.secondary,
        shadowColor: theme.colors.secondary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: disabled ? 0 : 0.2,
        shadowRadius: 4,
        elevation: disabled ? 0 : 2,
      },
      default: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: disabled ? theme.colors.textTertiary : theme.colors.textSecondary,
      },
      outline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: disabled ? theme.colors.textTertiary : theme.colors.primary,
      },
      ghost: {
        backgroundColor: 'transparent',
      },
    };

    return {
      ...baseStyle,
      ...sizeStyles[size],
      ...variantStyles[variant],
    };
  };

  const getTextStyle = (): TextStyle => {
    const baseStyle: TextStyle = {
      ...theme.textStyles.labelLarge,
      textAlign: 'center',
      fontWeight: '600',
    };

    const textColorStyles: Record<string, TextStyle> = {
      primary: { color: theme.colors.textInverse },
      secondary: { color: theme.colors.textInverse },
      default: {
        color: disabled ? theme.colors.textTertiary : theme.colors.textPrimary,
        fontWeight: '500',
      },
      outline: { color: disabled ? theme.colors.textTertiary : theme.colors.primary },
      ghost: { color: disabled ? theme.colors.textTertiary : theme.colors.primary },
    };

    const sizeTextStyles: Record<string, TextStyle> = {
      small: { fontSize: 14 },
      medium: { fontSize: 16 },
      large: { fontSize: 18 },
    };

    return {
      ...baseStyle,
      ...textColorStyles[variant],
      ...sizeTextStyles[size],
    };
  };

  const getIconStyle = (): ViewStyle => {
    const sizeIconStyles: Record<string, ViewStyle> = {
      small: { width: 16, height: 16 },
      medium: { width: 20, height: 20 },
      large: { width: 24, height: 24 },
    };

    return {
      ...sizeIconStyles[size],
      justifyContent: 'center',
      alignItems: 'center',
    };
  };

  const getLoadingColor = () => {
    if (variant === 'primary' || variant === 'secondary') {
      return theme.colors.textInverse;
    }
    return variant === 'outline' || variant === 'ghost'
      ? theme.colors.primary
      : theme.colors.textPrimary;
  };

  const rowCenterStyle: ViewStyle = { flexDirection: 'row', alignItems: 'center' };

  const renderContent = () => {
    if (loading) {
      return (
        <ActivityIndicator
          size="small"
          color={getLoadingColor()}
          style={{ marginRight: title ? theme.spacing.sm : theme.spacing.none }}
        />
      );
    }

    if (icon && !title) {
      return <View style={getIconStyle()}>{icon}</View>;
    }

    if (icon && title) {
      return (
        <View style={rowCenterStyle}>
          <View style={getIconStyle()}>{icon}</View>
          <Text style={[getTextStyle(), { marginLeft: theme.spacing.sm }]}>{title}</Text>
        </View>
      );
    }

    return <Text style={getTextStyle()}>{title}</Text>;
  };

  return (
    <TouchableOpacity
      style={getButtonStyle()}
      onPress={onPress}
      disabled={disabled || loading}
      testID={testID}
      accessibilityLabel={accessibilityLabel || title}
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading }}
      activeOpacity={0.8}
    >
      {renderContent()}
    </TouchableOpacity>
  );
};
