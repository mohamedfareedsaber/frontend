import type { ReactNode } from 'react';
import { View, type ViewStyle } from 'react-native';
import { cardShadow } from '@/constants/theme';

export function Card({
  children,
  className = '',
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: ViewStyle;
}) {
  return (
    <View
      className={`rounded-[26px] border border-white bg-white p-[18px] ${className}`}
      style={[cardShadow, style]}
    >
      {children}
    </View>
  );
}
