import React, { useEffect } from 'react';
import { StyleSheet, SafeAreaView, ScrollView, View } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withDelay } from 'react-native-reanimated';
import { Typography } from '../../components/Typography';
import { LikelihoodScore } from '../../features/home/LikelihoodScore';
import { TimelineCard } from '../../features/home/TimelineCard';
import { StatusCard } from '../../features/home/StatusCard';
import { QuickActions } from '../../features/home/QuickActions';
import { THEME } from '../../constants/theme';

export default function HomeScreen() {
  const opacity1 = useSharedValue(0);
  const opacity2 = useSharedValue(0);
  const opacity3 = useSharedValue(0);
  const opacity4 = useSharedValue(0);

  useEffect(() => {
    opacity1.value = withTiming(1, { duration: 500 });
    opacity2.value = withDelay(150, withTiming(1, { duration: 500 }));
    opacity3.value = withDelay(300, withTiming(1, { duration: 500 }));
    opacity4.value = withDelay(450, withTiming(1, { duration: 500 }));
  }, []);

  const style1 = useAnimatedStyle(() => ({ opacity: opacity1.value, transform: [{ translateY: 10 * (1 - opacity1.value) }] }));
  const style2 = useAnimatedStyle(() => ({ opacity: opacity2.value, transform: [{ translateY: 10 * (1 - opacity2.value) }] }));
  const style3 = useAnimatedStyle(() => ({ opacity: opacity3.value, transform: [{ translateY: 10 * (1 - opacity3.value) }] }));
  const style4 = useAnimatedStyle(() => ({ opacity: opacity4.value, transform: [{ translateY: 10 * (1 - opacity4.value) }] }));

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        
        <View style={styles.header}>
          <Typography variant="h1">Good Evening</Typography>
          <Typography variant="body" color={THEME.colors.textSecondary}>Current Area: Lagos Mainland</Typography>
        </View>

        <Animated.View style={style1}>
          <LikelihoodScore score={78} />
        </Animated.View>
        <Animated.View style={style2}>
          <TimelineCard />
        </Animated.View>
        <Animated.View style={style3}>
          <StatusCard />
        </Animated.View>
        <Animated.View style={style4}>
          <QuickActions />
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
    padding: THEME.spacing.md,
    paddingBottom: 100,
  },
  header: {
    marginBottom: THEME.spacing.md,
    marginTop: THEME.spacing.sm,
  },
});
