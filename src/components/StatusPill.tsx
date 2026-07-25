import { Text, View } from 'react-native';
import { statusTone } from '@/utils/format';
import { rtlText } from '@/constants/theme';

export function StatusPill({
  status,
  compact = false,
}: {
  status: string;
  compact?: boolean;
}) {
  const tone = statusTone(status);
  return (
    <View
      className={`self-start rounded-full ${compact ? 'px-2.5 py-1' : 'px-3 py-1.5'}`}
      style={{ backgroundColor: tone.bg }}
    >
      <Text
        style={[
          rtlText,
          {
            color: tone.text,
            fontSize: compact ? 10 : 11,
            fontFamily: 'Alexandria_600SemiBold',
          },
        ]}
      >
        {status}
      </Text>
    </View>
  );
}
