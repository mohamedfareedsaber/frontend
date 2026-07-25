import { Text, View } from 'react-native';
import { AppIcon } from '@/components/AppIcon';
import { rtlText } from '@/constants/theme';

type IconName = Parameters<typeof AppIcon>[0]['name'];

export function DataRow({
  label,
  value,
  icon,
  valueColor = '#112F43',
  last = false,
}: {
  label: string;
  value: string;
  icon?: IconName;
  valueColor?: string;
  last?: boolean;
}) {
  return (
    <View
      className={`flex-row-reverse items-center py-3 ${last ? '' : 'border-b border-[#E7EFF3]'}`}
    >
      {icon ? (
        <View className="ml-3 h-9 w-9 items-center justify-center rounded-xl bg-primary-soft">
          <AppIcon name={icon} size={18} color="#1687A7" />
        </View>
      ) : null}
      <View className="flex-1 items-end">
        <Text className="font-alex text-[11px] text-muted" style={rtlText}>
          {label}
        </Text>
        <Text
          className="mt-1 font-alex-bold text-[14px]"
          style={[rtlText, { color: valueColor }]}
        >
          {value}
        </Text>
      </View>
    </View>
  );
}
