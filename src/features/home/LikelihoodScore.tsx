import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card } from '../../components/Card';
import { Typography } from '../../components/Typography';
import { THEME } from '../../constants/theme';

interface LikelihoodScoreProps {
  score: number;
}

export const LikelihoodScore: React.FC<LikelihoodScoreProps> = ({ score }) => {
  const getScoreDetails = () => {
    if (score >= 70) return { color: THEME.colors.success, text: 'High Confidence', glow: THEME.colors.success + '40' };
    if (score >= 40) return { color: THEME.colors.warning, text: 'Moderate Confidence', glow: THEME.colors.warning + '40' };
    return { color: THEME.colors.danger, text: 'Low Confidence', glow: THEME.colors.danger + '40' };
  };

  const { color, text, glow } = getScoreDetails();

  return (
    <Card variant="glass" style={styles.container}>
      <View style={styles.content}>
        {/* Glow ring behind score */}
        <View style={[styles.glowRing, { borderColor: glow, shadowColor: color }]}>
          <View style={[styles.scoreInner, { borderColor: color }]}>
            <Typography
              variant="h1"
              color={color}
              style={styles.scoreNumber}
            >
              {score}
            </Typography>
            <Typography variant="label" color={THEME.colors.textSecondary}>%</Typography>
          </View>
        </View>
        <Typography variant="h3" style={styles.title} color={THEME.colors.textPrimary}>
          Likely Available
        </Typography>
        <View style={[styles.confidencePill, { backgroundColor: color + '20' }]}>
          <View style={[styles.dot, { backgroundColor: color }]} />
          <Typography variant="label" color={color}>{text}</Typography>
        </View>
        <Typography variant="caption" style={styles.subtitle}>Based on local patterns</Typography>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: THEME.spacing.sm,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: THEME.spacing.xl,
  },
  glowRing: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: THEME.spacing.lg,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 10,
  },
  scoreInner: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(17, 24, 39, 0.6)',
    flexDirection: 'row',
  },
  scoreNumber: {
    fontSize: 48,
    lineHeight: 56,
  },
  title: {
    marginBottom: THEME.spacing.sm,
  },
  confidencePill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: THEME.spacing.md,
    paddingVertical: THEME.spacing.xs + 2,
    borderRadius: THEME.borderRadius.pill,
    gap: 6,
    marginBottom: THEME.spacing.sm,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  subtitle: {
    opacity: 0.6,
  },
});
