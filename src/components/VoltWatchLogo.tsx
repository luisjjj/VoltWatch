import React from 'react';
import { Svg, Path, Defs, LinearGradient, Stop } from 'react-native-svg';

interface VoltWatchLogoProps {
  size?: number;
}

export const VoltWatchLogo: React.FC<VoltWatchLogoProps> = ({ size = 120 }) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 512 512" fill="none">
      <Defs>
        <LinearGradient id="vGradient" x1="92" y1="80" x2="420" y2="400" gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor="#3B82F6" />
          <Stop offset="1" stopColor="#06B6D4" />
        </LinearGradient>
      </Defs>
      <Path
        d="M92 80L256 400L420 80"
        stroke="url(#vGradient)"
        strokeWidth="38"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Svg>
  );
};
