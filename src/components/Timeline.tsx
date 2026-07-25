import { Text, View } from 'react-native';
import type { TimelineEntry } from '@/types';
import { rtlText } from '@/constants/theme';

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <View>
      {entries.map((entry, index) => (
        <View key={`${entry.label}-${index}`} className="flex-row-reverse items-stretch">
          <View className="ml-3 items-center">
            <View
              className="h-7 w-7 items-center justify-center rounded-full border-2"
              style={{
                borderColor: entry.completed ? '#138467' : '#C9D6DE',
                backgroundColor: entry.completed ? '#E8F7F1' : '#FFFFFF',
              }}
            >
              <Text
                style={{
                  color: entry.completed ? '#138467' : '#8A99A5',
                  fontSize: 12,
                  fontFamily: 'Alexandria_700Bold',
                }}
              >
                {entry.completed ? '✓' : '•'}
              </Text>
            </View>
            {index < entries.length - 1 ? (
              <View className="w-0.5 flex-1 bg-[#DCE7E9]" style={{ minHeight: 32 }} />
            ) : null}
          </View>
          <View className="flex-1 items-end pb-5">
            <Text className="font-alex-bold text-[13px] text-ink" style={rtlText}>
              {entry.label}
            </Text>
            <Text className="mt-1 font-alex text-[11px] text-muted" style={rtlText}>
              {entry.date}
            </Text>
            {entry.note ? (
              <Text
                className="mt-1 font-alex text-[11px] leading-5 text-[#81909C]"
                style={rtlText}
              >
                {entry.note}
              </Text>
            ) : null}
          </View>
        </View>
      ))}
    </View>
  );
}
