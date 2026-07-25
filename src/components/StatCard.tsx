import { Text, View } from 'react-native';
import { AppIcon } from '@/components/AppIcon';
import { cardShadow, rtlText } from '@/constants/theme';

type IconName = Parameters<typeof AppIcon>[0]['name'];

export function StatCard({
  label,
  value,
  icon,
  accent = '#1687A7',
  soft = '#E9F7FA',
  caption,
}: {
  label: string;
  value: string;
  icon: IconName;
  accent?: string;
  soft?: string;
  caption?: string;
}) {
  return (
    <View
      className="min-h-[126px] flex-1 rounded-[24px] border border-white bg-white p-4"
      style={cardShadow}
    >
      <View className="flex-row-reverse items-center justify-between">
        <View
          className="h-10 w-10 items-center justify-center rounded-[15px]"
          style={{ backgroundColor: soft }}
        >
          <AppIcon name={icon} size={19} color={accent} />
        </View>
        <View className="h-2 w-2 rounded-full" style={{ backgroundColor: accent }} />
      </View>
      <Text
        className="mt-3 font-alex-bold text-[18px] text-ink"
        numberOfLines={1}
        style={rtlText}
      >
        {value}
      </Text>
      <Text
        className="mt-0.5 font-alex-medium text-[11px] leading-5 text-muted"
        style={rtlText}
      >
        {label}
      </Text>
      {caption ? (
        <Text className="mt-1 font-alex text-[9px] text-[#91A1A9]" style={rtlText}>
          {caption}
        </Text>
      ) : null}
    </View>
  );
}
