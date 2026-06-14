import React, { useState, useEffect } from 'react';
import { StyleSheet, SafeAreaView, ScrollView, View, Alert } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { Typography } from '../../components/Typography';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { THEME } from '../../constants/theme';
import { Icon } from '../../components/Icon';

const RECENT_REPORTS = [
  { type: 'off', label: 'Power OFF reported', distance: '1.2 km', time: '5 mins ago' },
  { type: 'on', label: 'Power ON reported', distance: '0.8 km', time: '12 mins ago' },
  { type: 'fault', label: 'Transformer fault', distance: '2.1 km', time: '20 mins ago' },
];

export default function CommunityScreen() {
  const [cooldown, setCooldown] = useState(false);
  const opacity = useSharedValue(0);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 400 });
  }, []);

  const fadeStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: 8 * (1 - opacity.value) }],
  }));

  const handleReport = (type: string) => {
    if (cooldown) {
      Alert.alert('Please Wait', 'You can submit one report every 15 minutes.');
      return;
    }
    Alert.alert('Report Submitted', `Thank you for reporting: ${type}`);
    setCooldown(true);
    setTimeout(() => setCooldown(false), 15 * 60 * 1000);
  };

  const getReportIcon = (type: string) => {
    switch (type) {
      case 'on': return { icon: 'flash', color: THEME.colors.success };
      case 'off': return { icon: 'flash-off', color: THEME.colors.danger };
      case 'fault': return { icon: 'warning', color: THEME.colors.warning };
      default: return { icon: 'alert-circle', color: THEME.colors.primary };
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Typography variant="h1" style={styles.header}>Community</Typography>

        <Animated.View style={fadeStyle}>
          <Card variant="glass" style={styles.scoreCard}>
            <Typography variant="caption" color={THEME.colors.textSecondary} align="center">
              Area Confidence Score
            </Typography>
            <Typography variant="h1" color={THEME.colors.primary} style={styles.scoreText}>
              82%
            </Typography>
            <Typography variant="caption" color={THEME.colors.textSecondary} align="center">
              Based on 45 recent reports nearby
            </Typography>
          </Card>

          <Typography variant="h3" style={styles.sectionTitle}>Submit a Report</Typography>
          <View style={styles.grid}>
            <Button
              label="Power ON"
              variant="outline"
              style={styles.gridBtn}
              onPress={() => handleReport('Power ON')}
              disabled={cooldown}
            />
            <Button
              label="Power OFF"
              variant="outline"
              style={styles.gridBtn}
              onPress={() => handleReport('Power OFF')}
              disabled={cooldown}
            />
            <Button
              label="Transformer"
              variant="outline"
              style={styles.gridBtn}
              onPress={() => handleReport('Transformer Fault')}
              disabled={cooldown}
            />
            <Button
              label="Voltage"
              variant="outline"
              style={styles.gridBtn}
              onPress={() => handleReport('Voltage Issues')}
              disabled={cooldown}
            />
          </View>

          <Typography variant="h3" style={styles.sectionTitle}>Recent Reports Nearby</Typography>
          {RECENT_REPORTS.map((report, idx) => {
            const { icon, color } = getReportIcon(report.type);
            return (
              <Card variant="glass" key={idx} style={styles.reportCard}>
                <View style={styles.reportRow}>
                  <View style={[styles.reportIcon, { backgroundColor: color + '20' }]}>
                    <Icon name={icon} size={18} color={color} />
                  </View>
                  <View style={styles.reportContent}>
                    <Typography variant="body" weight="medium">{report.label}</Typography>
                    <Typography variant="caption">{report.distance} away · {report.time}</Typography>
                  </View>
                </View>
              </Card>
            );
          })}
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
  scoreCard: {
    alignItems: 'center',
    paddingVertical: THEME.spacing.xxl,
    marginBottom: THEME.spacing.lg,
  },
  scoreText: {
    fontSize: 56,
    lineHeight: 64,
    marginVertical: THEME.spacing.sm,
  },
  sectionTitle: {
    marginBottom: THEME.spacing.md,
    marginTop: THEME.spacing.sm,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: THEME.spacing.sm,
    marginBottom: THEME.spacing.lg,
  },
  gridBtn: {
    width: '48%',
    flexGrow: 1,
  },
  reportCard: {
    marginBottom: THEME.spacing.sm,
  },
  reportRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reportIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: THEME.spacing.md,
  },
  reportContent: {
    flex: 1,
  },
});
