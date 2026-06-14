import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { Typography } from './Typography';
import { THEME } from '../constants/theme';

interface BadgeProps extends ViewProps {
  label: string;
  status?: 'success' | 'warning' | 'danger' | 'info';
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  status = 'info',
  style,
  ...props
}) => {
  const getColors = () => {
    switch (status) {
      case 'success':
        return { bg: THEME.colors.success + '30', text: THEME.colors.success };
      case 'warning':
        return { bg: THEME.colors.warning + '30', text: THEME.colors.warning };
      case 'danger':
        return { bg: THEME.colors.danger + '30', text: THEME.colors.danger };
      case 'info':
      default:
        return { bg: THEME.colors.primary + '30', text: THEME.colors.primary };
    }
  };

  const colors = getColors();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.bg },
        style,
      ]}
      {...props}
    >
      <Typography variant="label" color={colors.text} weight="bold">
        {label.toUpperCase()}
      </Typography>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: THEME.spacing.sm,
    paddingVertical: THEME.spacing.xs,
    borderRadius: THEME.borderRadius.pill,
    alignSelf: 'flex-start',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
});
