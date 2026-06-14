import React, { useEffect } from 'react';
import { StyleSheet, SafeAreaView, ScrollView, View } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withDelay } from 'react-native-reanimated';
import { Typography } from '../../components/Typography';
import { AlertCard, AlertData } from '../../features/alerts/AlertCard';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { THEME } from '../../constants/theme';

const MOCK_ALERTS: AlertData[] = [
  {
    id: '1',
    title: 'Transformer Issue Nearby',
    description: 'Multiple reports of transformer sparking in Ikeja area.',
    type: 'danger',
    time: '10 mins ago',
  },
  {
    id: '2',
    title: 'Likely Outage Window',
    description: 'High probability of power cut between 2 PM – 4 PM based on recent patterns.',
    type: 'warning',
    time: '1 hr ago',
  },
  {
    id: '3',
    title: 'High Confidence Window',
    description: 'Expect stable power until 10 PM tonight.',
    type: 'info',
    time: '3 hrs ago',
  },
  {
    id: '4',
    title: 'Power Restored',
    description: 'Power is back in your registered home location.',
    type: 'success',
    time: '5 hrs ago',
  },
];

export default function AlertsScreen() {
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
        <Typography variant="h1" style={styles.header}>Alerts</Typography>

        <Animated.View style={fadeStyle}>
          <View style={styles.alertsList}>
            {MOCK_ALERTS.map(alert => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </View>

          <Card variant="glass" style={styles.settingsCard}>
            <Typography variant="h3" style={styles.settingsTitle}>Notification Settings</Typography>
            <Button label="Configure Push Notifications" variant="outline" style={styles.btn} />
            <Button label="Set Quiet Hours" variant="ghost" style={styles.btn} />
            <Button label="Custom Thresholds" variant="ghost" style={styles.btn} />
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
  alertsList: {
    marginBottom: THEME.spacing.lg,
  },
  settingsCard: {
    marginTop: THEME.spacing.sm,
  },
  settingsTitle: {
    marginBottom: THEME.spacing.lg,
  },
  btn: {
    marginBottom: THEME.spacing.sm,
  },
});
