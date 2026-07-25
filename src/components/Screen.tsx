import type { ReactNode } from 'react';
import { RefreshControl, ScrollView, type ScrollViewProps, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn } from 'react-native-reanimated';

function ScreenBackdrop() {
  return (
    <View className="absolute inset-0 overflow-hidden">
      <View className="absolute -right-24 -top-28 h-72 w-72 rounded-full bg-primary-soft opacity-80" />
      <View className="absolute -left-24 top-80 h-52 w-52 rounded-full bg-[#EDF7F5] opacity-70" />
    </View>
  );
}

export function Screen({
  children,
  scroll = true,
  refreshing = false,
  onRefresh,
  contentContainerStyle,
  ...props
}: {
  children: ReactNode;
  scroll?: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
} & ScrollViewProps) {
  if (!scroll) {
    return (
      <SafeAreaView edges={['top']} className="flex-1 bg-canvas">
        <ScreenBackdrop />
        <Animated.View entering={FadeIn.duration(300)} className="flex-1">
          {children}
        </Animated.View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-canvas">
      <ScreenBackdrop />
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[{ paddingBottom: 28 }, contentContainerStyle]}
        refreshControl={
          onRefresh ? (
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor="#1687A7"
            />
          ) : undefined
        }
        {...props}
      >
        <Animated.View entering={FadeIn.duration(320)}>{children}</Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}
