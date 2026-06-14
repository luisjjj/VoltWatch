import React from 'react';
import { Text, TextProps } from 'react-native';
import { THEME } from '../constants/theme';

interface TypographyProps extends TextProps {
  variant?: 'h1' | 'h2' | 'h3' | 'body' | 'caption' | 'label';
  color?: string;
  weight?: 'regular' | 'medium' | 'bold';
  align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
}

export const Typography: React.FC<TypographyProps> = ({
  variant = 'body',
  color = THEME.colors.textPrimary,
  weight,
  align = 'left',
  style,
  children,
  ...props
}) => {
  let fontSize = THEME.typography.sizes.md;
  let fontFamily = THEME.typography.fontFamily.primary;

  switch (variant) {
    case 'h1':
      fontSize = THEME.typography.sizes.xxxl;
      fontFamily = THEME.typography.fontFamily.bold;
      break;
    case 'h2':
      fontSize = THEME.typography.sizes.xxl;
      fontFamily = THEME.typography.fontFamily.bold;
      break;
    case 'h3':
      fontSize = THEME.typography.sizes.xl;
      fontFamily = THEME.typography.fontFamily.bold;
      break;
    case 'body':
      fontSize = THEME.typography.sizes.md;
      fontFamily = THEME.typography.fontFamily.primary;
      break;
    case 'caption':
      fontSize = THEME.typography.sizes.sm;
      fontFamily = THEME.typography.fontFamily.primary;
      color = THEME.colors.textSecondary;
      break;
    case 'label':
      fontSize = THEME.typography.sizes.xs;
      fontFamily = THEME.typography.fontFamily.medium;
      break;
  }

  if (weight) {
    fontFamily = THEME.typography.fontFamily[weight === 'regular' ? 'primary' : weight];
  }

  return (
    <Text
      style={[
        {
          fontSize,
          fontFamily,
          color,
          textAlign: align,
          letterSpacing: -0.5, // Apple-style typography
        },
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
};
