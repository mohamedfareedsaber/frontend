import { TextInput, View } from 'react-native';
import { AppIcon } from '@/components/AppIcon';

export function SearchField({
  value,
  onChangeText,
  placeholder,
}: {
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
}) {
  return (
    <View className="flex-row-reverse items-center rounded-[20px] border border-[#DCE6EC] bg-white px-4">
      <View className="h-9 w-9 items-center justify-center rounded-2xl bg-primary-soft">
        <AppIcon name="search" size={18} color="#1687A7" />
      </View>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#8EA0AC"
        className="h-[54px] flex-1 pr-3 text-right font-alex-semibold text-[14px] text-ink"
        style={{ writingDirection: 'rtl' }}
      />
    </View>
  );
}
