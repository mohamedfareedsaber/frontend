import { Pressable, Text, View } from 'react-native';
import { AppIcon } from '@/components/AppIcon';
import { rtlText } from '@/constants/theme';

type IconName = Parameters<typeof AppIcon>[0]['name'];

export function MenuRow({
  icon,
  title,
  subtitle,
  onPress,
  last = false,
  accent = '#1687A7',
}: {
  icon: IconName;
  title: string;
  subtitle?: string;
  onPress: () => void;
  last?: boolean;
  accent?: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      className={`flex-row-reverse items-center py-3.5 active:opacity-60 ${last ? '' : 'border-b border-[#E7EFF3]'}`}
    >
      <View className="ml-3 h-10 w-10 items-center justify-center rounded-2xl bg-primary-soft">
        <AppIcon name={icon} size={19} color={accent} />
      </View>
      <View className="flex-1 items-end">
        <Text className="font-alex-bold text-[14px] text-ink" style={rtlText}>
          {title}
        </Text>
        {subtitle ? (
          <Text
            className="mt-1 font-alex text-[10px] leading-5 text-[#7B8B97]"
            style={rtlText}
          >
            {subtitle}
          </Text>
        ) : null}
      </View>
      <AppIcon name="chevron" size={18} color="#7C8C99" />
    </Pressable>
  );
}
