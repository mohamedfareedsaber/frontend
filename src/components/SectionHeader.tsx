import { Pressable, Text, View } from 'react-native';
import { AppIcon } from '@/components/AppIcon';
import { rtlText } from '@/constants/theme';

export function SectionHeader({
  title,
  subtitle,
  actionLabel,
  onAction,
}: {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <View className="mb-4 mt-1 flex-row-reverse items-end justify-between">
      <View className="flex-1 items-end">
        <Text className="font-alex-bold text-[16px] text-ink" style={rtlText}>
          {title}
        </Text>
        {subtitle ? (
          <Text className="mt-1 font-alex text-[10px] leading-5 text-muted" style={rtlText}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {actionLabel && onAction ? (
        <Pressable
          onPress={onAction}
          className="mr-3 flex-row-reverse items-center rounded-full bg-primary-soft px-3 py-2 active:opacity-60"
        >
          <Text
            className="ml-1 font-alex-semibold text-[10px] text-primary"
            style={rtlText}
          >
            {actionLabel}
          </Text>
          <AppIcon name="chevron" size={14} color="#1687A7" />
        </Pressable>
      ) : null}
    </View>
  );
}
