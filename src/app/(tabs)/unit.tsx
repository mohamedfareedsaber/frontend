import { Image, Linking, Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { AppHeader } from '@/components/AppHeader';
import { AppIcon } from '@/components/AppIcon';
import { Card } from '@/components/Card';
import { DataRow } from '@/components/DataRow';
import { Screen } from '@/components/Screen';
import { SectionHeader } from '@/components/SectionHeader';
import { StatusPill } from '@/components/StatusPill';
import { primaryCare, requests } from '@/data/mockData';
import { rtlText } from '@/constants/theme';

const journey = [
  { title: 'زيارة وحدة طب الأسرة', description: 'بداية رحلة الرعاية والتقييم الأولي.' },
  { title: 'الفحص الأولي', description: 'تحديد الاحتياج الطبي وخطة المتابعة.' },
  { title: 'إصدار إحالة عند الحاجة', description: 'التحويل إلى مقدم خدمة داخل الشبكة.' },
  { title: 'تنفيذ الخدمة والمتابعة', description: 'إتمام الخدمة والعودة لطبيب الأسرة.' },
];

export default function UnitScreen() {
  const referrals = requests.filter((item) => item.status !== 'مكتمل');

  const openMap = () => {
    Linking.openURL(
      `geo:${primaryCare.lat},${primaryCare.lng}?q=${encodeURIComponent(primaryCare.name)}`,
    );
  };

  const callUnit = () => Linking.openURL(`tel:${primaryCare.phone}`);

  return (
    <Screen>
      <AppHeader
        title="وحدتي الصحية"
        subtitle="وحدة طب الأسرة وطبيبك المسؤول"
        showBack={false}
      />

      <View className="px-5">
        <Card className="overflow-hidden p-0">
          <Image
            source={require('../../../assets/images/map-placeholder.png')}
            resizeMode="cover"
            className="h-40 w-full"
          />
          <View className="p-4">
            <View className="flex-row-reverse items-start justify-between">
              <View className="flex-1 items-end">
                <Text className="font-alex-bold text-[18px] text-ink" style={rtlText}>
                  {primaryCare.name}
                </Text>
                <Text className="mt-1 font-alex text-[11px] text-muted" style={rtlText}>
                  {primaryCare.type} • {primaryCare.city}
                </Text>
              </View>
              <StatusPill status={primaryCare.openNow ? 'فعّالة' : 'مغلقة'} compact />
            </View>
            <View className="mt-4 flex-row-reverse items-center">
              <AppIcon name="location" size={18} color="#657C88" />
              <Text
                className="mr-2 flex-1 font-alex text-[11px] leading-5 text-[#536A7B]"
                style={rtlText}
              >
                {primaryCare.address}
              </Text>
              <Text className="font-alex-bold text-[11px] text-primary" style={rtlText}>
                {primaryCare.distance}
              </Text>
            </View>
            <View className="mt-4 flex-row-reverse gap-3">
              <Pressable
                onPress={callUnit}
                className="h-12 flex-1 flex-row-reverse items-center justify-center rounded-2xl bg-primary-dark active:opacity-80"
              >
                <AppIcon name="phone" size={18} color="#FFFFFF" />
                <Text
                  className="mr-2 font-alex-bold text-[12px] text-white"
                  style={rtlText}
                >
                  الاتصال بالوحدة
                </Text>
              </Pressable>
              <Pressable
                onPress={openMap}
                className="h-12 flex-1 flex-row-reverse items-center justify-center rounded-2xl border border-[#BFDDEA] bg-[#EAF7FB] active:opacity-75"
              >
                <AppIcon name="location" size={18} color="#1687A7" />
                <Text
                  className="mr-2 font-alex-bold text-[12px] text-primary"
                  style={rtlText}
                >
                  عرض الخريطة
                </Text>
              </Pressable>
            </View>
          </View>
        </Card>

        <View className="mt-6">
          <SectionHeader title="بيانات الوحدة" />
        </View>
        <Card>
          <DataRow icon="clock" label="مواعيد العمل" value={primaryCare.hours} />
          <DataRow icon="phone" label="رقم الهاتف" value={primaryCare.phone} />
          <DataRow icon="location" label="المحافظة" value={primaryCare.governorate} last />
        </Card>

        <View className="mt-6">
          <SectionHeader title="طبيب الأسرة" />
        </View>
        <Card>
          <View className="flex-row-reverse items-center">
            <View className="ml-3 h-14 w-14 items-center justify-center rounded-[20px] bg-primary-soft">
              <AppIcon name="medical" size={25} color="#1687A7" />
            </View>
            <View className="flex-1 items-end">
              <Text className="font-alex-bold text-[17px] text-ink" style={rtlText}>
                {primaryCare.doctor}
              </Text>
              <Text
                className="mt-1 font-alex-bold text-[12px] text-primary"
                style={rtlText}
              >
                {primaryCare.specialty}
              </Text>
            </View>
          </View>
          <View className="mt-4 rounded-2xl bg-[#F6F9FB] px-4 py-3">
            <Text className="font-alex text-[11px] text-muted" style={rtlText}>
              مواعيد التواجد
            </Text>
            <Text className="mt-1 font-alex-bold text-[13px] text-ink" style={rtlText}>
              {primaryCare.doctorHours}
            </Text>
          </View>
          <View className="mt-3 flex-row-reverse gap-3">
            <View className="flex-1 items-end rounded-2xl border border-[#E4ECF1] p-3">
              <Text className="font-alex text-[10px] text-[#81909C]" style={rtlText}>
                آخر زيارة
              </Text>
              <Text className="mt-1 font-alex-bold text-[12px] text-ink" style={rtlText}>
                {primaryCare.lastVisit}
              </Text>
            </View>
            <View className="flex-1 items-end rounded-2xl border border-[#E4ECF1] p-3">
              <Text className="font-alex text-[10px] text-[#81909C]" style={rtlText}>
                الموعد القادم
              </Text>
              <Text
                className="mt-1 font-alex-bold text-[12px] text-primary"
                style={rtlText}
              >
                {primaryCare.nextAppointment}
              </Text>
            </View>
          </View>
        </Card>

        <View className="mt-6">
          <SectionHeader title="رحلة الحصول على الخدمة" />
        </View>
        <Card>
          {journey.map((step, index) => (
            <View key={step.title} className="flex-row-reverse items-stretch">
              <View className="ml-3 items-center">
                <View className="h-8 w-8 items-center justify-center rounded-full bg-primary-dark">
                  <Text className="font-alex-bold text-[12px] text-white">{index + 1}</Text>
                </View>
                {index < journey.length - 1 ? (
                  <View className="w-0.5 flex-1 bg-[#DCE7E9]" style={{ minHeight: 38 }} />
                ) : null}
              </View>
              <View className="flex-1 items-end pb-5">
                <Text className="font-alex-bold text-[13px] text-ink" style={rtlText}>
                  {step.title}
                </Text>
                <Text
                  className="mt-1 font-alex text-[11px] leading-5 text-muted"
                  style={rtlText}
                >
                  {step.description}
                </Text>
              </View>
            </View>
          ))}
        </Card>

        <View className="mt-6">
          <SectionHeader
            title="الإحالات النشطة"
            actionLabel="عرض الطلبات"
            onAction={() => router.push('/(tabs)/requests')}
          />
          <Card>
            {referrals.slice(0, 3).map((request, index) => (
              <Pressable
                key={request.id}
                onPress={() => router.push(`/request/${request.id}`)}
                className={`flex-row-reverse items-center py-3 active:opacity-60 ${index < Math.min(3, referrals.length) - 1 ? 'border-b border-[#E7EFF3]' : ''}`}
              >
                <View className="ml-3 h-10 w-10 items-center justify-center rounded-2xl bg-primary-soft">
                  <AppIcon name="requests" size={18} color="#1687A7" />
                </View>
                <View className="flex-1 items-end">
                  <Text className="font-alex-bold text-[13px] text-ink" style={rtlText}>
                    {request.title}
                  </Text>
                  <Text className="mt-1 font-alex text-[10px] text-muted" style={rtlText}>
                    {request.referralNumber}
                  </Text>
                </View>
                <AppIcon name="chevron" size={23} color="#657C88" />
              </Pressable>
            ))}
          </Card>
        </View>
      </View>
    </Screen>
  );
}
