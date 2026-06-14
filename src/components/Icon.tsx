import React from 'react';
import { Svg, Path, Circle, Rect, Line } from 'react-native-svg';

interface IconProps {
  name: string;
  size?: number;
  color?: string;
}

const icons: Record<string, (color: string) => React.ReactNode> = {
  'home': (c) => (
    <Path d="M3 10.5L12 3l9 7.5V21a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1V10.5z" stroke={c} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  ),
  'notifications': (c) => (
    <>
      <Path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9z" stroke={c} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <Path d="M13.73 21a2 2 0 01-3.46 0" stroke={c} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </>
  ),
  'time': (c) => (
    <>
      <Circle cx={12} cy={12} r={9} stroke={c} strokeWidth={1.8} fill="none"/>
      <Path d="M12 7v5l3 3" stroke={c} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </>
  ),
  'people': (c) => (
    <>
      <Circle cx={9} cy={7} r={3} stroke={c} strokeWidth={1.8} fill="none"/>
      <Path d="M3 21v-2a4 4 0 014-4h4a4 4 0 014 4v2" stroke={c} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <Circle cx={17} cy={8} r={2.5} stroke={c} strokeWidth={1.5} fill="none"/>
      <Path d="M19 14.5a3 3 0 011.5 2.5V21" stroke={c} strokeWidth={1.5} fill="none" strokeLinecap="round"/>
    </>
  ),
  'settings': (c) => (
    <>
      <Circle cx={12} cy={12} r={3} stroke={c} strokeWidth={1.8} fill="none"/>
      <Path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" stroke={c} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </>
  ),
  'flash': (c) => (
    <Path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke={c} strokeWidth={1.8} fill={c} strokeLinecap="round" strokeLinejoin="round"/>
  ),
  'flash-outline': (c) => (
    <Path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke={c} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  ),
  'flash-off': (c) => (
    <>
      <Path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke={c} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <Line x1={1} y1={1} x2={23} y2={23} stroke={c} strokeWidth={1.8} strokeLinecap="round"/>
    </>
  ),
  'warning': (c) => (
    <>
      <Path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke={c} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <Line x1={12} y1={9} x2={12} y2={13} stroke={c} strokeWidth={1.8} strokeLinecap="round"/>
      <Circle cx={12} cy={16} r={0.5} fill={c}/>
    </>
  ),
  'alert-circle': (c) => (
    <>
      <Circle cx={12} cy={12} r={9} stroke={c} strokeWidth={1.8} fill="none"/>
      <Line x1={12} y1={8} x2={12} y2={12} stroke={c} strokeWidth={1.8} strokeLinecap="round"/>
      <Circle cx={12} cy={16} r={0.5} fill={c}/>
    </>
  ),
  'checkmark-circle': (c) => (
    <>
      <Circle cx={12} cy={12} r={9} stroke={c} strokeWidth={1.8} fill="none"/>
      <Path d="M9 12l2 2 4-4" stroke={c} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </>
  ),
  'information-circle': (c) => (
    <>
      <Circle cx={12} cy={12} r={9} stroke={c} strokeWidth={1.8} fill="none"/>
      <Line x1={12} y1={16} x2={12} y2={12} stroke={c} strokeWidth={1.8} strokeLinecap="round"/>
      <Circle cx={12} cy={8} r={0.5} fill={c}/>
    </>
  ),
  'chevron-forward': (c) => (
    <Path d="M9 18l6-6-6-6" stroke={c} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  ),
  'location': (c) => (
    <>
      <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke={c} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <Circle cx={12} cy={10} r={3} stroke={c} strokeWidth={1.8} fill="none"/>
    </>
  ),
  'battery-charging': (c) => (
    <>
      <Rect x={1} y={6} width={18} height={12} rx={2} ry={2} stroke={c} strokeWidth={1.8} fill="none"/>
      <Line x1={23} y1={10} x2={23} y2={14} stroke={c} strokeWidth={1.8} strokeLinecap="round"/>
      <Path d="M11 10l-2 4h3l-1 4" stroke={c} strokeWidth={1.5} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </>
  ),
  'cellular': (c) => (
    <>
      <Rect x={1} y={16} width={3} height={6} rx={0.5} fill={c}/>
      <Rect x={6} y={12} width={3} height={10} rx={0.5} fill={c}/>
      <Rect x={11} y={8} width={3} height={14} rx={0.5} fill={c}/>
      <Rect x={16} y={4} width={3} height={18} rx={0.5} fill={c}/>
    </>
  ),
  'moon': (c) => (
    <Path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke={c} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  ),
  'diamond': (c) => (
    <Path d="M6 3h12l4 6-10 13L2 9z" stroke={c} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  ),
  'shield-checkmark': (c) => (
    <>
      <Path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke={c} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <Path d="M9 12l2 2 4-4" stroke={c} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </>
  ),
  'document-text': (c) => (
    <>
      <Path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" stroke={c} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <Path d="M14 2v6h6" stroke={c} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <Line x1={8} y1={13} x2={16} y2={13} stroke={c} strokeWidth={1.5} strokeLinecap="round"/>
      <Line x1={8} y1={17} x2={13} y2={17} stroke={c} strokeWidth={1.5} strokeLinecap="round"/>
    </>
  ),
  'bolt': (c) => (
    <Path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke={c} strokeWidth={1.8} fill={c} strokeLinecap="round" strokeLinejoin="round"/>
  ),
  'bolt-outline': (c) => (
    <Path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke={c} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  ),
  'plug': (c) => (
    <>
      <Path d="M7 2v4M17 2v4" stroke={c} strokeWidth={1.8} strokeLinecap="round"/>
      <Path d="M7 6h10v4a5 5 0 01-5 5 5 5 0 01-5-5V6z" stroke={c} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <Line x1={12} y1={15} x2={12} y2={19} stroke={c} strokeWidth={1.8} strokeLinecap="round"/>
      <Line x1={8} y1={22} x2={16} y2={22} stroke={c} strokeWidth={1.8} strokeLinecap="round"/>
    </>
  ),
  'wrench': (c) => (
    <Path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" stroke={c} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  ),
  'chart': (c) => (
    <>
      <Line x1={18} y1={20} x2={18} y2={10} stroke={c} strokeWidth={1.8} strokeLinecap="round"/>
      <Line x1={12} y1={20} x2={12} y2={4} stroke={c} strokeWidth={1.8} strokeLinecap="round"/>
      <Line x1={6} y1={20} x2={6} y2={14} stroke={c} strokeWidth={1.8} strokeLinecap="round"/>
    </>
  ),
  'fuel': (c) => (
    <>
      <Path d="M3 22V6a2 2 0 012-2h8a2 2 0 012 2v16" stroke={c} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <Path d="M3 22h12" stroke={c} strokeWidth={1.8} strokeLinecap="round"/>
      <Rect x={6} y={8} width={6} height={5} rx={1} stroke={c} strokeWidth={1.5} fill="none"/>
      <Path d="M17 9l3-2v11a2 2 0 01-2 2" stroke={c} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </>
  ),
  'sun': (c) => (
    <>
      <Circle cx={12} cy={12} r={4} stroke={c} strokeWidth={1.8} fill="none"/>
      <Line x1={12} y1={2} x2={12} y2={4} stroke={c} strokeWidth={1.8} strokeLinecap="round"/>
      <Line x1={12} y1={20} x2={12} y2={22} stroke={c} strokeWidth={1.8} strokeLinecap="round"/>
      <Line x1={4.93} y1={4.93} x2={6.34} y2={6.34} stroke={c} strokeWidth={1.8} strokeLinecap="round"/>
      <Line x1={17.66} y1={17.66} x2={19.07} y2={19.07} stroke={c} strokeWidth={1.8} strokeLinecap="round"/>
      <Line x1={2} y1={12} x2={4} y2={12} stroke={c} strokeWidth={1.8} strokeLinecap="round"/>
      <Line x1={20} y1={12} x2={22} y2={12} stroke={c} strokeWidth={1.8} strokeLinecap="round"/>
      <Line x1={4.93} y1={19.07} x2={6.34} y2={17.66} stroke={c} strokeWidth={1.8} strokeLinecap="round"/>
      <Line x1={17.66} y1={6.34} x2={19.07} y2={4.93} stroke={c} strokeWidth={1.8} strokeLinecap="round"/>
    </>
  ),
  'bell': (c) => (
    <>
      <Path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9z" stroke={c} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <Path d="M13.73 21a2 2 0 01-3.46 0" stroke={c} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </>
  ),
  'crystal-ball': (c) => (
    <>
      <Circle cx={12} cy={12} r={9} stroke={c} strokeWidth={1.8} fill="none"/>
      <Path d="M12 3v3M4.22 7.22l2.12 2.12M3 12h3M4.22 16.78l2.12-2.12" stroke={c} strokeWidth={1.5} fill="none" strokeLinecap="round"/>
      <Path d="M8 17c0 0 1.5 2 4 2s4-2 4-2" stroke={c} strokeWidth={1.5} fill="none" strokeLinecap="round"/>
    </>
  ),
};

export const Icon: React.FC<IconProps> = ({ name, size = 24, color = '#FFFFFF' }) => {
  const renderIcon = icons[name];
  if (!renderIcon) return null;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {renderIcon(color)}
    </Svg>
  );
};

export type IconName = keyof typeof icons;
