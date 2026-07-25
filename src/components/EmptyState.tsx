import { Pressable, Text, View } from 'react-native';
import { AppIcon } from '@/components/AppIcon';
import { rtlText, rtlTextCenter } from '@/constants/theme';

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <View className="items-center rounded-[24px] border border-dashed border-[#C8D8E1] bg-white px-6 py-10">
      <View className="h-14 w-14 items-center justify-center rounded-2xl bg-primary-soft">
        <AppIcon name="search" size={26} color="#1687A7" />
      </View>
      <Text
        className="mt-4 text-center font-alex-bold text-[16px] text-ink"
        style={rtlTextCenter}
      >
        {title}
      </Text>
      <Text
        className="mt-2 text-center font-alex text-[12px] leading-6 text-muted"
        style={rtlTextCenter}
      >
        {description}
      </Text>
      {actionLabel && onAction ? (
        <Pressable
          accessibilityRole="button"
          onPress={onAction}
          className="mt-5 rounded-2xl bg-primary-soft px-5 py-3 active:opacity-70"
        >
          <Text className="font-alex-bold text-[12px] text-primary" style={rtlText}>
            {actionLabel}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}
