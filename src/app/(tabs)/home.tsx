import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { AppIcon } from '@/components/AppIcon';
import { BrandLogo } from '@/components/BrandLogo';
import { DashboardSkeleton } from '@/components/DashboardSkeleton';
import { DemoNotice } from '@/components/DemoNotice';
import { MemberCard } from '@/components/MemberCard';
import { RequestCard } from '@/components/RequestCard';
import { Screen } from '@/components/Screen';
import { SectionHeader } from '@/components/SectionHeader';
import { StatCard } from '@/components/StatCard';
import { SyncStatus } from '@/components/SyncStatus';
import { beneficiary, coverage, family, primaryCare, requests } from '@/data/mockData';
import { rtlText } from '@/constants/theme';
import { formatMoney } from '@/utils/format';

export default function HomeScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const activeRequests = requests.filter(
    (item) => item.status !== 'مكتمل' && item.status !== 'ملغي',
  );

  useEffect(() => {
    const timer = setTimeout(() => setInitialLoading(false), 420);
    return () => clearTimeout(timer);
  }, []);

  const refresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 700);
  };

  if (initialLoading) return <DashboardSkeleton />;

  return (
    <Screen refreshing={refreshing} onRefresh={refresh}>
      <View className="px-5 pb-4 pt-2">
        <View className="flex-row-reverse items-center justify-between">
          <View className="flex-1 items-end">
            <Text className="font-alex-medium text-[11px] text-muted" style={rtlText}>
              صباح الخير، {beneficiary.firstName}
            </Text>
            <Text className="mt-1 font-alex-bold text-[22px] text-ink" style={rtlText}>
              صحتك بين إيديك
            </Text>
          </View>

          <View className="ml-3 flex-row items-center gap-2">
            <Pressable
              accessibilityLabel="الإشعارات"
              onPress={() => router.push('/notifications')}
              className="relative h-11 w-11 items-center justify-center rounded-2xl border border-white bg-white active:opacity-70"
              style={{
                shadowColor: '#08283D',
                shadowOffset: { width: 0, height: 7 },
                shadowOpacity: 0.08,
                shadowRadius: 14,
                elevation: 3,
              }}
            >
              <AppIcon name="bell" size={20} color="#123A56" />
              <View className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#E66D7A]" />
            </Pressable>
            <BrandLogo compact />
          </View>
        </View>

        <View className="mt-5">
          <MemberCard />
        </View>
      </View>

      <Animated.View entering={FadeInDown.delay(160).duration(380)} className="mt-2 px-5">
        <SectionHeader
          title="الطلبات النشطة"
          subtitle="آخر تحديثات خدماتك الطبية"
          actionLabel="عرض الكل"
          onAction={() => router.push('/(tabs)/requests')}
        />
        {activeRequests.slice(0, 2).map((item) => (
          <RequestCard key={item.id} item={item} />
        ))}
      </Animated.View>

      <View className="mt-5 px-5">
        <SectionHeader title="ملخص حسابك" subtitle="أهم البيانات في نظرة واحدة" />
        <Animated.View
          entering={FadeInDown.delay(220).duration(380)}
          className="flex-row-reverse gap-3"
        >
          <StatCard
            label="طلبات نشطة"
            value={String(activeRequests.length)}
            icon="requests"
            caption="قيد المتابعة"
          />
          <StatCard
            label="أفراد الأسرة"
            value={String(family.length)}
            icon="family"
            accent="#123A56"
            soft="#EDF3F5"
            caption="مسجّلون بالتغطية"
          />
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(260).duration(380)}
          className="mt-3 flex-row-reverse gap-3"
        >
          <StatCard
            label="المساهمة المستحقة"
            value={formatMoney(coverage.currentDue)}
            icon="dues"
            accent="#1687A7"
            soft="#E9F7FA"
            caption="آخر تحديث اليوم"
          />
          <StatCard
            label="حالة التغطية"
            value={coverage.status}
            icon="shield"
            accent="#138467"
            soft="#E8F7F1"
            caption="الخدمات متاحة"
          />
        </Animated.View>
      </View>

      <View className="mt-7 px-5">
        <SectionHeader
          title="موعدك القادم"
          subtitle="لا تفوّت زيارتك القادمة"
          actionLabel="عرض وحدتي"
          onAction={() => router.push('/(tabs)/unit')}
        />
        <Pressable
          onPress={() => router.push('/(tabs)/unit')}
          className="active:opacity-90"
        >
          <LinearGradient
            colors={['#EAF7F8', '#F8FBFB']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              borderRadius: 26,
              borderWidth: 1,
              borderColor: '#D6EAEC',
              padding: 18,
            }}
          >
            <View className="flex-row-reverse items-center">
              <View className="ml-4 h-14 w-14 items-center justify-center rounded-[20px] bg-white">
                <AppIcon name="calendar" size={24} color="#1687A7" />
              </View>
              <View className="flex-1 items-end">
                <Text className="font-alex-bold text-[14px] text-ink" style={rtlText}>
                  متابعة مع طبيب الأسرة
                </Text>
                <Text className="mt-1 font-alex text-[10px] text-muted" style={rtlText}>
                  {primaryCare.nextAppointment}
                </Text>
                <Text
                  className="mt-2 font-alex-semibold text-[11px] text-primary"
                  style={rtlText}
                >
                  {primaryCare.name}
                </Text>
              </View>
              <View className="mr-3 h-9 w-9 items-center justify-center rounded-xl bg-white">
                <AppIcon name="chevron" size={18} color="#123A56" />
              </View>
            </View>
          </LinearGradient>
        </Pressable>
      </View>

      <Animated.View entering={FadeInDown.delay(300).duration(380)} className="mt-5 px-5">
        <SyncStatus />
      </Animated.View>

      <View className="mt-4 px-5">
        <DemoNotice />
      </View>
    </Screen>
  );
}
