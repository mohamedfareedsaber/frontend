import { Pressable, Text } from 'react-native';
import { rtlText } from '@/constants/theme';

export function FilterChip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="ml-2 rounded-full border px-4 py-2.5 active:opacity-70"
      style={{
        backgroundColor: active ? '#123A56' : '#FFFFFF',
        borderColor: active ? '#123A56' : '#DCE7E9',
      }}
    >
      <Text
        style={[
          rtlText,
          {
            color: active ? '#FFFFFF' : '#536A7B',
            fontSize: 12,
            fontFamily: 'Alexandria_600SemiBold',
          },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}
