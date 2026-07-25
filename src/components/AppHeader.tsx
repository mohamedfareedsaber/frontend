import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { AppIcon } from '@/components/AppIcon';
import { BrandLogo } from '@/components/BrandLogo';
import { rtlText } from '@/constants/theme';

export function AppHeader({
  title,
  subtitle,
  showBack = true,
  rightAction,
}: {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  rightAction?: ReactNode;
}) {
  return (
    <View className="px-5 pb-5 pt-2">
      <View className="flex-row-reverse items-center justify-between">
        <View className="flex-1 items-end">
          <View className="flex-row-reverse items-center">
            <View className="ml-3">
              <BrandLogo compact />
            </View>
            <Text className="font-alex-bold text-[23px] text-ink" style={rtlText}>
              {title}
            </Text>
          </View>
          {subtitle ? (
            <Text
              className="mt-1 max-w-[88%] font-alex text-[12px] leading-6 text-muted"
              style={rtlText}
            >
              {subtitle}
            </Text>
          ) : null}
        </View>

        <View className="ml-3 flex-row items-center gap-2">
          {rightAction}
          {showBack ? (
            <Pressable
              onPress={() => router.back()}
              className="h-11 w-11 items-center justify-center rounded-2xl border border-white bg-white active:opacity-70"
              style={{
                shadowColor: '#08283D',
                shadowOffset: { width: 0, height: 7 },
                shadowOpacity: 0.08,
                shadowRadius: 14,
                elevation: 3,
              }}
            >
              <AppIcon name="back" size={22} color="#123A56" weight="medium" />
            </Pressable>
          ) : null}
        </View>
      </View>
    </View>
  );
}
