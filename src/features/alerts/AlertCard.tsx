import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card } from '../../components/Card';
import { Typography } from '../../components/Typography';
import { THEME } from '../../constants/theme';
import { Icon } from '../../components/Icon';

export interface AlertData {
  id: string;
  title: string;
  description: string;
  type: 'warning' | 'info' | 'success' | 'danger';
  time: string;
}

export const AlertCard: React.FC<{ alert: AlertData }> = ({ alert }) => {
  const getIconAndColor = () => {
    switch (alert.type) {
      case 'danger': return { icon: 'warning', color: THEME.colors.danger };
      case 'warning': return { icon: 'alert-circle', color: THEME.colors.warning };
      case 'success': return { icon: 'checkmark-circle', color: THEME.colors.success };
      case 'info':
      default: return { icon: 'information-circle', color: THEME.colors.primary };
    }
  };

  const { icon, color } = getIconAndColor();

  return (
    <Card variant="glass" style={styles.container}>
      <View style={styles.row}>
        <View style={[styles.iconCircle, { backgroundColor: color + '20' }]}>
          <Icon name={icon} size={22} color={color} />
        </View>
        <View style={styles.content}>
          <Typography variant="body" weight="bold">{alert.title}</Typography>
          <Typography variant="caption" style={styles.desc}>{alert.description}</Typography>
          <Typography variant="label" color={THEME.colors.textSecondary} style={styles.time}>{alert.time}</Typography>
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: THEME.spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: THEME.spacing.md,
  },
  content: {
    flex: 1,
  },
  desc: {
    marginTop: 2,
  },
  time: {
    marginTop: THEME.spacing.xs,
  },
});
