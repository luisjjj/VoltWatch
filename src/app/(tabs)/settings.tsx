import React, { useEffect } from 'react';
import { View, StyleSheet, SafeAreaView, ScrollView, Switch } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { Typography } from '../../components/Typography';
import { Card } from '../../components/Card';
import { useAppStore } from '../../store/useAppStore';
import { THEME } from '../../constants/theme';
import { Icon } from '../../components/Icon';

interface SettingRowProps {
  icon: string;
  label: string;
  subtitle?: string;
  trailing?: React.ReactNode;
}

const SettingRow: React.FC<SettingRowProps> = ({ icon, label, subtitle, trailing }) => (
  <View style={styles.settingRow}>
    <View style={styles.settingLeft}>
      <View style={styles.iconWrap}>
        <Icon name={icon} size={18} color={THEME.colors.primary} />
      </View>
      <View>
        <Typography variant="body" weight="medium">{label}</Typography>
        {subtitle && <Typography variant="caption">{subtitle}</Typography>}
      </View>
    </View>
    {trailing || <Icon name="chevron-forward" size={18} color={THEME.colors.textSecondary} />}
  </View>
);

export default function SettingsScreen() {
  const isDarkMode = useAppStore((state) => state.isDarkMode);
  const setDarkMode = useAppStore((state) => state.setDarkMode);
  const notificationsEnabled = useAppStore((state) => state.notificationsEnabled);
  const setNotificationsEnabled = useAppStore((state) => state.setNotificationsEnabled);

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
        <Typography variant="h1" style={styles.header}>Settings</Typography>

        <Animated.View style={fadeStyle}>
          <Typography variant="caption" color={THEME.colors.textSecondary} style={styles.sectionLabel}>
            PREFERENCES
          </Typography>
          <Card variant="glass" style={styles.card}>
            <SettingRow
              icon="location"
              label="Location"
              subtitle="Lagos Mainland"
            />
            <SettingRow
              icon="bell"
              label="Push Notifications"
              trailing={
                <Switch
                  value={notificationsEnabled}
                  onValueChange={setNotificationsEnabled}
                  trackColor={{ false: '#333', true: THEME.colors.primary + '60' }}
                  thumbColor={notificationsEnabled ? THEME.colors.primary : '#666'}
                />
              }
            />
            <SettingRow
              icon="battery-charging"
              label="Battery Optimization"
              subtitle="Enabled"
            />
            <SettingRow
              icon="cellular"
              label="Data Usage Mode"
              subtitle="Low bandwidth"
            />
            <SettingRow
              icon="moon"
              label="Dark Mode"
              trailing={
                <Switch
                  value={isDarkMode}
                  onValueChange={setDarkMode}
                  trackColor={{ false: '#333', true: THEME.colors.primary + '60' }}
                  thumbColor={isDarkMode ? THEME.colors.primary : '#666'}
                />
              }
            />
          </Card>

          <Typography variant="caption" color={THEME.colors.textSecondary} style={styles.sectionLabel}>
            PREMIUM
          </Typography>
          <Card style={styles.premiumCard}>
            <View style={styles.premiumBadge}>
              <Icon name="diamond" size={14} color={THEME.colors.primary} />
              <Typography variant="label" color={THEME.colors.primary} weight="bold">PRO</Typography>
            </View>
            <Typography variant="h3" style={styles.premiumTitle}>
              Upgrade to VoltWatch Pro
            </Typography>
            <Typography variant="caption" color={THEME.colors.textSecondary}>
              Unlock Solar Watch, Weekly Reports, Unlimited Alerts, and Advanced Forecasting.
            </Typography>
            <View style={styles.premiumFeatures}>
              {[
                { icon: 'sun', label: 'Solar Watch' },
                { icon: 'chart', label: 'Weekly Reports' },
                { icon: 'bell', label: 'Unlimited Alerts' },
                { icon: 'crystal-ball', label: 'Forecasting' },
              ].map((f) => (
                <View key={f.label} style={styles.featurePill}>
                  <Icon name={f.icon} size={14} color={THEME.colors.textPrimary} />
                  <Typography variant="label" color={THEME.colors.textPrimary}>{f.label}</Typography>
                </View>
              ))}
            </View>
          </Card>

          <Typography variant="caption" color={THEME.colors.textSecondary} style={styles.sectionLabel}>
            ABOUT
          </Typography>
          <Card variant="glass" style={styles.card}>
            <SettingRow icon="information-circle" label="Version" subtitle="1.0.0" />
            <SettingRow icon="shield-checkmark" label="Privacy Policy" />
            <SettingRow icon="document-text" label="Terms of Service" />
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
  sectionLabel: {
    marginBottom: THEME.spacing.sm,
    marginTop: THEME.spacing.lg,
    marginLeft: THEME.spacing.xs,
    letterSpacing: 1.5,
  },
  card: {
    paddingVertical: THEME.spacing.xs,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: THEME.spacing.md,
    paddingHorizontal: THEME.spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.md,
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: THEME.colors.primary + '15',
    alignItems: 'center',
    justifyContent: 'center',
  },
  premiumCard: {
    backgroundColor: THEME.colors.card,
    borderWidth: 1,
    borderColor: THEME.colors.primary + '40',
    ...THEME.shadows.glass,
  },
  premiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: THEME.colors.primary + '15',
    paddingHorizontal: THEME.spacing.sm,
    paddingVertical: THEME.spacing.xs,
    borderRadius: THEME.borderRadius.pill,
    alignSelf: 'flex-start',
    marginBottom: THEME.spacing.md,
  },
  premiumTitle: {
    marginBottom: THEME.spacing.sm,
  },
  premiumFeatures: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: THEME.spacing.sm,
    marginTop: THEME.spacing.lg,
  },
  featurePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: THEME.spacing.md,
    paddingVertical: THEME.spacing.xs + 2,
    borderRadius: THEME.borderRadius.pill,
  },
});
