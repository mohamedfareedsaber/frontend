import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import type { Provider } from '@/types';
import { Card } from '@/components/Card';
import { AppIcon } from '@/components/AppIcon';
import { rtlText } from '@/constants/theme';

export function ProviderCard({ provider }: { provider: Provider }) {
  return (
    <Pressable
      onPress={() => router.push(`/provider/${provider.id}`)}
      className="mb-3 active:opacity-80"
    >
      <Card>
        <View className="flex-row-reverse items-start">
          <View className="ml-3 h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft">
            <AppIcon
              name={
                provider.type.includes('مستشفى')
                  ? 'hospital'
                  : provider.type.includes('معمل')
                    ? 'lab'
                    : 'medical'
              }
              size={22}
              color="#1687A7"
            />
          </View>
          <View className="flex-1 items-end">
            <Text className="font-alex-bold text-[15px] text-ink" style={rtlText}>
              {provider.name}
            </Text>
            <Text className="mt-1 font-alex text-[11px] text-muted" style={rtlText}>
              {provider.type} • {provider.sector}
            </Text>
          </View>
          <View className="mr-2 items-center rounded-xl bg-warning-soft px-2 py-1.5">
            <Text className="font-alex-bold text-[10px] text-[#B97712]">
              ★ {provider.rating}
            </Text>
          </View>
        </View>
        <View className="mt-4 flex-row-reverse items-center">
          <AppIcon name="location" size={17} color="#657C88" />
          <Text
            className="mr-2 flex-1 font-alex text-[11px] leading-5 text-[#536A7B]"
            numberOfLines={2}
            style={rtlText}
          >
            {provider.address}
          </Text>
          <Text className="font-alex-bold text-[11px] text-primary" style={rtlText}>
            {provider.distance}
          </Text>
        </View>
        <View className="mt-3 flex-row-reverse items-center justify-between border-t border-[#E7EFF3] pt-3">
          <Text
            className="font-alex-bold text-[10px]"
            style={[rtlText, { color: provider.availableNow ? '#138467' : '#B64050' }]}
          >
            {provider.availableNow ? 'متاح الآن' : 'مغلق الآن'}
          </Text>
          <Text className="font-alex text-[10px] text-muted" style={rtlText}>
            {provider.needsReferral ? 'يتطلب إحالة' : 'لا يتطلب إحالة'}
          </Text>
        </View>
      </Card>
    </Pressable>
  );
}
