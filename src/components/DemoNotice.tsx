import { Text, View } from 'react-native';
import { AppIcon } from '@/components/AppIcon';
import { rtlText } from '@/constants/theme';

export function DemoNotice() {
  return (
    <View className="flex-row-reverse items-start rounded-[20px] border border-[#D1E7F3] bg-primary-soft px-4 py-3.5">
      <View className="ml-3 mt-0.5 h-8 w-8 items-center justify-center rounded-2xl bg-white">
        <AppIcon name="info" size={17} color="#1687A7" />
      </View>
      <Text
        className="flex-1 font-alex text-[11px] leading-5 text-[#34637B]"
        style={rtlText}
      >
        هذه بيانات تجريبية لأغراض العرض فقط، وليست مرتبطة ببيانات الهيئة الفعلية.
      </Text>
    </View>
  );
}
