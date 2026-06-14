import React from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import { THEME } from '../constants/theme';

interface CardProps extends ViewProps {
  variant?: 'default' | 'glass' | 'outlined';
  padding?: keyof typeof THEME.spacing;
}

export const Card: React.FC<CardProps> = ({
  variant = 'default',
  padding = 'xl',
  style,
  children,
  ...props
}) => {
  if (variant === 'glass') {
    return (
      <BlurView
        intensity={80}
        tint="dark"
        style={[
          styles.container,
          { padding: THEME.spacing[padding] },
          styles.glass,
          style,
        ]}
        {...props}
      >
        {children}
      </BlurView>
    );
  }

  const getVariantStyle = () => {
    switch (variant) {
      case 'outlined':
        return {
          backgroundColor: 'transparent',
          borderColor: THEME.colors.textSecondary + '30',
          borderWidth: 1,
        };
      default:
        return {
          backgroundColor: THEME.colors.card,
          ...THEME.shadows.glass,
        };
    }
  };

  return (
    <View
      style={[
        styles.container,
        {
          padding: THEME.spacing[padding],
        },
        getVariantStyle(),
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: THEME.borderRadius.xl,
    width: '100%',
    overflow: 'hidden',
  },
  glass: {
    backgroundColor: 'rgba(17, 24, 39, 0.5)',
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
  },
});
