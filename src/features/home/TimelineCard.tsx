import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card } from '../../components/Card';
import { Typography } from '../../components/Typography';
import { THEME } from '../../constants/theme';

export const TimelineCard: React.FC = () => {
  const timelineData = [
    { time: '6 AM', status: 'High', value: 85, color: THEME.colors.success },
    { time: '9 AM', status: 'High', value: 75, color: THEME.colors.success },
    { time: '12 PM', status: 'Med', value: 50, color: THEME.colors.warning },
    { time: '3 PM', status: 'Low', value: 25, color: THEME.colors.danger },
    { time: '6 PM', status: 'Low', value: 20, color: THEME.colors.danger },
    { time: '9 PM', status: 'Med', value: 55, color: THEME.colors.warning },
  ];

  return (
    <Card variant="glass" style={styles.container}>
      <View style={styles.headerRow}>
        <Typography variant="h3">Next 24 Hours</Typography>
        <View style={styles.liveDot}>
          <View style={styles.liveDotInner} />
          <Typography variant="label" color={THEME.colors.primary}>LIVE</Typography>
        </View>
      </View>

      <View style={styles.chartContainer}>
        {timelineData.map((item, index) => (
          <View key={index} style={styles.column}>
            <View style={styles.barContainer}>
              <View
                style={[
                  styles.bar,
                  {
                    height: `${item.value}%`,
                    backgroundColor: item.color,
                    shadowColor: item.color,
                    shadowOffset: { width: 0, height: 0 },
                    shadowOpacity: 0.5,
                    shadowRadius: 6,
                  },
                ]}
              />
            </View>
            <Typography variant="label" color={THEME.colors.textSecondary} style={styles.timeLabel}>
              {item.time}
            </Typography>
          </View>
        ))}
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: THEME.spacing.sm,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: THEME.spacing.lg,
  },
  liveDot: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: THEME.colors.primary + '15',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: THEME.borderRadius.pill,
  },
  liveDotInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: THEME.colors.primary,
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 130,
    alignItems: 'flex-end',
  },
  column: {
    alignItems: 'center',
    flex: 1,
  },
  barContainer: {
    height: 90,
    width: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 6,
    justifyContent: 'flex-end',
    marginBottom: THEME.spacing.sm,
  },
  bar: {
    width: '100%',
    borderRadius: 6,
  },
  timeLabel: {
    fontSize: 10,
  },
});
