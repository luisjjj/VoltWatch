import React, { useEffect } from 'react';
import { StyleSheet, SafeAreaView, ScrollView, View } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withDelay } from 'react-native-reanimated';
import { Typography } from '../../components/Typography';
import { Card } from '../../components/Card';
import { THEME } from '../../constants/theme';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MOCK_HEIGHTS = [72, 60, 85, 45, 55, 90, 78];

export default function HistoryScreen() {
  const opacity = useSharedValue(0);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 400 });
  }, []);

  const fadeStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: 8 * (1 - opacity.value) }],
  }));

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Typography variant="h1" style={styles.header}>History</Typography>

        <Animated.View style={fadeStyle}>
          <Card variant="glass" style={styles.card}>
            <Typography variant="caption" color={THEME.colors.textSecondary}>Daily Average</Typography>
            <View style={styles.bigStat}>
              <Typography variant="h1" color={THEME.colors.primary} style={styles.bigNumber}>14.5</Typography>
              <Typography variant="body" color={THEME.colors.textSecondary}> hrs/day</Typography>
            </View>
          </Card>

          <Card variant="glass" style={styles.card}>
            <Typography variant="h3" style={styles.cardTitle}>Weekly Uptime</Typography>
            <View style={styles.chartContainer}>
              {DAYS.map((day, idx) => {
                const height = MOCK_HEIGHTS[idx];
                const isHigh = height >= 70;
                const color = isHigh ? THEME.colors.primary : THEME.colors.primary + '60';
                return (
                  <View key={day} style={styles.barCol}>
                    <View style={styles.barWrap}>
                      <View
                        style={[
                          styles.bar,
                          {
                            height: `${height}%`,
                            backgroundColor: color,
                            shadowColor: isHigh ? THEME.colors.primary : 'transparent',
                            shadowOffset: { width: 0, height: 0 },
                            shadowOpacity: 0.4,
                            shadowRadius: 8,
                          },
                        ]}
                      />
                    </View>
                    <Typography variant="label" color={THEME.colors.textSecondary}>{day}</Typography>
                  </View>
                );
              })}
            </View>
          </Card>

          <View style={styles.rowCards}>
            <Card variant="glass" style={styles.halfCard}>
              <Typography variant="caption" color={THEME.colors.textSecondary}>Longest Outage</Typography>
              <Typography variant="h2" color={THEME.colors.danger} style={styles.statNum}>8.2</Typography>
              <Typography variant="label" color={THEME.colors.textSecondary}>hours</Typography>
            </Card>

            <Card variant="glass" style={styles.halfCard}>
              <Typography variant="caption" color={THEME.colors.textSecondary}>Best Hours</Typography>
              <Typography variant="h2" color={THEME.colors.success} style={styles.statNum}>12 AM</Typography>
              <Typography variant="label" color={THEME.colors.textSecondary}>– 6 AM</Typography>
            </Card>
          </View>

          <Card variant="glass" style={styles.card}>
            <Typography variant="h3" style={styles.cardTitle}>Outage Frequency</Typography>
            <View style={styles.freqRow}>
              {['Week 1', 'Week 2', 'Week 3', 'Week 4'].map((wk, idx) => {
                const vals = [3, 5, 2, 4];
                return (
                  <View key={wk} style={styles.freqCol}>
                    <Typography variant="h3" color={THEME.colors.primary}>{vals[idx]}</Typography>
                    <Typography variant="label" color={THEME.colors.textSecondary}>{wk}</Typography>
                  </View>
                );
              })}
            </View>
          </Card>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  container: {
    padding: THEME.spacing.lg,
    paddingBottom: 100,
  },
  header: {
    marginBottom: THEME.spacing.xl,
    marginTop: THEME.spacing.sm,
  },
  card: {
    marginBottom: THEME.spacing.sm,
  },
  cardTitle: {
    marginBottom: THEME.spacing.lg,
  },
  bigStat: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: THEME.spacing.xs,
  },
  bigNumber: {
    fontSize: 48,
    lineHeight: 56,
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 120,
  },
  barCol: {
    alignItems: 'center',
    flex: 1,
  },
  barWrap: {
    height: 90,
    width: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 8,
    justifyContent: 'flex-end',
    marginBottom: THEME.spacing.sm,
  },
  bar: {
    width: '100%',
    borderRadius: 8,
  },
  rowCards: {
    flexDirection: 'row',
    gap: THEME.spacing.sm,
    marginBottom: THEME.spacing.sm,
  },
  halfCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: THEME.spacing.xl,
  },
  statNum: {
    marginVertical: THEME.spacing.xs,
  },
  freqRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  freqCol: {
    alignItems: 'center',
    flex: 1,
  },
});
