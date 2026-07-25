import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import type { ServiceRequest } from '@/types';
import { AppIcon } from '@/components/AppIcon';
import { Card } from '@/components/Card';
import { ProgressBar } from '@/components/ProgressBar';
import { StatusPill } from '@/components/StatusPill';
import { rtlText } from '@/constants/theme';
import { formatMoney, requestProgress } from '@/utils/format';

export function RequestCard({ item }: { item: ServiceRequest }) {
  const progress = requestProgress(item.completedUnits, item.totalUnits);

  return (
    <Pressable
      onPress={() => router.push(`/request/${encodeURIComponent(item.id)}`)}
      className="mb-3 active:opacity-80"
    >
      <Card>
        <View className="flex-row-reverse items-start">
          <View className="ml-3 h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft">
            <AppIcon name="requests" size={22} color="#1687A7" />
          </View>
          <View className="flex-1 items-end">
            <View className="w-full flex-row-reverse items-start justify-between">
              <View className="flex-1 items-end">
                <Text className="font-alex-bold text-[15px] text-ink" style={rtlText}>
                  {item.title}
                </Text>
                <Text className="mt-1 font-alex text-[11px] text-muted" style={rtlText}>
                  {item.category} • {item.id}
                </Text>
              </View>
              <View className="mr-2">
                <StatusPill status={item.status} compact />
              </View>
            </View>
          </View>
        </View>

        <View className="mt-4 rounded-[20px] bg-[#F6FAFC] px-3.5 py-3">
          <View className="flex-row-reverse items-center justify-between">
            <Text className="font-alex-bold text-[11px] text-[#536A7B]" style={rtlText}>
              {item.completedUnits} من {item.totalUnits} خطوات
            </Text>
            <Text className="font-alex-bold text-[11px] text-primary">{progress}%</Text>
          </View>
          <View className="mt-2">
            <ProgressBar value={progress} />
          </View>
        </View>

        <View className="mt-4 flex-row-reverse items-center justify-between">
          <View className="flex-1 items-end">
            <Text className="font-alex text-[10px] text-[#81909C]" style={rtlText}>
              مقدم الخدمة
            </Text>
            <Text
              className="mt-1 font-alex-bold text-[12px] text-ink"
              numberOfLines={1}
              style={rtlText}
            >
              {item.provider}
            </Text>
          </View>
          <View className="mx-3 h-8 w-px bg-[#E4ECF1]" />
          <View className="items-end">
            <Text className="font-alex text-[10px] text-[#81909C]" style={rtlText}>
              مساهمة المنتفع
            </Text>
            <Text
              className="mt-1 font-alex-bold text-[12px] text-primary-dark"
              style={rtlText}
            >
              {formatMoney(item.memberShare)}
            </Text>
          </View>
          <View className="mr-2 h-9 w-9 items-center justify-center rounded-xl bg-[#F1F5F8]">
            <AppIcon name="chevron" size={18} color="#536A7B" />
          </View>
        </View>
      </Card>
    </Pressable>
  );
}
