import React from 'react';
import { StyleSheet, ActivityIndicator, Pressable, PressableProps } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { Typography } from './Typography';
import { THEME } from '../constants/theme';

interface ButtonProps extends PressableProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  label,
  variant = 'primary',
  isLoading = false,
  style,
  disabled,
  ...props
}) => {
  const scale = useSharedValue(1);

  const getStyles = () => {
    switch (variant) {
      case 'secondary':
        return {
          bg: THEME.colors.secondary,
          text: THEME.colors.textPrimary,
        };
      case 'outline':
        return {
          bg: 'transparent',
          border: THEME.colors.primary,
          text: THEME.colors.primary,
        };
      case 'ghost':
        return {
          bg: 'transparent',
          border: 'transparent',
          text: THEME.colors.primary,
        };
      case 'primary':
      default:
        return {
          bg: THEME.colors.primary,
          text: THEME.colors.background,
        };
    }
  };

  const currentStyle = getStyles();

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  return (
    <Pressable
      disabled={disabled || isLoading}
      onPressIn={() => {
        scale.value = withSpring(0.95);
      }}
      onPressOut={() => {
        scale.value = withSpring(1);
      }}
      {...props}
    >
      <Animated.View
        style={[
          styles.container,
          {
            backgroundColor: currentStyle.bg,
            borderColor: currentStyle.border,
            borderWidth: currentStyle.border ? 1 : 0,
            opacity: disabled || isLoading ? 0.6 : 1,
          },
          animatedStyle,
          style as any,
        ]}
      >
        {isLoading ? (
          <ActivityIndicator color={currentStyle.text} />
        ) : (
          <Typography variant="body" weight="medium" color={currentStyle.text}>
            {label}
          </Typography>
        )}
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: THEME.spacing.lg,
    paddingHorizontal: THEME.spacing.xl,
    borderRadius: THEME.borderRadius.pill, // Premium pill shaped buttons
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
});
