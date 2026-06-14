import { Platform } from 'react-native';

export const COLORS = {
  primary: '#3B82F6',
  secondary: '#06B6D4',
  background: '#0A0E1A',
  card: '#111827',
  textPrimary: '#FFFFFF',
  textSecondary: '#9CA3AF',
  warning: '#F59E0B',
  danger: '#EF4444',
  success: '#10B981',
};

export const BORDER_RADIUS = {
  sm: 10,
  md: 16,
  lg: 22,
  xl: 28,
  pill: 9999,
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const TYPOGRAPHY = {
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 24,
    xxl: 30,
    xxxl: 36,
  },
  weights: {
    thin: '100',
    extralight: '200',
    light: '300',
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
    black: '900',
  },
  fontFamily: Platform.select({
    ios: {
      primary: 'SFProText-Regular',
      medium: 'SFProText-Medium',
      bold: 'SFProText-Bold',
    },
    android: {
      primary: 'sans-serif',
      medium: 'sans-serif-medium',
      bold: 'sans-serif-bold',
    },
    default: {
      primary: 'SF Pro Text',
      medium: 'SF Pro Text',
      bold: 'SF Pro Text',
    },
  }),
};

export const SHADOWS = {
  glass: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const THEME = {
  colors: COLORS,
  borderRadius: BORDER_RADIUS,
  spacing: SPACING,
  typography: TYPOGRAPHY,
  shadows: SHADOWS,
};

export const Colors = {
  light: {
    text: '#FFFFFF',
    background: '#0A0E1A',
    backgroundElement: '#111827',
    backgroundSelected: '#1F2937',
    textSecondary: '#9CA3AF',
  },
  dark: {
    text: '#FFFFFF',
    background: '#0A0E1A',
    backgroundElement: '#111827',
    backgroundSelected: '#1F2937',
    textSecondary: '#9CA3AF',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    sans: '-apple-system',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  android: {
    sans: 'sans-serif',
    serif: 'serif',
    rounded: 'sans-serif',
    mono: 'monospace',
  },
  default: {
    sans: 'SF Pro Text',
    serif: 'Georgia',
    rounded: 'SF Pro Rounded',
    mono: 'SF Mono',
  },
  web: {
    sans: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, sans-serif',
    serif: 'Georgia, "Times New Roman", serif',
    rounded: '"SF Pro Rounded", "SF Pro Text", sans-serif',
    mono: '"SF Mono", "Menlo", "Monaco", monospace',
  },
}) ?? {
  sans: 'sans-serif',
  serif: 'serif',
  rounded: 'sans-serif',
  mono: 'monospace',
};

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const MaxContentWidth = 800;
