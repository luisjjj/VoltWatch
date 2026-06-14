import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button } from '../../components/Button';
import { Typography } from '../../components/Typography';
import { THEME } from '../../constants/theme';
import { Icon } from '../../components/Icon';

export const QuickActions: React.FC = () => {
  return (
    <View style={styles.container}>
      <Typography variant="h3" style={styles.title}>Quick Actions</Typography>

      <View style={styles.buttonRow}>
        <Button
          label="Report Outage"
          variant="primary"
          style={styles.button}
        />
        <Button
          label="Fuel Reminder"
          variant="secondary"
          style={styles.button}
        />
      </View>
      <Button
        label="View Full Forecast"
        variant="outline"
        style={styles.fullButton}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: THEME.spacing.sm,
    paddingBottom: THEME.spacing.xxl,
  },
  title: {
    marginBottom: THEME.spacing.lg,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: THEME.spacing.sm,
    marginBottom: THEME.spacing.sm,
  },
  button: {
    flex: 1,
  },
  fullButton: {
    width: '100%',
  },
});
