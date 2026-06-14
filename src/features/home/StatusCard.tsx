import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card } from '../../components/Card';
import { Typography } from '../../components/Typography';
import { THEME } from '../../constants/theme';
import { Icon } from '../../components/Icon';

export const StatusCard: React.FC = () => {
  return (
    <Card variant="glass" style={styles.container}>
      <Typography variant="h3" style={styles.title}>Current Status</Typography>

      <View style={styles.row}>
        <View style={styles.rowLeft}>
          <Icon name="flash" size={16} color={THEME.colors.success} />
          <Typography variant="body" color={THEME.colors.textSecondary}>Power</Typography>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: THEME.colors.success + '20' }]}>
          <View style={[styles.statusDot, { backgroundColor: THEME.colors.success }]} />
          <Typography variant="label" color={THEME.colors.success}>ON</Typography>
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.rowLeft}>
          <Icon name="time" size={16} color={THEME.colors.textSecondary} />
          <Typography variant="body" color={THEME.colors.textSecondary}>Last Outage</Typography>
        </View>
        <Typography variant="body" weight="medium">2 hrs ago</Typography>
      </View>

      <View style={[styles.row, { borderBottomWidth: 0 }]}>
        <View style={styles.rowLeft}>
          <Icon name="people" size={16} color={THEME.colors.textSecondary} />
          <Typography variant="body" color={THEME.colors.textSecondary}>Confidence</Typography>
        </View>
        <Typography variant="body" weight="bold" color={THEME.colors.success}>82%</Typography>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: THEME.spacing.sm,
  },
  title: {
    marginBottom: THEME.spacing.lg,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: THEME.spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.sm,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: THEME.spacing.md,
    paddingVertical: THEME.spacing.xs,
    borderRadius: THEME.borderRadius.pill,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
});
