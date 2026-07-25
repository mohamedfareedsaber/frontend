import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { AppHeader } from '@/components/AppHeader';
import { AppIcon } from '@/components/AppIcon';
import { Card } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';
import { Screen } from '@/components/Screen';
import { StatusPill } from '@/components/StatusPill';
import { complaints } from '@/data/mockData';
import { rtlText } from '@/constants/theme';

export default function ComplaintsScreen() {
  return (
    <Screen>
      <AppHeader
        title="الشكاوى والطلبات"
        subtitle="تقديم الشكوى ومتابعة حالة المعالجة"
        rightAction={
          <Pressable
            onPress={() => router.push('/complaints/new')}
            className="h-11 w-11 items-center justify-center rounded-2xl bg-primary-dark active:opacity-75"
          >
            <AppIcon name="plus" size={22} color="#FFFFFF" />
          </Pressable>
        }
      />
      <View className="px-5">
        <Pressable
          onPress={() => router.push('/complaints/new')}
          className="mb-5 flex-row-reverse items-center rounded-[22px] bg-primary p-4 active:opacity-80"
        >
          <View className="ml-3 h-11 w-11 items-center justify-center rounded-2xl bg-white/[0.15]">
            <AppIcon name="complaint" size={21} color="#FFFFFF" />
          </View>
          <View className="flex-1 items-end">
            <Text className="font-alex-bold text-[15px] text-white" style={rtlText}>
              تقديم شكوى أو طلب جديد
            </Text>
            <Text className="mt-1 font-alex text-[10px] text-[#D4E7F1]" style={rtlText}>
              اختر التصنيف وأرفق تفاصيل المشكلة
            </Text>
          </View>
          <AppIcon name="chevron" size={24} color="#FFFFFF" />
        </Pressable>

        <View className="mb-3 flex-row-reverse items-center justify-between">
          <Text className="font-alex-bold text-[17px] text-ink" style={rtlText}>
            السجل السابق
          </Text>
          <Text className="font-alex-bold text-[11px] text-muted" style={rtlText}>
            {complaints.length} طلب
          </Text>
        </View>

        {complaints.length ? (
          complaints.map((complaint) => (
            <Pressable
              key={complaint.id}
              onPress={() => router.push(`/complaints/${complaint.id}`)}
              className="mb-3 active:opacity-75"
            >
              <Card>
                <View className="flex-row-reverse items-start">
                  <View className="ml-3 h-11 w-11 items-center justify-center rounded-2xl bg-primary-soft">
                    <AppIcon name="complaint" size={20} color="#1687A7" />
                  </View>
                  <View className="flex-1 items-end">
                    <Text className="font-alex-bold text-[14px] text-ink" style={rtlText}>
                      {complaint.title}
                    </Text>
                    <Text className="mt-1 font-alex text-[10px] text-muted" style={rtlText}>
                      {complaint.category} • {complaint.id}
                    </Text>
                  </View>
                  <StatusPill status={complaint.status} compact />
                </View>
                <Text
                  className="mt-3 font-alex text-[11px] leading-5 text-[#536A7B]"
                  numberOfLines={2}
                  style={rtlText}
                >
                  {complaint.description}
                </Text>
                <View className="mt-3 flex-row-reverse items-center justify-between border-t border-[#E7EFF3] pt-3">
                  <Text className="font-alex text-[10px] text-[#81909C]" style={rtlText}>
                    آخر تحديث: {complaint.lastUpdate}
                  </Text>
                  <AppIcon name="chevron" size={22} color="#657C88" />
                </View>
              </Card>
            </Pressable>
          ))
        ) : (
          <EmptyState
            title="لا توجد شكاوى"
            description="يمكنك تقديم شكوى أو استفسار جديد من الزر الموجود أعلى الصفحة."
          />
        )}
      </View>
    </Screen>
  );
}
